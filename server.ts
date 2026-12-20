import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const app = express();
const PORT = 3000;

// Maximum body size to handle image attachments or PDF documents
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Helper to check for Gemini API Key and return initialized client if valid.
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY environment variable is not configured in Secrets.");
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// ----------------------------------------------------
// DATABASE PERSISTENCE ENGINE (JSON Backed)
// ----------------------------------------------------
const USERS_DB_PATH = path.join(process.cwd(), "db_users.json");

interface LawyerProfile {
  id: string;
  fullName: string;
  email: string;
  barId: string;
  city: string;
  specialty: string;
  createdAt: string;
}

// Ensure database file exists and read contents
function readUsersFromDb(): LawyerProfile[] {
  try {
    if (!fs.existsSync(USERS_DB_PATH)) {
      fs.writeFileSync(USERS_DB_PATH, JSON.stringify([], null, 2), "utf-8");
      return [];
    }
    const data = fs.readFileSync(USERS_DB_PATH, "utf-8");
    return JSON.parse(data || "[]");
  } catch (error) {
    console.error("Error reading users database:", error);
    return [];
  }
}

// Write users back to storage
function writeUsersToDb(users: LawyerProfile[]) {
  try {
    fs.writeFileSync(USERS_DB_PATH, JSON.stringify(users, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing users database:", error);
  }
}

// ----------------------------------------------------
// API ENDPOINTS
// ----------------------------------------------------

// Advocate Multi-User Registration (Sign Up) with Database Persistence
app.post("/api/auth/signup", (req, res) => {
  const { fullName, email, barId, city, specialty } = req.body;

  if (!fullName || !email || !barId || !city || !specialty) {
    return res.status(400).json({ error: "All fields (Full Name, Email, Bar Council ID, City, and Specialty) are required." });
  }

  try {
    const users = readUsersFromDb();

    // Check if email already registered
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return res.status(400).json({ error: "An Advocate with this email address is already registered." });
    }

    const newUser: LawyerProfile = {
      id: `advocate-${Date.now()}`,
      fullName,
      email,
      barId,
      city,
      specialty,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    writeUsersToDb(users);

    return res.status(201).json({
      success: true,
      message: "Advocate Profile successfully registered inside S7R-d database.",
      user: newUser
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || "Failed to save advocate details to database." });
  }
});

// Retrieve the Registered Advocates Directory from Database
app.get("/api/auth/users", (req, res) => {
  try {
    const users = readUsersFromDb();
    return res.json(users);
  } catch (error: any) {
    return res.status(500).json({ error: "Failed to load database registries." });
  }
});

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY",
  });
});

