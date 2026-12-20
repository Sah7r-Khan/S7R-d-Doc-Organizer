/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ClientProfile, CaseFolder, LegalDocument, OCRResult } from "./types";

export const initialClients: ClientProfile[] = [
  {
    id: "c1",
    name: "Mian Akhtar Gul",
    email: "akhtar.gul@peshawarlaw.com",
    phone: "+92 300 1234567",
    company: "Khyber Legal Advocates & Co.",
    createdDate: "2026-01-10",
  },
  {
    id: "c2",
    name: "Gul Zaman Shinwari",
    email: "g.zaman@shinwaritraders.pk",
    phone: "+92 333 9876543",
    company: "Shinwari Marble & Logistics",
    createdDate: "2025-06-15",
  },
  {
    id: "c3",
    name: "Malik Jahangir Khan",
    email: "jahangir@peshawardevel.com",
    phone: "+92 321 5556789",
    company: "KPK Real Estate & Builders Ltd",
    createdDate: "2026-03-22",
  }
];

export const initialCases: CaseFolder[] = [
  {
    id: "case-ip",
    name: "Shinwari Traders vs Allied Mining Corp",
    clientId: "c2",
    description: "Land arbitration and leaseholder dispute regarding marble mining blocks in Swat Valley.",
    createdDate: "2026-05-12",
    caseNumber: "PHC-2026-CIV-049",
    status: "Active",
  },
  {
    id: "case-tenancy",
    name: "Malik Jahangir Commercial Plaza Arbitration",
    clientId: "c3",
    description: "Dispute over rent revision, maintenance escalation clauses, and shop occupancy rights at University Road Peshawar.",
    createdDate: "2026-04-01",
    caseNumber: "PHC-2026-RENT-881",
    status: "Pending",
  },
  {
    id: "case-general",
    name: "Mian Akhtar Gul Corporate Advisory Portfolio",
    clientId: "c1",
    description: "Corporate restructuring and partnership demerger advisory files for Peshawar Chamber of Commerce members.",
    createdDate: "2026-01-20",
    caseNumber: "PHC-2026-CORP-102",
    status: "Closed",
  }
];

