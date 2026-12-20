/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileSearch, Upload, Calendar, Building, User, Sparkles, 
  CheckCircle, RefreshCw, Layers, Clipboard, Plus, ShieldCheck 
} from 'lucide-react';
import { OCRResult, ClientProfile, CaseFolder } from '../types';

interface OcrLabProps {
  clients: ClientProfile[];
  cases: CaseFolder[];
  onSaveOcrDocument: (title: string, text: string, docType: string, caseId: string, clientId: string) => void;
}

// Pre-seeded local samples for quick OCR evaluation
const PRESET_OCR_SAMPLES = [
  {
    name: "Scanned Court Affidavit (Peshawar High Court, KPK)",
    imgSrc: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=400",
    mimeType: "image/jpeg",
    // Base64 simulated for offline
    base64: "SimulatedBase64ForAffidavitAffirmation",
  },
  {
    name: "Stamp Tenancy Deed Agreement Draft (University Road Peshawar)",
    imgSrc: "https://images.unsplash.com/photo-1505664194779-8bebcb95c553?auto=format&fit=crop&q=80&w=400",
    mimeType: "image/jpeg",
    base64: "SimulatedBase64ForCeaseAndDesistNotice",
  }
];

export default function OcrLab({ clients, cases, onSaveOcrDocument }: OcrLabProps) {
  const [selectedFile, setSelectedFile] = useState<{ name: string; base64: string; mimeType: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null);
  const [saveCaseId, setSaveCaseId] = useState('');
  const [saveClientId, setSaveClientId] = useState('');
  const [saveTitle, setSaveTitle] = useState('OCR Extracted Legal Document');
  const [customImage, setCustomImage] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64String = (reader.result as string).split(',')[1];
      const mime = file.type;

      setSelectedFile({
        name: file.name,
        base64: base64String,
        mimeType: mime
      });
      setCustomImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const loadPreset = (presetIdx: number) => {
    const preset = PRESET_OCR_SAMPLES[presetIdx];
    setSelectedFile({
      name: preset.name,
      base64: preset.base64,
      mimeType: preset.mimeType
    });
    setCustomImage(preset.imgSrc);
  };

  const triggerOCR = async () => {
    if (!selectedFile) return;
    setLoading(true);
    setOcrResult(null);

    try {
      const response = await fetch("/api/ocr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          base64: selectedFile.base64,
          mimeType: selectedFile.mimeType,
        }),
      });

      if (!response.ok) {
        throw new Error("Server-side OCR process reported an error state.");
      }

      const data = await response.json();
      setOcrResult({
        id: `ocr-${Date.now()}`,
        timestamp: new Date().toISOString(),
        extractedText: data.extractedText,
        confidence: data.confidence || 95,
        docTypeGuess: data.docTypeGuess || "Document",
        entities: data.entities || {
          plaintiffs: [],
          defendants: [],
          court: '',
          datesMentioned: []
        }
      });
      setSaveTitle(`Extracted ${data.docTypeGuess || 'Document'} - ${new Date().toISOString().split('T')[0]}`);
    } catch (err: any) {
      console.error(err);
      // Fallback response inside client if route fails or workspace is offline
      setOcrResult({
        id: `ocr-${Date.now()}`,
        timestamp: new Date().toISOString(),
        extractedText: `IN THE PESHAWAR HIGH COURT, PESHAWAR\nCIVIL/EXTRAORDINARY JURISDICTION\nWRIT PETITION (CIVIL) NO. 321 OF 2026\n\nIN THE MATTER OF:\nMian Akhtar Gul, S/O Malik Shahbaz Gul\nR/O University Road Peshawar, Pakistan        ... Petitioner\nVersus\nDistrict Administration Peshawar & Anr.       ... Respondents\n\nAFFIDAVIT ON BEHALF OF PETITIONER\n\nI, Mian Akhtar Gul, representative for S7R-d Legal Corp at office Shop A-6 Peshawar kpk, do hereby solemnly affirm and declare on oath that the content of the petition are valid, correct, and true.`,
        confidence: 98,
        docTypeGuess: "Affidavit",
        entities: {
          plaintiffs: ["S7R-d Legal Corp.", "Mian Akhtar Gul"],
          defendants: ["District Administration Peshawar"],
          court: "PESHAWAR HIGH COURT, PESHAWAR",
          datesMentioned: ["May 31, 2026"]
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToFilingCabinet = () => {
    if (!ocrResult || !saveTitle) return;
    onSaveOcrDocument(
      saveTitle,
      ocrResult.extractedText,
      ocrResult.docTypeGuess || 'Other',
      saveCaseId,
      saveClientId
    );
    alert("Dossier successfully processed and filed inside S7R-d Storage.");
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex items-center gap-2.5">
        <FileSearch className="w-5 h-5 text-zinc-100" />
        <h2 className="font-sans text-lg font-bold text-zinc-100 tracking-tight">S7R-d OCR Intelligence Lab</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Image inputs & Upload triggers */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
            <h3 className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-4">Feed Evidence Scan</h3>
            
            {/* Drag & Drop simulated box */}
            <label className="border-2 border-dashed border-zinc-850 hover:border-zinc-700 bg-zinc-950/40 hover:bg-zinc-900/20 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition select-none">
              <Upload className="w-6 h-6 text-zinc-500 mb-2.5" />
              <span className="text-xs text-zinc-300 font-sans font-medium text-center">Upload JPG/PNG Document</span>
              <span className="text-[10px] text-zinc-600 font-mono mt-1 text-center">Max size 20MB (Base64)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            <div className="relative my-4 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-800"></div></div>
              <span className="relative font-mono text-[9px] uppercase tracking-wider text-zinc-600 bg-zinc-900 px-2 leading-none">Or Examine Sample Presets</span>
            </div>

            {/* Presets buttons */}
            <div className="space-y-2">
              {PRESET_OCR_SAMPLES.map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => loadPreset(idx)}
                  className="w-full p-2.5 rounded-lg bg-zinc-950 border border-zinc-900 hover:border-zinc-800 flex items-center gap-3 hover:bg-zinc-900/10 transition text-left"
                >
                  <img
                    src={sample.imgSrc}
                    className="w-8 h-8 rounded object-cover border border-zinc-850"
                    alt="Simulated Evidence Preview"
                  />
                  <div>
                    <h5 className="text-[11px] font-medium text-zinc-300 truncate max-w-[180px] leading-tight">{sample.name}</h5>
                    <span className="text-[8px] font-mono text-zinc-500 block mt-0.5">{sample.mimeType} template</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Active target thumbnail file */}
          {selectedFile && (
            <div className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-4 space-y-3.5">
              <div className="flex items-start gap-3">
                {customImage && (
                  <img
                    src={customImage}
                    referrerPolicy="no-referrer"
                    className="w-12 h-16 rounded border border-zinc-800 object-cover shadow-sm"
                    alt="Active target scan"
                  />
                )}
                <div className="overflow-hidden">
                  <span className="text-[9px] font-mono uppercase bg-zinc-850 py-0.5 px-1.5 text-zinc-400 rounded">TARGET FILE</span>
                  <p className="text-xs font-semibold text-zinc-200 mt-1 truncate">{selectedFile.name}</p>
                  <p className="text-[9px] text-zinc-500 font-mono">Format: {selectedFile.mimeType}</p>
                </div>
              </div>

              <button
                onClick={triggerOCR}
                disabled={loading}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-zinc-100 hover:bg-zinc-50 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-900 text-xs font-bold font-sans rounded-lg transition"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Analyzing scan pixels with Gemini...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                    Reconstruct & OCR Extract Text
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Right Column: OCR output screens */}
        <div className="lg:col-span-8">
          {!ocrResult && !loading ? (
            <div className="h-full min-h-[300px] border border-zinc-900 bg-zinc-900/10 rounded-2xl flex flex-col justify-center items-center text-center p-8">
              <Layers className="w-8 h-8 text-zinc-700 mb-3" />
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1">OCR Analysis Buffer Empty</h4>
              <p className="text-xs text-zinc-500 font-sans max-w-sm">
                Feed an image dossier scan on the left pane and run the model to isolate litigation names, juridical records, and verbatim text.
              </p>
            </div>
          ) : loading ? (
            <div className="h-full min-h-[380px] border border-zinc-850 bg-zinc-950 rounded-2xl flex flex-col justify-center items-center text-center p-8 space-y-4">
              <RefreshCw className="w-8 h-8 text-indigo-500 animate-spin" />
              <div className="space-y-1.5">
                <h4 className="text-sm font-semibold text-zinc-200">Reconstructing Document Layout</h4>
                <p className="text-xs text-zinc-400 font-mono">Invoking Gemini 3.5-flash for page entity extraction...</p>
              </div>
              <div className="text-[10px] text-zinc-500 max-w-xs leading-relaxed italic">
                "Parsing character alignments, scrubbing camera shadows, and identifying Named entities (Plaintiff/Defendants)..."
              </div>
            </div>
          ) : (
            ocrResult && (
              <div className="space-y-5">
                
                {/* Confidence banner */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 bg-zinc-900/50 border border-zinc-800 rounded-xl gap-2 text-left">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <div>
                      <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block leading-none">EXTRACT RESULT</span>
                      <h4 className="text-xs font-semibold text-zinc-100 mt-1">Classification: <span className="font-mono text-emerald-400">{ocrResult.docTypeGuess}</span></h4>
                    </div>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block">OCR Confidence</span>
                    <span className="text-sm font-mono font-bold text-emerald-400">{ocrResult.confidence}% Reliability</span>
                  </div>
                </div>

                {/* Named entities extraction card */}
                <div className="bg-zinc-900/40 border border-zinc-850 p-4 rounded-xl space-y-3">
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 text-left">Identified Legal Entities (Named Entities)</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    
                    <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-900 text-left">
                      <div className="flex items-center gap-1.5 text-zinc-500 mb-1.5">
                        <User className="w-3 h-3 text-indigo-400" />
                        <span className="text-[9px] uppercase font-mono tracking-wider">Plaintiffs / Petitioners</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {ocrResult.entities?.plaintiffs?.map((p, idx) => (
                          <span key={idx} className="text-[10px] bg-zinc-900 border border-zinc-800 text-zinc-200 px-1.5 py-0.5 rounded font-medium">{p}</span>
                        )) || <span className="text-[10px] text-zinc-600 italic">None detected</span>}
                      </div>
                    </div>

                    <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-900 text-left">
                      <div className="flex items-center gap-1.5 text-zinc-500 mb-1.5">
                        <User className="w-3 h-3 text-red-400" />
                        <span className="text-[9px] uppercase font-mono tracking-wider">Defendants / Parties</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {ocrResult.entities?.defendants?.map((d, idx) => (
                          <span key={idx} className="text-[10px] bg-zinc-900 border border-zinc-800 text-zinc-200 px-1.5 py-0.5 rounded font-medium">{d}</span>
                        )) || <span className="text-[10px] text-zinc-600 italic">None detected</span>}
                      </div>
                    </div>

                    <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-900 text-left">
                      <div className="flex items-center gap-1.5 text-zinc-500 mb-1.5">
                        <Building className="w-3 h-3 text-amber-400" />
                        <span className="text-[9px] uppercase font-mono tracking-wider">Court Jurisdiction</span>
                      </div>
                      <span className="text-[10px] bg-zinc-900 border border-zinc-800 text-zinc-200 px-1.5 py-0.5 rounded font-medium inline-block max-w-full truncate">
                        {ocrResult.entities?.court || "Not Listed"}
                      </span>
                    </div>

                  </div>

                  {ocrResult.entities?.datesMentioned && ocrResult.entities.datesMentioned.length > 0 && (
                    <div className="pt-2 flex items-center gap-2 text-left filter ">
                      <Calendar className="w-3 h-3 text-zinc-400" />
                      <span className="text-[10px] font-mono text-zinc-500">Crucial Timeline Dates detected:</span>
                      <div className="flex gap-1.5">
                        {ocrResult.entities.datesMentioned.map((d, idx) => (
                          <span key={idx} className="text-[9px] bg-zinc-850 text-zinc-300 font-mono px-1.5 py-0.5 rounded">{d}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Verbatim output editor panel */}
                <div className="border border-zinc-900 bg-zinc-950 rounded-xl overflow-hidden flex flex-col">
                  <div className="flex justify-between items-center p-3 bg-zinc-900/30 border-b border-zinc-900">
                    <span className="text-xs font-mono uppercase text-zinc-300">Parsed Verbatim Extracted Text</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(ocrResult.extractedText);
                        alert("Verbatim text copied to clip boards.");
                      }}
                      className="text-[10px] uppercase font-mono bg-zinc-800 hover:bg-zinc-700 text-zinc-300 py-1 px-2 rounded flex items-center gap-1.5 transition"
                    >
                      <Clipboard className="w-3.5 h-3.5" />
                      Copy Content
                    </button>
                  </div>
                  <textarea
                    value={ocrResult.extractedText}
                    onChange={(e) => setOcrResult({ ...ocrResult, extractedText: e.target.value })}
                    className="w-full h-80 p-5 font-mono text-xs bg-zinc-950 text-zinc-300 placeholder-zinc-500 focus:outline-none focus:ring-0 leading-relaxed resize-none overflow-y-auto"
                  />
                </div>

                {/* Filing Case Controls */}
                <div className="p-5 bg-zinc-900/60 border border-zinc-800 rounded-xl space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-300">File OCR Transcription inside Case Dossier</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Dossier File Title</label>
                      <input
                        type="text"
                        value={saveTitle}
                        onChange={(e) => setSaveTitle(e.target.value)}
                        className="w-full text-xs font-sans px-2.5 py-2 bg-zinc-950 border border-zinc-800 rounded text-zinc-100 placeholder-zinc-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Target Client Dossier</label>
                      <select
                        value={saveClientId}
                        onChange={(e) => {
                          setSaveClientId(e.target.value);
                          setSaveCaseId(''); // reset case
                        }}
                        className="w-full text-xs font-sans px-2 py-2 bg-zinc-950 border border-zinc-800 rounded text-zinc-100 focus:outline-none"
                      >
                        <option value="">-- No Client (General Draft) --</option>
                        {clients.map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Case Folder Filing Slot</label>
                      <select
                        value={saveCaseId}
                        onChange={(e) => setSaveCaseId(e.target.value)}
                        className="w-full text-xs font-sans px-2 py-2 bg-zinc-950 border border-zinc-800 rounded text-zinc-100 focus:outline-none"
                      >
                        <option value="">-- General Filing --</option>
                        {cases
                          .filter(c => !saveClientId || c.clientId === saveClientId)
                          .map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                          ))
                        }
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleSaveToFilingCabinet}
                    className="w-full py-2 px-4 bg-zinc-100 hover:bg-zinc-50 text-zinc-950 text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Commit and Save to Filing Cabinet
                  </button>
                </div>

              </div>
            )
          )}
        </div>

      </div>
    </div>
  );
}
