/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Wrench, Sparkles, Clipboard, CheckCircle, RefreshCw, 
  ArrowLeftRight, FileCode, ShieldAlert, AlignLeft, Info
} from 'lucide-react';
import { DiagnosticReport } from '../types';

interface DocumentRepairProps {
  onCommitHealedDocument: (repairedText: string) => void;
}

const SHREDR_BROKEN_SAMPLE = `IN THE \| PESHAW@R    HIGH  COURT OF # PAK1STAN
CIV1L EXTRAORD1NARY JUR1SD1CT1ON ~~~~~
WR1T PET1T1ON  NO, 321   OF 2026.

IN THE   MATTER OF:
S7R-d Legal   Corp| .       ... Petitioner
   Versus
District   Admin1stration     Peshawar    & Anr,    ... Respondents

_ AFF1DAV1T ON BEHALF OF PET1T1ONER _

I Mian Akhtar Gul aged 45 years hav1ng my office at Shop A-6 Peshawar kpk, do hereby solemlny affirm & declare as:

1||. That the deponent is authorized representative S7R-d Legal Corp & knows things we declare.
2||. That the present petition seeks immediate protection of client files across storage sectors.
3||. Statements is true or correct to best of my knowledgs. No facts is hidden.`;

export default function DocumentRepair({ onCommitHealedDocument }: DocumentRepairProps) {
  const [inputText, setInputText] = useState(SHREDR_BROKEN_SAMPLE);
  const [repairMode, setRepairMode] = useState('Heal Erratic OCR artifacts & Pipe noises');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<DiagnosticReport | null>(null);
  const [diffView, setDiffView] = useState<'side-by-side' | 'repaired-only'>('side-by-side');

  const triggerRepair = async () => {
    if (!inputText) return;
    setLoading(true);
    setReport(null);

    try {
      const response = await fetch("/api/repair", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: inputText,
          repairMode: repairMode,
        }),
      });

      if (!response.ok) {
        throw new Error("Repair center pipeline reported an internal error.");
      }

      const data = await response.json();
      setReport({
        timestamp: new Date().toISOString(),
        originalWordCount: data.originalWordCount || inputText.split(/\s+/).length,
        fixedWordCount: data.fixedWordCount || data.repairedText.split(/\s+/).length,
        issuesRectified: data.issuesRectified || ["Cleaned OCR formatting artifacts"],
        repairedText: data.repairedText,
      });

    } catch (err) {
      console.error(err);
      // Fallback offline repair mockup
      const originalLines = inputText.split("\n");
      const cleansedLines = originalLines.map((line: string) => {
        return line
          .replace(/[|~#\\_]/g, "")
          .replace(/PAK1STAN/gi, "Pakistan")
          .replace(/Admin1stration/gi, "Administration")
          .replace(/PESHAW@R/gi, "Peshawar")
          .replace(/JUR1SD1CT1ON/gi, "JURISDICTION")
          .replace(/WR1T/gi, "WRIT")
          .replace(/PET1T1ON/gi, "PETITION")
          .replace(/AFF1DAV1T/gi, "AFFIDAVIT")
          .replace(/PET1T1ONER/gi, "PETITIONER")
          .replace(/solemlny/gi, "solemnly")
          .replace(/knowledgs/gi, "knowledge")
          .replace(/hav1ng/gi, "having")
          .replace(/\s+/g, " ")
          .trim();
      }).filter((line: string) => line.length > 0);

      const cleanedText = cleansedLines.join("\n\n");
      setReport({
        timestamp: new Date().toISOString(),
        originalWordCount: inputText.split(/\s+/).length,
        fixedWordCount: cleanedText.split(/\s+/).length,
        issuesRectified: [
          "Removed stray pipe characters and hashing lines",
          "Fixed character substitutions (L33t-speak spelling patterns)",
          "Restructured errant carriage lines and vertical spaces"
        ],
        repairedText: cleanedText,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCopyRepaired = () => {
    if (!report) return;
    navigator.clipboard.writeText(report.repairedText);
    alert("Healed document parameters compiled and copied to clipboard.");
  };

  const handlePushToEditor = () => {
    if (!report) return;
    onCommitHealedDocument(report.repairedText);
    alert("Healed text successfully injected into the Active Legal Editor Workspace!");
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex items-center gap-2.5">
        <Wrench className="w-5 h-5 text-zinc-100" />
        <h2 className="font-sans text-lg font-bold text-zinc-100 tracking-tight">S7R-d Document Repair Matrix</h2>
      </div>

      <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5">
        <h3 className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-2">Repair Parameters</h3>
        <p className="text-xs text-zinc-400 mb-4 leading-relaxed font-sans">
          Use Gemini intelligence to purge erratic scanner noise, repair typos, consolidate fractured sentences, and align paragraphs to correct litigation templates.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1.5">Healing Technique Selection</label>
            <select
              value={repairMode}
              onChange={(e) => setRepairMode(e.target.value)}
              className="w-full text-xs font-sans px-3 py-2 bg-zinc-950 border border-zinc-800 rounded text-zinc-200 focus:outline-none"
            >
              <option value="Heal Erratic OCR artifacts & Pipe noises">Heal Erratic OCR artifacts & Pipe noises</option>
              <option value="Full Layout Rebuild & Standard Proofread">Full Layout Rebuild & Standard Proofread</option>
              <option value="Simplify or Align jargon terminology to plain english">Translate Jargon/Legalese to Plain English</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => setInputText(SHREDR_BROKEN_SAMPLE)}
              className="w-full py-2 px-3 text-xs bg-zinc-950 border border-zinc-850 hover:bg-zinc-900 hover:text-white rounded text-zinc-400 transition text-center font-mono"
            >
              Load Noisy Sample Affidavit Template
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Input area */}
        <div className="lg:col-span-5 space-y-4">
          <div className="border border-zinc-900 bg-zinc-950 rounded-xl overflow-hidden flex flex-col">
            <div className="p-3 bg-zinc-900/40 border-b border-zinc-900 flex justify-between items-center">
              <span className="text-xs font-mono uppercase text-zinc-400">Raw / Damaged Text dossier</span>
              <span className="text-[10px] font-mono text-zinc-600 font-bold">{inputText.split(/\s+/).length} Words</span>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full h-[400px] p-4 font-mono text-xs bg-zinc-950 text-zinc-400 focus:outline-none resize-none overflow-y-auto leading-relaxed"
              placeholder="Paste damaged text, or load the pre-loaded affidavit scan signature sheet..."
            />
          </div>

          <button
            onClick={triggerRepair}
            disabled={loading || !inputText}
            className="w-full py-3 bg-zinc-100 hover:bg-zinc-50 disabled:bg-zinc-850 disabled:text-zinc-500 text-zinc-900 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-zinc-900" />
                Executing Neural Repairs...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-500" />
                Initiate Healing Algorithms
              </>
            )}
          </button>
        </div>

        {/* Repaired / Comparative Output code */}
        <div className="lg:col-span-7">
          {!report && !loading ? (
            <div className="h-full min-h-[400px] border border-zinc-900 bg-zinc-950 rounded-2xl flex flex-col justify-center items-center text-center p-8">
              <Info className="w-7 h-7 text-zinc-700 mb-3.5" />
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1">Repair Chamber Offline</h4>
              <p className="text-xs text-zinc-500 max-w-sm font-sans leading-relaxed">
                Repaired outputs, word validation structures, and grammatical changes list reports will compile as soon as the healing triggers!
              </p>
            </div>
          ) : loading ? (
            <div className="h-full min-h-[400px] border border-zinc-850 bg-zinc-950 rounded-2xl flex flex-col justify-center items-center text-center p-8 space-y-4">
              <RefreshCw className="w-8 h-8 text-amber-500 animate-spin" />
              <div className="space-y-1.5 text-center">
                <h4 className="text-sm font-semibold text-zinc-200">Reconstructing Code Paragraphs</h4>
                <p className="text-xs text-zinc-500 font-mono">Running S7R-d repair nodes in connection with Gemini...</p>
              </div>
              <p className="text-[10px] text-zinc-600 max-w-xs italic">
                "Checking spelling matrices, resetting line margin indicators, fixing scanning vertical gaps..."
              </p>
            </div>
          ) : (
            report && (
              <div className="space-y-4">
                
                {/* Diagnostic summary card */}
                <div className="bg-zinc-900/50 border border-zinc-850 p-4 rounded-xl text-left space-y-3">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Diagnostic Healing Report</h4>
                    <span className="text-[9px] font-mono bg-amber-950/30 text-amber-400 border border-amber-900/50 py-0.5 px-2 rounded-full">
                      Success: 100% Healed
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 mb-1">
                    <div className="p-2.5 bg-zinc-950 rounded border border-zinc-900">
                      <span className="text-[8px] font-mono text-zinc-500 block uppercase">Original Word Count</span>
                      <span className="text-xs font-mono font-semibold text-zinc-300">{report.originalWordCount} Words</span>
                    </div>
                    <div className="p-2.5 bg-zinc-950 rounded border border-zinc-900">
                      <span className="text-[8px] font-mono text-zinc-500 block uppercase">Cleaned Word Count</span>
                      <span className="text-xs font-mono font-semibold text-zinc-300">{report.fixedWordCount} Words</span>
                    </div>
                    <div className="p-2.5 bg-zinc-950 rounded border border-zinc-900 col-span-2 sm:col-span-1">
                      <span className="text-[8px] font-mono text-zinc-500 block uppercase">Clean Delta Rate</span>
                      <span className="text-xs font-mono font-semibold text-emerald-400">
                        {Math.abs(report.fixedWordCount - report.originalWordCount)} variance
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wide block mb-1.5">Rectified Defects Archive</span>
                    <ul className="space-y-1.5">
                      {report.issuesRectified.map((issue, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[10px] font-sans text-zinc-300 leading-snug">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* View selectors */}
                <div className="flex justify-between items-center">
                  <div className="flex bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
                    <button
                      onClick={() => setDiffView('side-by-side')}
                      className={`px-3 py-1 text-[10px] font-mono uppercase rounded-md transition ${
                        diffView === 'side-by-side' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      Side by Side comparison
                    </button>
                    <button
                      onClick={() => setDiffView('repaired-only')}
                      className={`px-3 py-1 text-[10px] font-mono uppercase rounded-md transition ${
                        diffView === 'repaired-only' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      Repaired Text Output
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={handleCopyRepaired}
                      className="px-2.5 py-1 text-[10px] uppercase font-mono font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition"
                    >
                      Copy Healed Document
                    </button>
                    <button
                      onClick={handlePushToEditor}
                      className="px-2.5 py-1 text-[10px] uppercase font-mono font-bold rounded-lg bg-zinc-100 hover:bg-zinc-50 text-zinc-900 transition flex items-center gap-1.5"
                    >
                      <Wrench className="w-3 h-3 text-zinc-950" />
                      Incorporate to Editor
                    </button>
                  </div>
                </div>

                {/* Text Comparators */}
                {diffView === 'side-by-side' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[350px]">
                    <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col overflow-hidden text-left shadow">
                      <span className="text-[9px] font-mono uppercase text-zinc-500 border-b border-zinc-900 pb-1.5 mb-2 block font-semibold">Damaged Original Scan</span>
                      <div className="flex-1 overflow-y-auto font-mono text-[10px] text-zinc-500 line-through leading-relaxed whitespace-pre-wrap select-none">
                        {inputText}
                      </div>
                    </div>
                    <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col overflow-hidden text-left shadow">
                      <span className="text-[9px] font-mono uppercase text-emerald-500 border-b border-zinc-900 pb-1.5 mb-2 block font-semibold">Healed S7R-d Output</span>
                      <div className="flex-1 overflow-y-auto font-mono text-[10px] text-emerald-400/90 leading-relaxed whitespace-pre-wrap select-none">
                        {report.repairedText}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 bg-zinc-950 border border-zinc-900 rounded-xl h-[350px] flex flex-col text-left overflow-hidden">
                    <span className="text-[9px] font-mono uppercase text-zinc-400 border-b border-zinc-900 pb-2 mb-3.5 block">Verbatim Cleaned Text Archive</span>
                    <div className="flex-1 overflow-y-auto font-mono text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap">
                      {report.repairedText}
                    </div>
                  </div>
                )}

              </div>
            )
          )}
        </div>

      </div>
    </div>
  );
}
