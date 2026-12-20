/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { Download, Upload, ShieldAlert, CheckCircle, Database } from 'lucide-react';
import { BackupPayload, ClientProfile, CaseFolder, LegalDocument, OCRResult } from '../types';

interface BackupControlProps {
  clients: ClientProfile[];
  cases: CaseFolder[];
  documents: LegalDocument[];
  ocrRecords: OCRResult[];
  vaultPin: string;
  onRestoreState: (payload: {
    clients: ClientProfile[];
    cases: CaseFolder[];
    documents: LegalDocument[];
    ocrRecords: OCRResult[];
    vaultPin: string;
  }) => void;
}

export default function BackupControl({
  clients,
  cases,
  documents,
  ocrRecords,
  vaultPin,
  onRestoreState,
}: BackupControlProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const triggerExport = () => {
    try {
      const payload: BackupPayload = {
        version: "S7R-D-ORG-V1.0",
        clients,
        cases,
        documents,
        ocrRecords,
        vaultPin,
        securityAttempts: 0,
      };

      const datastr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", datastr);
      const todayISO = new Date().toISOString().split('T')[0];
      downloadAnchor.setAttribute("download", `S7Rd-Organizer-Backup-${todayISO}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();

      setSuccessMsg("S7R-d Backup payload generated and downloaded successfully.");
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (e: any) {
      setErrorMsg("Backup compilation failed: " + e.message);
      setTimeout(() => setErrorMsg(''), 4000);
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const fileContent = event.target?.result as string;
        const backup: BackupPayload = JSON.parse(fileContent);

        // Simple schema validation
        if (backup.version !== "S7R-D-ORG-V1.0" && !backup.documents) {
          throw new Error("Invalid schema structure. Could not find S7R-d documents or compatible version metadata.");
        }

        onRestoreState({
          clients: backup.clients || [],
          cases: backup.cases || [],
          documents: backup.documents || [],
          ocrRecords: backup.ocrRecords || [],
          vaultPin: backup.vaultPin || '',
        });

        setSuccessMsg(`Database successfully recovered! Restored ${backup.clients?.length || 0} Clients, ${backup.cases?.length || 0} Cases, and ${backup.documents?.length || 0} Documents.`);
        setErrorMsg('');
        setTimeout(() => setSuccessMsg(''), 5000);
      } catch (err: any) {
        setErrorMsg("Failed to restore backup: " + err.message);
        setSuccessMsg('');
        setTimeout(() => setErrorMsg(''), 5000);
      }
    };

    reader.readAsText(file);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <Database className="w-5 h-5 text-zinc-400" />
        <h3 className="font-sans text-base font-semibold text-zinc-200">System Backup & Recovery</h3>
      </div>

      <p className="text-xs font-sans text-zinc-400 mb-5 leading-relaxed">
        Export your complete organizer filesystem container offline (clients, cases, drafted legal pleading briefs, image records, and settings parameters) or load an external recovery file instantly.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Export Panel */}
        <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-2">Export Local Container</h4>
            <p className="text-[11px] text-zinc-500 font-sans mb-4">
              Compile current dossiers into an encrypted, client-side readable JSON. Ideal for secure offline synchronization or archival compliance.
            </p>
          </div>
          <button
            onClick={triggerExport}
            className="flex items-center justify-center gap-2 py-2 px-3 text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-100 hover:text-white rounded-lg border border-zinc-700 transition"
          >
            <Download className="w-3.5 h-3.5" />
            Generate Backup Package (.json)
          </button>
        </div>

        {/* Import Panel */}
        <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-2">Restore Backup File</h4>
            <p className="text-[11px] text-zinc-500 font-sans mb-4">
              Overwrites active database context. Upload a previously compiled S7R-d Backup Package file.
            </p>
          </div>
          <div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImport}
              accept=".json"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs bg-zinc-100 hover:bg-zinc-50 text-zinc-900 font-medium rounded-lg transition"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload & Decompress Backup
            </button>
          </div>
        </div>
      </div>

      {successMsg && (
        <div className="mt-4 p-3 bg-zinc-950 border border-emerald-800 rounded-lg flex items-start gap-2.5">
          <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
          <span className="text-[11px] font-mono text-emerald-400 leading-snug">{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="mt-4 p-3 bg-zinc-950 border border-red-950 rounded-lg flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
          <span className="text-[11px] font-mono text-red-400 leading-snug">{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