export const initialDocs: LegalDocument[] = [
  {
    id: "doc-1",
    title: "Draft Land Lease Deed - Swat Marble Blocks",
    type: "Contract",
    text: `### DEED OF LEASE FOR MARBLE MINING LAND\n\n**THIS DEED OF LEASE** (the "Agreement") is dated as of May 31, 2026 (the "Effective Date"), by and between:\n\n**SHINWARI MARBLE & LOGISTICS LTD.**, a partnership organized under the partnership Act of Pakistan, having its principal place of business at Shop A-6 Peshawar, KPK ("Lessor"); and\n\n**ALLIED MINING CORPORATION LTD.**, a company having its place of business at Industrial Estate Hayatabad, Peshawar, Pakistan ("Lessee").\n\n**WHEREAS**, Lessor is the legal owner of Marble Block lands located at Tehsil Kabal, Swat district, Khyber Pakhtunkhwa (KPK), Pakistan;\n\n**WHEREAS**, litigation is pending regarding lease bounds, docketed as Case PHC-254-CIVIL/2026 before the Honorable Peshawar High Court, Peshawar;\n\n**NOW, THEREFORE**, the parties covenant and agree as follows:\n\n1. **LEASE CONSIDERATION**: Lessee shall pay Lessor a one-time lease bonus of PKR 2,500,000 within thirty (30) days of the Effective Date, followed by monthly mining royalty extraction fees.\n2. **MINING AND EXCAVATION EXPENSE**: Lessee is authorized to carry out marble extraction solely in specified demarcated Survey Blocks.\n3. **JURISDICTION & LAW**: This lease is governed by provincial laws of KPK and the Mines and Minerals Act, with the courts of Peshawar having exclusive jurisdiction.\n\nIN WITNESS WHEREOF, the parties hereto have executed this lease deed by their authorized signatures.\n\n\n___________________________________\nFor: Shinwari Marble & Logistics\nName: Gul Zaman Shinwari, Partner\n\n\n___________________________________\nFor: Allied Mining Corporation\nName: Engr. Faisal Khan, Director`,
    createdDate: "2026-05-31",
    caseId: "case-ip",
    clientId: "c2",
    isVaultLocked: false,
    versions: [
      {
        id: "v1-1",
        timestamp: "2026-05-31T01:00:00Z",
        author: "Mian Akhtar Gul (Advocate)",
        changeSummary: "First draft compiled from standard mining dispute templates",
        text: `Lease Agreement draft between Shinwari and Allied Mining Corp. Fee is 2.5 Million PKR.`
      },
      {
        id: "v1-2",
        timestamp: "2026-05-31T02:15:00Z",
        author: "Gul Zaman Shinwari",
        changeSummary: "Formalized Survey Block bounds and included Swat jurisdiction terms",
        text: `### DEED OF LEASE FOR MARBLE MINING LAND\n\n**THIS DEED OF LEASE** (the "Agreement") is dated as of May 31, 2026 (the "Effective Date"), by and between:\n\n**SHINWARI MARBLE & LOGISTICS LTD.**, a partnership organized under the partnership Act of Pakistan, having its principal place of business at Shop A-6 Peshawar, KPK ("Lessor"); and\n\n**ALLIED MINING CORPORATION LTD.**, a company having its place of business at Industrial Estate Hayatabad, Peshawar, Pakistan ("Lessee").\n\n**WHEREAS**, Lessor is the legal owner of Marble Block lands located at Tehsil Kabal, Swat district, Khyber Pakhtunkhwa (KPK), Pakistan;\n\n**WHEREAS**, litigation is pending regarding lease bounds, docketed as Case PHC-254-CIVIL/2026 before the Honorable Peshawar High Court, Peshawar;\n\n**NOW, THEREFORE**, the parties covenant and agree as follows:\n\n1. **LEASE CONSIDERATION**: Lessee shall pay Lessor a one-time lease bonus of PKR 2,500,000 within thirty (30) days of the Effective Date, followed by monthly mining royalty extraction fees.\n2. **MINING AND EXCAVATION EXPENSE**: Lessee is authorized to carry out marble extraction solely in specified demarcated Survey Blocks.\n3. **JURISDICTION & LAW**: This lease is governed by provincial laws of KPK and the Mines and Minerals Act, with the courts of Peshawar having exclusive jurisdiction.\n\nIN WITNESS WHEREOF, the parties hereto have executed this lease deed by their authorized signatures.\n\n\n___________________________________\nFor: Shinwari Marble & Logistics\nName: Gul Zaman Shinwari, Partner\n\n\n___________________________________\nFor: Allied Mining Corporation\nName: Engr. Faisal Khan, Director`
      }
    ],
    fileType: 'draft'
  },
  {
    id: "doc-2",
    title: "Writ Petition Affidavit - Malik Jahangir Khan (Peshawar High Court)",
    type: "Affidavit",
    text: `IN THE PESHAWAR HIGH COURT, PESHAWAR\nCIVIL/EXTRAORDINARY WRIT JURISDICTION\nWRIT PETITION (CIVIL) NO. 321 OF 2026\n\nIN THE MATTER OF:\nMalik Jahangir Khan, S/O Malik Shahbaz Khan\nR/O University Road Peshawar, Pakistan        ... Petitioner\nVersus\nDistrict Administration Peshawar & Anr.       ... Respondents\n\nAFFIDAVIT ON BEHALF OF PETITIONER\n\nI, Malik Jahangir Khan, aged 45 years, holding CNIC No. 17301-1234567-1, do hereby solemnly affirm and state as under:\n\n1. That the deponent is the petitioner in the above writ petition and is well aware of all the material facts related to this statutory dispute.\n2. That the present petition is being instituted seeking immediate enforcement of commercial lease renewal rights for university road business shopping plazas.\n3. That the statements contained in Paragraphs 1 and 2 are absolutely true and correct to the best of my personal knowledge, belief, and documentation.\n\nDEPONENT\n\nVERIFICATION\n\nVerified at Peshawar on this 31st day of May, 2026 that the contents of this affidavit are genuine, true, and correct, and nothing material has been concealed or held back.\n\nDEPONENT`,
    createdDate: "2026-05-31",
    caseId: "case-general",
    clientId: "c1",
    isVaultLocked: true,
    versions: [
      {
        id: "v2-1",
        timestamp: "2026-05-31T02:00:00Z",
        author: "Mian Akhtar Gul",
        changeSummary: "Attested by Oath Commissioner Commission No. 891 at PHC",
        text: `IN THE PESHAWAR HIGH COURT, PESHAWAR\nCIVIL/EXTRAORDINARY WRIT JURISDICTION\nWRIT PETITION (CIVIL) NO. 321 OF 2026...`
      }
    ],
    fileType: 'draft'
  },
  {
    id: "doc-3",
    title: "Lease Sorter Draft - Peshawar University Road Plaza",
    type: "Contract",
    text: `### STAMP PAPER FOR DEED OF TENANCY (COMMERCIAL)\n[VALUED PKR 1,200 - PROVINCIAL GOVERNMENT OF KHYBER PAKHTUNKHWA]\n\n**THIS TENANCY DEED** is made at Peshawar on this 12th day of April, 2026, by and between:\n\n**MALIK JAHANGIR KHAN**, represented by property supervisor Saghir Ahmad, Shop A-6 Peshawar kpk, Pakistan ("Lessor"); and\n\n**CELESTIAL CELLULAR TRADERS**, represented by Muhammad Khalid, holding CNIC No. 17301-9988776-3 ("Lessee").\n\n**TERMS OF AGREEMENT:**\n\n1. **RENTAL PREMISES**: Lessor hereby leases Shop No. 12-B, Ground Floor, Jahangir Commercial Plaza, University Road, Peshawar, Pakistan.\n2. **RENTAL COMMENCEMENT & TERM**: Demised tenancy is for a fixed term of three (3) years starting May 1, 2026.\n3. **MONTHLY RENT**: Rent is mutually agreed at PKR 150,000 per month, to be deposited before the 5th of each calendar month.\n4. **SECURITY ADVANCE**: Lessee has paid Lessor a non-interest-bearing security deposit equivalent to PKR 450,000.\n5. **DISPUTE ARBITRATION**: All differences arising out of this tenancy shall be referred for settlement at Peshawar, KPK via mutual arbitration.`,
    createdDate: "2026-04-12",
    caseId: "case-tenancy",
    clientId: "c3",
    isVaultLocked: false,
    versions: [
      {
        id: "v3-1",
        timestamp: "2026-04-12T10:00:00Z",
        author: "Malik Jahangir Khan",
        changeSummary: "Original tenancy stamp draft established at Shop A-6 Peshawar",
        text: `### STAMP PAPER FOR DEED OF TENANCY (COMMERCIAL)...`
      }
    ],
    fileType: 'draft'
  }
];

export const initialOcrLogs: OCRResult[] = [
  {
    id: "ocr-1",
    timestamp: "2026-05-31T02:30:00Z",
    extractedText: "IN THE PESHAWAR HIGH COURT, PESHAWAR\nCIVIL WRIT PETITION NO. 321/2026\n\nPETITIONER: Malik Jahangir Khan\nRESPONDENTS: District Administration Peshawar & Anr.",
    confidence: 98,
    docTypeGuess: "Pleading",
    entities: {
      plaintiffs: ["Malik Jahangir Khan"],
      defendants: ["District Administration Peshawar"],
      court: "PESHAWAR HIGH COURT, PESHAWAR",
      datesMentioned: ["2026"]
    }
  }
];