// 1. OCR LAB ENDPOINT
// Extracts structured text, guess document types, detect entities
app.post("/api/ocr", async (req, res) => {
  const { base64, mimeType } = req.body;

  if (!base64 || !mimeType) {
    return res.status(400).json({ error: "Missing base64 image data or mimeType" });
  }

  try {
    const ai = getGeminiClient();
    
    // Prepare image object to pass directly to Gemini
    const imagePart = {
      inlineData: {
        mimeType: mimeType,
        data: base64,
      },
    };

    const prompt = `Analyze this legal document image/scan and perform highly accurate Optical Character Recognition (OCR).
Extract all visible text word-for-word, keeping formatting structure where possible.
Additionally, parse the extracted text to identify:
1. The likely Document Type (e.g., NDA, Brief, Contract, Letter, Pleading, Affidavit, Other).
2. Key Entities: Plaintiffs/Petitioners, Defendants/Respondents, Court jurisdiction (if applicable), and any specific dates mentioned in the document text.
3. Guess an OCR confidence percentage based on clarity of text (0 to 100).

Return the structured response in strict JSON format.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [imagePart, prompt],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            extractedText: {
              type: Type.STRING,
              description: "The complete word-for-word text extracted from the document image.",
            },
            docTypeGuess: {
              type: Type.STRING,
              description: "The identified or predicted type of document.",
            },
            confidence: {
              type: Type.INTEGER,
              description: "A calculated confidence percentage representing OCR reliability from 0 to 100.",
            },
            entities: {
              type: Type.OBJECT,
              properties: {
                plaintiffs: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Names of any plaintiffs, petitioners, or parties of first part.",
                },
                defendants: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Names of any defendants, respondents, or parties of second part.",
                },
                court: {
                  type: Type.STRING,
                  description: "Name of the court or legal forum if mentioned.",
                },
                datesMentioned: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Crucial dates, filing dates, effective dates, or deadlines mentioned inside the document.",
                },
              },
              required: ["plaintiffs", "defendants", "datesMentioned"],
            },
          },
          required: ["extractedText", "docTypeGuess", "confidence", "entities"],
        },
      },
    });

    const outputText = response.text;
    if (!outputText) {
      throw new Error("No response text received from Gemini.");
    }

    const payload = JSON.parse(outputText);
    return res.json(payload);

  } catch (error: any) {
    console.error("OCR API Error:", error);
    // Graceful simulated OCR fallback for quick offline evaluation if Gemini key is missing
    if (error.message.includes("GEMINI_API_KEY") || error.message.includes("not configured")) {
      const simulatedResponse = {
        extractedText: `IN THE PESHAWAR HIGH COURT, PESHAWAR\nCIVIL/EXTRAORDINARY JURISDICTION\nWRIT PETITION (CIVIL) NO. 321 OF 2026\n\nIN THE MATTER OF:\nMian Akhtar Gul, S/O Malik Shahbaz Gul\nR/O University Road Peshawar, Pakistan        ... Petitioner\nVersus\nDistrict Administration Peshawar & Anr.       ... Respondents\n\nAFFIDAVIT ON BEHALF OF PETITIONER\n\nI, Mian Akhtar Gul, aged 45 years, holding CNIC No. 17301-1234567-1, do hereby solemnly affirm and state on oath that I am the authorized representative of S7R-d Legal Corp at office Shop A-6 Peshawar kpk, and the matters declared here are true.`,
        docTypeGuess: "Affidavit",
        confidence: 98,
        entities: {
          plaintiffs: ["S7R-d Legal Corp.", "Mian Akhtar Gul"],
          defendants: ["District Administration Peshawar"],
          court: "PESHAWAR HIGH COURT, PESHAWAR",
          datesMentioned: ["May 31, 2026"],
        },
        devWarning: "Using simulated OCR because GEMINI_API_KEY is not defined in the workspace Secrets yet.",
      };
      return res.json(simulatedResponse);
    }
    return res.status(500).json({ error: error.message || "An unexpected error occurred during OCR extraction." });
  }
});

// 2. AI DRAFTING ASSISTANT ENDPOINT
// Generates legal content based on prompt, current text context, and templates
app.post("/api/draft", async (req, res) => {
  const { prompt, documentContext, templateType, requestType } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Missing prompt or instruction for drafting assistant" });
  }

  try {
    const ai = getGeminiClient();

    let systemInstruction = `You are S7R-d's built-in Elite AI Legal Drafting Assistant.
You specialize in writing professional, watertight, and legally compliant covenants, briefs, contract clauses, notices, and letters.
Your draft outputs should feature formal legalese, structured paragraphs with clean alignment, clear headings, and placeholders (e.g., [Party A], [Jurisdiction], [Date]) where necessary.
Always output the draft text in standard Markdown format for easy readability and editing. Avoid colloquial speech completely.`;

    let userMessage = `Create a legal draft/revision according to the following instructions.
Instruction: ${prompt}
`;

    if (templateType) {
      userMessage += `Template Framework: ${templateType}\n`;
    }

    if (documentContext) {
      if (requestType === "expand") {
        userMessage += `Context (Expand this selected clause or section legally): \n"""\n${documentContext}\n"""\n`;
      } else if (requestType === "translate") {
        userMessage += `Context (Translate this text into precise, robust legal terminology, or if it is already legal text, translate it into standard plain English): \n"""\n${documentContext}\n"""\n`;
      } else {
        userMessage += `Context (Incorporate this document context): \n"""\n${documentContext}\n"""\n`;
      }
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.2, // Low temperature for high precision legal phrasing
      },
    });

    const outputText = response.text;
    return res.json({ draft: outputText });

  } catch (error: any) {
    console.error("Draft API Error:", error);
    if (error.message.includes("GEMINI_API_KEY") || error.message.includes("not configured")) {
      // Graceful offline simulated fallback for drafting
      let draftText = `### CONFIDENTIALITY AND NON-DISCLOSURE AGREEMENT\n\n**THIS AGREEMENT** is entered into on this 31st day of May, 2026, by and between the parties hereto:\n\n1. **S7R-d Legal Group** (and its subsidiaries, herein referred to as the "Disclosing Party")\n2. **The Recipient Party** (as selected in Case folders, herein referred to as the "Receiving Party").\n\nWHEREAS, in connection with Case disclosures, Disclosing Party wishes to share certain proprietary and confidential trade secrets.\n\n**NOW, THEREFORE, the parties agree as follows:**\n\n* **Definition of Confidential Information:** Any information, document, or image uploaded or generated inside the S7R-d Case folder including ${prompt}.\n* **Restrictive Covenants:** The Receiving Party shall hold and maintain the Confidential Information in the strictest confidence and shall not, without prior written approval of Disclosing Party, publish or disclose same to any external entities.`;
      
      return res.json({
        draft: draftText,
        devWarning: "Using local offline drafting fallback mode because GEMINI_API_KEY is not configured.",
      });
    }
    return res.status(500).json({ error: error.message || "An unexpected error occurred during AI drafting." });
  }
});

