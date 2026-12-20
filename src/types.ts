/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VersionInfo {
  id: string;
  timestamp: string;
  author: string;
  changeSummary: string;
  text: string;
}

export type DocumentType = 'NDA' | 'Brief' | 'Contract' | 'Letter' | 'Pleading' | 'Affidavit' | 'Report' | 'Agreement' | 'Other';

export interface LegalDocument {
  id: string;
  title: string;
  type: DocumentType;
  text: string;
  createdDate: string; // ISO String or YYYY-MM-DD
  caseId: string;      // empty if general
  clientId: string;    // empty if general
  isVaultLocked: boolean;
  versions: VersionInfo[];
  filePath?: string;   // Original uploaded file path or image url if any
  fileType?: 'docx' | 'pdf' | 'image' | 'draft';
}

export interface CaseFolder {
  id: string;
  name: string;
  clientId: string;
  description: string;
  createdDate: string;
  caseNumber: string;
  status: 'Active' | 'Pending' | 'Closed';
}

export interface ClientProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  createdDate: string;
}

export interface OCRResult {
  id: string;
  timestamp: string;
  imageUrl?: string;
  extractedText: string;
  confidence: number;
  docTypeGuess?: string;
  entities?: {
    plaintiffs: string[];
    defendants: string[];
    court?: string;
    datesMentioned: string[];
  };
  repairedText?: string;
}

export interface DiagnosticReport {
  timestamp: string;
  originalWordCount: number;
  fixedWordCount: number;
  issuesRectified: string[];
  repairedText: string;
}

export interface BackupPayload {
  version: string;
  clients: ClientProfile[];
  cases: CaseFolder[];
  documents: LegalDocument[];
  ocrRecords: OCRResult[];
  vaultPin: string;
  securityAttempts: number;
}