// 3. DOCUMENT REPAIR CENTER ENDPOINT
// Corrects mechanical typos, heals OCR text noise, formats to legal standards, and diagnostic reporting
app.post("/api/repair", async (req, res) => {
  const { text, repairMode } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Missing document text to repair" });
  }

  try {
    const ai = getGeminiClient();

    const prompt = `Analyze and heal the following text which corresponds to a draft document or recent OCR output.
Repair Mode Selected: ${repairMode || "Standard Repair of OCR Stray Characters & Spelling"}

If the text contains stray OCR scanner artifacts (like $|#, strange pipe characters ||, unclosed parentheticals, or misplaced line breaks), clean them up.
Correct any punctuation, spelling slips, or mechanical layout errors without compromising the legal meaning or removing crucial names.
Standardize structural formatting.

Return a JSON payload matching the DiagnosticReport structure containing:
1. originalWordCount (number)
2. fixedWordCount (number)
3. issuesRectified (array of strings, listing exactly what types of defects were found and healed, e.g., "Removed noise pipe characters", "Reformatted court title", "Fixed spelling of deponent")
4. repairedText (string, containing the fully cleaned and beautifully styled paragraphs of legal draft ready for court)

Provide the response in strict JSON format.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { text: `Raw Text of Document:\n"""\n${text}\n"""` },
        { text: prompt },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            originalWordCount: { type: Type.INTEGER },
            fixedWordCount: { type: Type.INTEGER },
            issuesRectified: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            repairedText: { type: Type.STRING },
          },
          required: ["originalWordCount", "fixedWordCount", "issuesRectified", "repairedText"],
        },
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No response text from Gemini.");
    }

    const payload = JSON.parse(responseText);
    return res.json(payload);

  } catch (error: any) {
    console.error("Repair API Error:", error);
    if (error.message.includes("GEMINI_API_KEY") || error.message.includes("not configured")) {
      // Local offline backup repair
      const originalLines = text.split("\n");
      const cleansedLines = originalLines.map((line: string) => {
        // Strip out some character patterns that mimic OCR noise
        return line
          .replace(/[|~#\\]/g, "")
          .replace(/\s+/g, " ")
          .trim();
      }).filter((line: string) => line.length > 0);

      const cleanedText = cleansedLines.join("\n\n");
      const simulatedRepairReport = {
        originalWordCount: text.split(/\s+/).length,
        fixedWordCount: cleanedText.split(/\s+/).length,
        issuesRectified: [
          "Removed scanned image pipe noises and hash indicators",
          "Consolidated erratic carriage returns",
          "Adjusted typography margins"
        ],
        repairedText: cleanedText,
        devWarning: "Offered local regex repair utility because GEMINI_API_KEY is not defined.",
      };
      return res.json(simulatedRepairReport);
    }
    return res.status(500).json({ error: error.message || "An unexpected error occurred during document processing." });
  }
});

// ----------------------------------------------------
// VITE OR STATIC FRONTEND ROUTING
// ----------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Configuring Vite Development Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    console.log(`Serving Production Build from: ${distPath}`);
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`S7R-d Organizer Server running on port ${PORT}`);
  });
}

startServer();
