/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Folder, FolderOpen, RefreshCw, FolderTree, CheckCircle2, ChevronRight,
  Shield, Check, Play, AlertCircle, Wrench, FileText, Download, 
  Trash2, HardDrive, Cpu, Search, Lock, Edit, Printer, Image as ImageIcon,
  ChevronDown, BookOpen, Save, CheckCircle as CheckCircleIcon, RotateCcw, Paintbrush, ZoomIn,
  Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, FileSpreadsheet, Eye, Type, Sparkles,
  Award, Share2
} from 'lucide-react';
import { LegalDocument } from '../types';

interface FileToOrganize {
  id: string;
  name: string;
  originalPath: string;
  fileSizeKb: number;
  extension: 'docx' | 'pdf' | 'png' | 'xlsx';
  inferredDate: string; // YYYY-MM-DD
  status: 'unorganized' | 'organized' | 'fixing' | 'error';
  targetFolder?: string;
  textContent?: string;
}

interface ActiveFolderOrganizerProps {
  documents: LegalDocument[];
  onAddToTimeline: (title: string, type: string, text: string, date: string) => void;
  onOpenDocumentInEditor: (docId: string) => void;
}

// Predefined Pakistani Stamp Paper & Legal Drafting Templates
const DRAFTING_TEMPLATES = [
  {
    id: "tpl-stamp-rent",
    title: "1,200 PKR Govt of KPK Tenancy Stamp Paper",
    type: "Contract",
    content: `===================================================================
      GOVERNMENT OF KHYBER PAKHTUNKHWA (KPK) PROVINCIAL STAMP PAPER
                    VALUE: PKR 1,200.00 | CODE: PHC-ST-89012
===================================================================

THIS TENANCY AGREEMENT is executed at Peshawar on this 12th day of April, 2026, by and between:

MALIK JAHANGIR KHAN, S/O Malik Shahbaz Khan
Resident of University Road, Peshawar, Pakistan (hereinafter referred to as the "LESSOR", which expression shall mean and include his heirs, successors-in-interest, and assigns).

AND

CELESTIAL CELLULAR TRADERS, through its managing partner Muhammad Khalid,
Holding CNIC No. 17301-9988776-3 (hereinafter referred to as the "LESSEE").

WHEREAS, the Lessor is the absolute legal owner of Commercial Plaza Shop No. 12-B, Ground Floor, Jahangir Commercial Plaza, University Road, Peshawar, Khyber Pakhtunkhwa.

NOW THIS INDENTURE WITNESSETH AS UNDER:

1. RENTAL PERIOD AND escalation: The tenancy is granted for a fixed period of three (3) years. The rent shall be escalated by 10% per annum compounding at the end of each consecutive calendar year.
2. MONTHLY RENTAL PAYMENT: The monthly rent is fixed at PKR 150,000.00 (One Hundred and Fifty Thousand Rupees) to be paid in advance by the 5th of each calendar month.
3. SECURITY ADVANCE DEPOSIT: The Lessee has deposited a security advance of PKR 450,000.00 (Four Hundred and Fifty Thousand Rupees) with the Lessor which is completely refundable at the time of vacant handover of the premises.
4. UTILITIES AND TAXES: All electricity, water, gas, and sanitation taxes levied on shop usage shall be paid timely by the Lessee.
5. DISPUTE JURISDICTION: Any differences of opinion shall be referred to arbitration in Peshawar, KPK under the Arbitration Act 1940, subject only to the jurisdiction of the Peshawar High Court.

IN WITNESS WHEREOF, the parties hereto set their hands today:


Lessor Signature: _______________________
Malik Jahangir Khan


Lessee Signature: _______________________
Muhammad Khalid`
  },
  {
    id: "tpl-wakalatnama",
    title: "Waqalat Nama - Peshawar High Court",
    type: "Other",
    content: `===================================================================
          WAKALATNAMA (ADVOCATE POWER OF ATTORNEY ACT 1882)
              IN THE HONOURABLE PESHAWAR HIGH COURT, PESHAWAR
===================================================================

Case No. WP/CIVIL/321/2026
In the Matter of: Mian Akhtar Gul  ... Petitioner
Versus
District Administration Peshawar & Anr. ... Respondents

KNOW ALL MEN BY THESE PRESENTS, that I/we, the undersigned Petitioner, do hereby appoint and constitute:

MIAN AKHTAR GUL, Advocate Supreme Court & Peshawar High Court
Cabinet Office: Khyber Legal Advocates & Co., Shop A-6 Peshawar kpk.

as my/our Attorney/Counsel to appear, plead, act, sign, adjust, compromise, withdraw, file revisions, or refer to arbitration in the above-mentioned litigation before this Court or any appellate tribunal.

And I/we hereby agree to ratify and confirm all acts, submissions, and representations lawfully carried out by the said Advocate as my/our own absolute actions.

IN WITNESS WHEREOF, signed this day of May 31, 2026.


EXECUTANT(S): ______________________
Malik Jahangir Khan


ACCEPTED BY COUNSEL: _________________
Mian Akhtar Gul, Advocate PHC`
  },
  {
    id: "tpl-criminal-bail",
    title: "Sec. 497 CrPC Post-Arrest Bail Petition",
    type: "Pleading",
    content: `IN THE COURT OF THE DISTRICT & SESSIONS JUDGE, PESHAWAR
Criminal Petition No: PHC-CR-224 of 2026

Mian Akhtar Gul, S/O Malik Shahbaz Gul
Resident of Tehkal Payan, Peshawar.                       ... Petitioner (In Custody)

Versus

The State, through SHO PS Town Peshawar.                   ... Respondent

PETITION UNDER SECTION 497 OF THE CODE OF CRIMINAL PROCEDURE 1898 FOR THE GRANT OF POST-ARREST BAIL IN FIR NO. 451/2026 U/S 379/411 PPC, PS TOWN, PESHAWAR.

Respectfully Sheweth:

1. That the Petitioner has been falsely implicated in the abovementioned case by the local police due to absolute malice and business rivalry.
2. That there is no independent, eye-witness testimony available on the record of investigation linking the Petitioner to the alleged offense.
3. That the recovery of the alleged property is highly doubtful and violates the mandatory provisions of Section 103 CrPC.
4. That the offense does not fall within the prohibitory clause of Section 497 CrPC, and bail is a statutory right in offences of this nature.
5. That the petitioner is a respectable citizen of Peshawar, KPK, and is ready to furnish reliable surety bonds to the complete satisfaction of this Honourable Court.

PRAYER:
It is therefore most humbly prayed that this learned court may graciously accept this petition and release the Petitioner on bail till final disposal of the main trial.

Advocate for Petitioner: _________________
Mian Akhtar Gul, Advocate PHC`
  },
  {
    id: "tpl-stamp-pkr100",
    title: "100 PKR General Stamp Affidavit Statement",
    type: "Affidavit",
    content: `===================================================================
              GOVERNMENT OF KHYBER PAKHTUNKHWA PROVINCIAL AFFIDAVIT
                    VALUE: PKR 100.00 | CODE: KPK-AFF-11442
===================================================================

BEFORE THE OATH COMMISSIONER / NOTARY PUBLIC, PESHAWAR, KPK

I, Gul Zaman Shinwari, S/O Shah Zaman Shinwari,
Resident of Shinwari House, Tehsil Kabal, Swat, Pakistan, do hereby solemnly declare, affirm, and state on oath as under:

1. That the deponent is a citizen of Pakistan and a permanent resident of Khyber Pakhtunkhwa.
2. That all marble quarry extractions in demarcated block Survey Blocks A & B Swat are operating in strict accordance with provincial mining acts.
3. That no illegal mining excavation is being conducted and all royalty shares are fully paid up without default.
4. That this statement is correct and true to the best of my knowledge, and no portion of this solemn declaration is false.

DEPONENT: _______________________
Gul Zaman Shinwari

VERIFICATION:
Verified on oath at Peshawar on this 31st day of May, 2026, that the contents of this affidavit are perfectly true and correct to the best of my belief.

Signed: ___________________
Oath Commissioner Peshawar`
  }
];

export default function ActiveFolderOrganizer({ 
  documents, 
  onAddToTimeline,
  onOpenDocumentInEditor 
}: ActiveFolderOrganizerProps) {
  
  // Choose Drive: 'E:\USB Flash Disk' | 'C:\Users\Admin\Documents' | 'D:\Peshawar_Court_Unorganized'
  const [selectedStoragePath, setSelectedStoragePath] = useState<string>('E:\\USB Flash Disk');
  const [searchFilter, setSearchFilter] = useState('');
  const [isOrganizingAll, setIsOrganizingAll] = useState(false);
  const [lastActionLog, setLastActionLog] = useState<string>('Welcome. Please select a file to view and edit in the Preview Pane.');
  const [isScanning, setIsScanning] = useState(false);
  const [folderTreeExpanded, setFolderTreeExpanded] = useState<Record<string, boolean>>({
    'D:': true,
    'D:\\Word Files': true,
    'D:\\PDF Files': true,
    'D:\\Word Files\\Year 2026': true,
    'D:\\Word Files\\Year 2025': true,
  });

  const [selectedFileId, setSelectedFileId] = useState<string | null>("scr-1");
  const [editingContent, setEditingContent] = useState<string>('');
  const [isVerbatimEditing, setIsVerbatimEditing] = useState(false);

  // Krooki Interactive Map painting/crop styles
  const [crookiHighlight, setCrookiHighlight] = useState<string | null>(null);
  const [crookiZoom, setCrookiZoom] = useState<number>(1);
  const [crookiLabelInput, setCrookiLabelInput] = useState('Swat Marble Boundary Block Alpha');
  const [crookiLabels, setCrookiLabels] = useState<Array<{x: number, y: number, text: string}>>([
    { x: 120, y: 75, text: "Survey Block A (Shinwari)" },
    { x: 280, y: 150, text: "Access Path - Cable Car Way" }
  ]);

  // Simulated PC Files
  const [scannedFiles, setScannedFiles] = useState<FileToOrganize[]>(() => {
    return [
      {
        id: "scr-1",
        name: "WritAgreement_AhmadKhan_18_May_2025.docx",
        originalPath: "E:\\WritAgreement_AhmadKhan_18_May_2025.docx",
        fileSizeKb: 245,
        extension: "docx",
        inferredDate: "2025-05-18",
        status: "unorganized",
        textContent: `=== HIGH COURT WRIT ALIGNED RESOLUTION ===
        
IN THE PESHAWAR HIGH COURT, PESHAWAR
Writ Petition Civil Case No: PHC-CR-180 of 2025

IN THE MATTER OF:
SAGHIR AHMAD, S/O Muhammad Ahmad
R/O Shop A-6 Peshawar kpk, Pakistan      ... Petitioner

Versus

Land Revenue Officer Swat & Ors.          ... Respondents

SOLEMN CONVENANT & LEASE RIGHTS RESTORATION

The petitioner respectfully prays that the court may graciously restore original possession rights of marble block extraction surveys under the Mines and Minerals Act Khyber Pakhtunkhwa 2012. All supporting documents and stamp papers are attached in the primary chronological case file D:\\Word Files.`
      },
      {
        id: "scr-2",
        name: "AffidavitStampCopy_MianAkhtar.pdf",
        originalPath: "E:\\AffidavitStampCopy_MianAkhtar.pdf",
        fileSizeKb: 1450,
        extension: "pdf",
        inferredDate: "2025-05-18",
        status: "unorganized",
        textContent: `IN THE PESHAWAR HIGH COURT, PESHAWAR
CIVIL EXTRAORDINARY JURISDICTION
WRIT PETITION NO. 9982-S7R OF 2025

I, Mian Akhtar Gul, aged 45 years, Advocate Peshawar High Court, deponent on behalf of Khyber Legal Advocates & Co., shop a-6 Peshawar, do hereby declare on solemn oath that all files are prepared in accordance with Khyber Pakhtunkhwa judicial guidelines.

Signed at Peshawar on May 18, 2025.`
      },
      {
        id: "scr-3",
        name: "RentDisputePeshawar_04_April_2026.docx",
        originalPath: "E:\\RentDisputePeshawar_04_April_2026.docx",
        fileSizeKb: 188,
        extension: "docx",
        inferredDate: "2026-04-04",
        status: "unorganized",
        textContent: `STAMP PAPER DEED - COMMERCIAL TENANCY escrows

RENT REVISION escalations at Peshawar Plaza, University Road:
Owner: Malik Jahangir Khan
Tenant: Celestial Cellular Traders

agreed rent is PKR 150,000 monthly. 
escalation rate established as 10% computed every April 4th. 
This is a secure civil binding agreement.`
      },
      {
        id: "scr-4",
        name: "PropertyLayoutMapKrooki.png",
        originalPath: "E:\\PropertyLayoutMapKrooki.png",
        fileSizeKb: 5410,
        extension: "png",
        inferredDate: "2026-05-31",
        status: "unorganized",
        textContent: "[Image Layout Krooki Map - Swat District Ward 4]"
      },
      {
        id: "scr-5",
        name: "PeshawarMutationRegistry_651_May2026.docx",
        originalPath: "E:\\PeshawarMutationRegistry_651_May2026.docx",
        fileSizeKb: 110,
        extension: "docx",
        inferredDate: "2026-05-17",
        status: "unorganized",
        textContent: "PESHAWAR MUTATION (INTEQAL REGISTRY) REGISTER D\n\nMutation Number: 651-KPK\nDate: May 17, 2026\nTehsil / District: Peshawar kpk\nSeller/Transferor: Muhammad Khalid Shinwari\nBuyer/Transferee: Malik Jahangir Khan"
      },
      {
        id: "scr-6",
        name: "LegacyClaimFile_Archive2024.docx",
        originalPath: "E:\\LegacyClaimFile_Archive2024.docx",
        fileSizeKb: 154,
        extension: "docx",
        inferredDate: "2024-11-12",
        status: "unorganized",
        textContent: "HISTORIC ARBITRATION DEED - PESHAWAR CITIZENS COMMITTEE\n\nCivil claim dispute regarding ancestral land boundaries at Kohat Road. Disputed sector: 4.5 Kanals. Arbitrators: Saghir Ahmad (Shop A-6 Peshawar kpk)."
      },
      {
        id: "scr-7",
        name: "Swat_Marble_Extraction_Ledger_2026.xlsx",
        originalPath: "E:\\Swat_Marble_Extraction_Ledger_2026.xlsx",
        fileSizeKb: 382,
        extension: "xlsx",
        inferredDate: "2026-05-31",
        status: "unorganized",
        textContent: "ID\tMarble Category\tTonnes Extracted\tRate PKR/Ton\tTotal PKR\n1\tWhite Statuary Swat\t150\t12500\t1875000\n2\tGreen Onyx Grade-A\t85\t18000\t1530000\n3\tGrey Dolomite Peshawar\t210\t4500\t945000\n4\tPink Marble Buner\t90\t9500\t855000\n5\tSwat Dark Serpent\t120\t7000\t840000\n6\tGranite Block Ziarat\t110\t11000\t1210000\n7\tTotal Extraction\t765\t\t7255000"
      },
      {
        id: "scr-8",
        name: "CORRUPTED_DamagedBrief_Peshawar.docx",
        originalPath: "E:\\CORRUPTED_DamagedBrief_Peshawar.docx",
        fileSizeKb: 13,
        extension: "docx",
        inferredDate: "2026-05-31",
        status: "error",
        textContent: "[!] FATAL BUFFER OVERRUN - EXTREME XML SCHEMA CORRUPTION DETECTED IN SECTOR 0xFA481B.\n\nRaw sector bytes dump:\n0000: 50 4B 03 04 14 00 06 00 08 00 00 00 21 00 EE DE EA DF\n0010: E0 41 BC DF ED C2 99 18 AF EF BB BF D8 AA C3 AC EF C7\n0020: [SYSTEM EXCEPTION_ILLEGAL_CHARSET_FAULT_IN_WORD_ZIP_CONTAINER]\n\nRepair needed using S7R-d Advanced Structural Rebuilder..."
      }
    ];
  });

  // Track currently inspected file
  const activeFile = scannedFiles.find(f => f.id === selectedFileId) || null;

  // Tabbed Control Hub states
  const [activeTabPanel, setActiveTabPanel] = useState<'template_wizard' | 'corrupt_repair' | 'drive_cloud'>('template_wizard');

  // Multi-Category Template Generator fields
  const [generatorCategory, setGeneratorCategory] = useState<string>('civil_court');
  const [formPlaintiff, setFormPlaintiff] = useState('Malik Jahangir Khan (Peshawar Res)');
  const [formRespondent, setFormRespondent] = useState('Central Land Revenue Officer, Peshawar');
  const [formSection, setFormSection] = useState('Section 489-F PPC / Section 117 Revenue Act');
  const [formAuthority, setFormAuthority] = useState('Senior Civil Judge Court, Peshawar');
  const [formDetail, setFormDetail] = useState('Demarcation dispute regarding ancestral 4.5 Kanals partition blocks on University Road.');
  const [formExtraValue, setFormExtraValue] = useState('1,200 PKR Stamp No: PHC-ST-89012');

  // HardDrive, Cloud & Wireless linkage states
  const [gDriveLinked, setGDriveLinked] = useState(false);
  const [oneDriveLinked, setOneDriveLinked] = useState(false);
  const [wirelessConnected, setWirelessConnected] = useState(true);
  const [localSSID, setLocalSSID] = useState('Shop_A6_Drafting_Terminal');
  const [isWirelessScanning, setIsWirelessScanning] = useState(false);

  // Corrupted docx repairing process simulation
  const [repairState, setRepairState] = useState<'idle' | 'scanning' | 'rebuilding' | 'aligning' | 'completed'>('idle');
  const [repairProgress, setRepairProgress] = useState(0);
  const [repairFileId, setRepairFileId] = useState<string>('scr-8');


  // New States for Advanced Word & Excel previews / editing
  const [previewSearchQuery, setPreviewSearchQuery] = useState('');
  
  // Word design latest features formatting toggles
  const [wordBold, setWordBold] = useState(false);
  const [wordItalic, setWordItalic] = useState(false);
  const [wordUnderline, setWordUnderline] = useState(false);
  const [wordAlign, setWordAlign] = useState<'left' | 'center' | 'right' | 'justify'>('left');
  const [wordFontSize, setWordFontSize] = useState('14px');
  const [wordFontFamily, setWordFontFamily] = useState('font-sans');
  const [wordWatermark, setWordWatermark] = useState(''); // "CONFIDENTIAL", "GOVERNMENT OF KPK", "APPROVED BY SAGHIR AHMAD KHAN"
  
  // Dynamic spreadsheet matrix for Excel editor
  const [spreadsheetGrid, setSpreadsheetGrid] = useState<string[][]>([]);
  
  // Re-parse excel rows dynamically whenever active file is selected or loaded
  useEffect(() => {
    if (activeFile) {
      if (activeFile.extension === 'xlsx') {
        const rows = (activeFile.textContent || '').split('\n').map(r => r.split('\t'));
        // Pad to ensure we have at least 8 rows and 5 columns
        while (rows.length < 9) {
          rows.push(["", "", "", "", ""]);
        }
        const paddedRows = rows.map(r => {
          const newRow = [...r];
          while (newRow.length < 5) newRow.push("");
          return newRow;
        });
        setSpreadsheetGrid(paddedRows);
      } else {
        setPreviewSearchQuery('');
      }
    }
  }, [selectedFileId]);

  // Recalculates multiplication totals and sum on edit of excel spreadsheet
  const handleExcelCellChange = (rowIndex: number, colIndex: number, expr: string) => {
    const updatedGrid = spreadsheetGrid.map((r, rIdx) => {
      if (rIdx === rowIndex) {
        const newR = [...r];
        newR[colIndex] = expr;
        return newR;
      }
      return r;
    });

    // Auto-calculate Total PKR representing: Tonnes (col 2) * Rate (col 3)
    for (let r = 1; r < updatedGrid.length - 1; r++) {
      const tonnes = parseFloat(updatedGrid[r][2]) || 0;
      const rate = parseFloat(updatedGrid[r][3]) || 0;
      if (tonnes && rate) {
        updatedGrid[r][4] = String(tonnes * rate);
      }
    }

    // Auto calculate Total Extraction row at bottom
    let totalTonnesSum = 0;
    let totalValueSum = 0;
    for (let r = 1; r < updatedGrid.length - 1; r++) {
      totalTonnesSum += parseFloat(updatedGrid[r][2]) || 0;
      totalValueSum += parseFloat(updatedGrid[r][4]) || 0;
    }
    
    const lastRowIndex = updatedGrid.length - 1;
    updatedGrid[lastRowIndex][0] = "Total Calculation";
    updatedGrid[lastRowIndex][1] = "Peshawar Records";
    updatedGrid[lastRowIndex][2] = String(totalTonnesSum);
    updatedGrid[lastRowIndex][3] = "";
    updatedGrid[lastRowIndex][4] = String(totalValueSum);

    setSpreadsheetGrid(updatedGrid);

    // Sync back to verbatim text buffer
    const compiledTSV = updatedGrid.map(r => r.join('\t')).join('\n');
    setEditingContent(compiledTSV);
  };

  useEffect(() => {
    if (activeFile) {
      setEditingContent(activeFile.textContent || '');
    }
  }, [selectedFileId, scannedFiles]);

  const toggleFolderNode = (node: string) => {
    setFolderTreeExpanded(prev => ({ ...prev, [node]: !prev[node] }));
  };

  const handleStoragePathChange = (path: string) => {
    setSelectedStoragePath(path);
    setIsScanning(true);
    setLastActionLog(`Configuring target to ${path}. Initializing drive sector analysis...`);
    
    setTimeout(() => {
      setIsScanning(false);
      setScannedFiles(prev => prev.map(f => {
        const baseName = f.name;
        return {
          ...f,
          originalPath: `${path}\\${baseName}`,
          status: 'unorganized',
          targetFolder: undefined
        };
      }));
      setLastActionLog(`Successfully scanned ${scannedFiles.length} files located in PC ${path}`);
    }, 1200);
  };

  const handleOrganizeSingleFile = (fileId: string) => {
    const file = scannedFiles.find(f => f.id === fileId);
    if (!file) return;

    const dateParts = file.inferredDate.split('-');
    const year = dateParts[0];
    const monthNum = dateParts[1];
    const day = dateParts[2];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const monthName = months[parseInt(monthNum) - 1] || 'May';

    const organizedSubPath = `D:\\Word Files\\Year ${year}\\${monthName} ${year}\\${day} ${monthName} ${year}`;
    
    setScannedFiles(prev => prev.map(f => {
      if (f.id === fileId) {
        return {
          ...f,
          status: 'organized',
          targetFolder: organizedSubPath
        };
      }
      return f;
    }));

    onAddToTimeline(
      file.name.replace(/\.[^/.]+$/, "").replace(/_/g, " "),
      file.extension === 'pdf' ? 'Brief' : 'Pleading',
      file.textContent || "Chronologically Filed Record.",
      file.inferredDate
    );

    setLastActionLog(`Organized: ${file.name} -> Filed securely under ${organizedSubPath}`);
  };

  const handleOrganizeAllMessy = () => {
    setIsOrganizingAll(true);
    setLastActionLog("Initializing batch chronological auto-organization on scanned PC drive sectors...");
    
    let counter = 0;
    const processNext = () => {
      if (counter >= scannedFiles.length) {
        setIsOrganizingAll(false);
        setLastActionLog(`Batch completed! Organized files successfully into chronological D:\\ directories.`);
        return;
      }
      
      const file = scannedFiles[counter];
      if (file.status === 'unorganized') {
        handleOrganizeSingleFile(file.id);
      }
      
      counter++;
      setTimeout(processNext, 300);
    };

    processNext();
  };

  // Advanced Court petitions / bills dynamic compiling engine
  const handleCompileAdvancedCustomTemplate = () => {
    const plaintiff = formPlaintiff.trim() || 'Malik Jahangir Khan';
    const respondent = formRespondent.trim() || 'Central Revenue Officer / Police Dept Peshawar';
    const section = formSection.trim() || 'Section 489-F PPC';
    const authority = formAuthority.trim() || 'Sessions Judge Court, Peshawar';
    const detail = formDetail.trim() || 'Matter regarding partition dispute circles.';
    const extra = formExtraValue.trim() || 'KPK-2026-6651';

    let titleSuffix = plaintiff.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 15);
    let filename = `${generatorCategory.toUpperCase()}_${titleSuffix}_Compiled.docx`;
    let isXlsx = generatorCategory === 'shopkeeper_bill';
    if (isXlsx) {
      filename = `Invoice_${titleSuffix}_Billing.xlsx`;
    }

    let compiledContent = '';

    switch (generatorCategory) {
      case 'civil_court':
        compiledContent = `===================================================================
      GOVERNMENT OF KHYBER PAKHTUNKHWA PROVINCIAL STAMP PAPER
            VALUE: PKR 100.00 | SERIAL NO: KPK-ST-992B1
===================================================================

IN THE HONORABLE COURT OF THE SENIOR CIVIL JUDGE, PESHAWAR, KPK

Civil Suit No: ____________ of 2026

${plaintiff} S/O ________________
Resident of Peshawar Capital District, Pakistan           ... Plaintiff

Versus

${respondent}
Resident of Peshawar Circle, KPK.                          ... Defendant

SUIT FOR PERMANENT INJUNCTION, RESTORATION OF POSSESSION AND CADASTRAL RECORD CORRECTION UNDER THE LAND REVENUE CODES.

Respectfully Sheweth:

1. That the Plaintiff is the rightful absolute possessor of land property boundaries located in Peshawar Circle.
2. That the Defendant is attempting illegal tresspass and boundaries tampering under pretense of private mutations.
3. That the instant dispute has been reported to the Halqa Patwari under ${section}.
4. That the Defendant has failed to observe lawful division directives, violating established High Court guidelines.
5. That the cause of action arises daily at Peshawar Circle. Valuation is sufficient for court purposes.

STATEMENT OF FACTS:
${detail}

PRAYER:
Therefore, it is most respectfully prayed that a decree for Permanent Injunction be passed in favor of Plaintiff, restraining Defendant from performing excavation or perimeter fencing.

PLAINTIFF / EXECUTANT:
Through Representative
________________________

[Document Composed and Aligned by: Saghir Ahmad Law Composer, Shop A-6, Peshawar]`;
        break;

      case 'magistrate':
        compiledContent = `===================================================================
                  FORM OF CRIMINAL CASE COMPILING - SEC 497 CrPC
===================================================================

IN THE COURT OF THE JUDICIAL MAGISTRATE I, DISTRICT PESHAWAR, KPK

Criminal Bail Petition No: _________ of 2026

${plaintiff} S/O ________________
Resident of Peshawar, Pakistan.                            ... Petitioner/Accused

Versus

The State through SHO PS ${respondent}.                     ... Respondent State

PETITION UNDER SECTION 497 OF THE CODE OF CRIMINAL PROCEDURE 1898 FOR THE GRANT OF POST-ARREST BAIL IN FIR NO. ${extra} COGNIZABLE UNDER PPC JURISDICTION.

Respectfully Sheweth:

1. That the Petitioner-accused has been falsely roped into the instant case by PS staff under Section ${section}.
2. That there is no independent eye-witness testimony. Recovery is completely planted and disputed.
3. That the offence is not governed by the prohibitory clause of Section 497.
4. That trial has commenced and physical custody is no longer required.

PRAYER:
It is most respectfully prayed that post-arrest bail may graciously be granted to the Petitioner.

APPLICANT:
________________________

[Draft prepared by: Saghir Ahmad Document Composer, Peshawar District]`;
        break;

      case 'atc':
        compiledContent = `===================================================================
             IN THE COURT OF SPECIAL JUDGE, ANTI-TERRORISM COURT (ATC), PESHAWAR
===================================================================

ATC Miscellaneous Criminal Petition No: ________ / 2026

${plaintiff}
Resident of KPK Circle.                                    ... Applicant/Accused

Versus

The State, through Special Prosecutor, KPK.                ... Respondent

PETITION FOR INTERIM BAIL & PROCEDURAL DISMISSAL UNDER SECTION 26-B OF THE ANTI-TERRORISM ACT 1997.

Respectfully Sheweth:
That the applicant is subject to malicious persecution in connection with FIR ${extra}. The offense cited under ${section} is completely baseless and lacks chemical or physical evidence on record.

STATEMENT OF DEFENSE DETAILS:
${detail}

PRAYER:
Grant protection and stop direct arrest orders pending trial.

COMPOSED AT INSTRUCTIONS OF COUNSEL:
_____________________________________
SAGHIR AHMAD GENERAL COMPOSER, SHOP A-6 PESHAWAR`;
        break;

      case 'service_tribunal':
        compiledContent = `===================================================================
                BEFORE THE HONORABLE KPK SERVICE TRIBUNAL, PESHAWAR
===================================================================

Service Appeal No: ____________ of 2026

${plaintiff}
Departmental Seniority scale code: ${extra}.                   ... Appellant

Versus

1. Government of Khyber Pakhtunkhwa through Chief Secretary, Peshawar.
2. Secretary Department of ${respondent}.                 ... Respondents

APPEAL UNDER SECTION 4 OF THE KPK SERVICE TRIBUNALS ACT 1974 AGAINST ORDER DATED: 12-05-2026.

Grounds of Appeal:
1. That the department has illegally demoted Appellant's retroactive pay scales without due inquiry.
2. That seniority scale is protected under KPK Civil Servants Rules, 1973 ${section}.
3. The detail is: ${detail}

PRAYER:
Allow the appeal and declare the impugned administrative order void ab initio.

APPELLANT REPRESENTATION:
_________________________
Composed by: Saghir Ahmad, Official Drafter for Services, Peshawar`;
        break;

      case 'supreme_court':
        compiledContent = `===================================================================
          IN THE SUPREME COURT OF PAKISTAN (APPELLATE JURISDICTION)
===================================================================

Civil Petition for Leave to Appeal (CPLA) No: _________ of 2026

${plaintiff} S/O ________________
Resident of Pakistan.                                      ... Petitioner

Versus

${respondent}                                              ... Respondent

PETITION UNDER SCALE CIVIL APPELLATE CODES SEEKING LEAVE TO APPEAL AGAINST THE IMPUGNED WRIT JUDGEMENT OF THE PESHAWAR HIGH COURT.

Respectfully Sheweth:

1. That the Petitioner is highly aggrieved of the Peshawar High Court decree in Writ Petition No. ${extra}.
2. That key evidentiary points regarding ${section} were neglected by the appellate bench.
3. The substantial questions of law of public relevance are: ${detail}

PRAYER:
Grant leave to appeal and set aside the High Court judgement.

COMPOSITION COMPILATION RECORD:
__________________________________
S7R-D SUPREME MASTER OUTLINE COMPILER • SAGHIR AHMAD, PESHAWAR`;
        break;

      case 'police_station':
        compiledContent = `To,
The Capital City Police Officer (CCPO) / IGP / Senior Superintendent (SSP)
Police Headquarters, Peshawar Circle, KPK, Pakistan.

Subject: COMPLAINT UNDER SECTION 22-A & 22-B CrPC FOR DIRECTING REGISTRATION OF FIR FOR ROBBERY & CRIMINAL INTIMIDATION.

Respected CCPO/IGP,

I, ${plaintiff}, holding CNIC ________________, resident of Peshawar, would like to bring to your high attention that on dated 15-05-2026, the opponent party:

${respondent}

forcibly trespassed into my premises and threatened grave bodily harm, committed theft of valuable documents & bills corresponding to ${section}.

PRAYER:
Please direct the local SHO to lodge an FIR and protect applicant.

Sincerely,
${plaintiff}

[Composed by: Saghir Ahmad, Drafting Specialist for Public Petitions, Peshawar]`;
        break;

      case 'revenue_dc':
        compiledContent = `===================================================================
      BEFORE THE DEPUTY COMMISSIONER / DISTRICT REVENUE COLLECTOR, PESHAWAR
===================================================================

Land Revenue Demarcation File No: _________ / 2026

${plaintiff}
Resident of Tehsil Central, Peshawar kpk.                  ... Applicant

Versus

${respondent}
Resident of ________________.                              ... Opponent

APPLICATION UNDER SECTION 117 OF THE LAND REVENUE ACT 1967 FOR DIRECTION TO HALQA PATWARI FOR BOUNDS DEMARCATION.

Respected Deputy Commissioner,

1. That the Applicant bought land measuring ${extra} under Mutation Registration No. 651.
2. That the opponent is causing boundary friction violating land layout maps.
3. That demarcation under surveyor is essential to maintain peace and order.

APPLICANT:
_______________________
Composed for DC Office by: Saghir Ahmad Land Specialist, Shop A-6 Peshawar`;
        break;

      case 'shopkeeper_bill':
        compiledContent = `ID\tMarble Category\tTonnes Extracted\tRate PKR/Ton\tTotal PKR
1\t${plaintiff}\t120\t18000\t2160000
2\t${respondent}\t40\t25000\t1000000
3\tTotal Billing Value\t160\t\t3160000`;
        break;

      default:
        compiledContent = `DRAFT COMPILED BY SAGHIR AHMAD\n\nParties: ${plaintiff} vs ${respondent}\nCategory: ${generatorCategory}`;
    }

    const newF: FileToOrganize = {
      id: `scr-dyn-${Date.now()}`,
      name: filename,
      originalPath: `${selectedStoragePath}\\${filename}`,
      fileSizeKb: isXlsx ? 250 : 180,
      extension: isXlsx ? 'xlsx' : 'docx',
      inferredDate: '2026-05-31',
      status: 'unorganized',
      textContent: compiledContent
    };

    setScannedFiles([...scannedFiles, newF]);
    setSelectedFileId(newF.id);
    setLastActionLog(`⚡ Dynamic Draft Generator: Compiled customized draft for "${authority}"! Loaded in Editor.`);
    setIsVerbatimEditing(true);
  };

  // Synchronize and write to simulated local storage outbox of WhatsApp
  const handleTransmitToWhatsApp = () => {
    if (!activeFile) {
      alert("Please select a file to transmit from the workspace list!");
      return;
    }
    const txt = activeFile.textContent || editingContent || '';
    if (!txt.trim()) {
      alert("No compiled text found in active document to transmit.");
      return;
    }

    try {
      const stored = localStorage.getItem('s7rd_wa_threads_db');
      let threadsList = [];
      if (stored) {
        threadsList = JSON.parse(stored);
      } else {
        alert("WhatsApp Workspace not initialized! Please visit WhatsApp Legal Gateway tab first.");
        return;
      }

      // Default transmit to Malik Jahangir thread ('c-1') or custom select
      const activeThr = threadsList.find((t: any) => t.id === 'c-1') || threadsList[0];
      if (activeThr) {
        const today = new Date();
        const timeStr = today.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const newMsg = {
          id: `wa-t-${Date.now()}`,
          sender: 'user',
          text: `📄 *S7R-D TRANSFERRED COMPOSITION DOCUMENT* 📄\n\n*Draft Name:* ${activeFile.name}\n\n${txt.substring(0, 800)}${txt.length > 800 ? '... [Content truncated for Whatsapp preview]' : ''}`,
          timestamp: timeStr,
          status: 'sent'
        };

        activeThr.messages.push(newMsg);
        localStorage.setItem('s7rd_wa_threads_db', JSON.stringify(threadsList));
        setLastActionLog(`⚡ WhatsWeb Outbox transmit successful! Sent "${activeFile.name}" to Malik Jahangir Khan.`);
        alert(`⚡ Document "${activeFile.name}" successfully transmitted to Malik Jahangir Khan via S7R-d WhatsApp Link!\n\nPlease switch to the WhatsApp Legal Gateway tab to view the live synchronizer.`);
      }
    } catch (e) {
      console.error(e);
      alert("WhatsApp transmission error. Ensure you have unlocked your chats under S7R-d.");
    }
  };

  // Advanced Corruped docx recovery simulation
  const handleAdvancedRepairCorrupted = (fileId: string) => {
    setRepairFileId(fileId);
    setRepairState('scanning');
    setRepairProgress(15);
    setLastActionLog("Initializing S7R-d Corrupted docx Heuristic recovery protocol...");

    setTimeout(() => {
      setRepairState('rebuilding');
      setRepairProgress(45);
      setLastActionLog("Byte stream analysis: detected standard OfficeOpen XML schema. Restructuring headers...");
      
      setTimeout(() => {
        setRepairState('aligning');
        setRepairProgress(80);
        setLastActionLog("Repacking ZIP index namespaces and purging unreadable carriage characters...");

        setTimeout(() => {
          setRepairState('completed');
          setRepairProgress(100);

          setScannedFiles(prev => prev.map(f => {
            if (f.id === fileId) {
              return {
                ...f,
                name: f.name.replace("CORRUPTED_", "RECOVERED_"),
                status: 'unorganized',
                textContent: `===================================================================
      GOVERNMENT OF KHYBER PAKHTUNKHWA PROVINCIAL STAMP PAPER
            VALUE: PKR 1,200.00 | SERIAL NO: KPK-REC-786012
===================================================================

[★ RECOVERED CASE BRIEF DIRECT ENTRY - S7R-D DRAFT HEALER]
REVENUE WRIT IN THE COURT OF REVENUE REGISTRAR DISTRICT PESHAWAR, KPK

In the Matter of: Malik Jahangir Khan & Co.

Versus

District Demarcation surveyor, Swat Marble Blocks.

PROPOSED BRIEF ALIGNMENT OF LAND BOUNDARIES:
- In reference to the surveyors block coordinates Alpha & Beta under mutation register 651-KPK, the buyer represents absolute legal title.
- Disputed perimeter u/s 117 is hereby corrected. The general stamp paperwork has been restored cleanly from damaged sector memories.

Drafter Note: File structure fixed successfully by S7R-d Deep Scannar. Aligned margins 1" margins. Codecs: UTF-8 Aligned.`
              };
            }
            return f;
          }));

          setLastActionLog("⚡ Recovery Success! Purged 12 XML parsing glitches. Healthy Word docx rebuilt.");
          alert("⚡ S7R-d Document Healer: Successfully scanned, decoded and FIXED corrupted docx file formatting!");
          
          // Select it after fixing
          setSelectedFileId(fileId);
          setIsVerbatimEditing(true);

          setTimeout(() => {
            setRepairState('idle');
            setRepairProgress(0);
          }, 3000);

        }, 1200);
      }, 1000);
    }, 800);
  };

  const handleRepairAnomalies = (fileId: string) => {

    setScannedFiles(prev => prev.map(f => {
      if (f.id === fileId) {
        return { ...f, status: 'fixing' };
      }
      return f;
    }));
    
    setLastActionLog(`Running S7R-d repair daemon against file structure...`);
    
    setTimeout(() => {
      setScannedFiles(prev => prev.map(f => {
        if (f.id === fileId) {
          const currentText = f.textContent || '';
          const cleanedText = currentText
            .replace(/[|~#\\_]/g, "")
            .replace(/escrows/g, "Escrows")
            .replace(/escalations/g, "Escalations")
            .trim();
          
          return { 
            ...f, 
            status: 'unorganized', 
            name: "FIXED_" + f.name,
            textContent: cleanedText
          };
        }
        return f;
      }));
      setLastActionLog(`Formatting anomalies fixed. Restructured character maps and aligned margins.`);
      alert("S7R-d repair daemon: Standard alignment successfully verified! All structural text bugs patched.");
    }, 1000);
  };

  const handleAddManualFile = () => {
    const name = window.prompt("Enter name for a file to scan from active drive (include extension, e.g. Waqalat_Peshawar.docx):", "WaqalatNama_Peshawar_KPK.docx");
    if (!name) return;
    
    const ext = name.split('.').pop()?.toLowerCase() as 'docx' | 'pdf' | 'png' | 'xlsx' || 'docx';
    const newF: FileToOrganize = {
      id: `scr-${Date.now()}`,
      name,
      originalPath: `${selectedStoragePath}\\${name}`,
      fileSizeKb: Math.floor(80 + Math.random() * 500),
      extension: ext,
      inferredDate: "2026-05-31",
      status: "unorganized",
      textContent: `=== STAMP DRAFT PREPARATION ===\nSTAMP COMMISSION ACT KPK 1899\n\nTitle: ${name.replace(/_/g, " ")}\nWitness Statement drafted at Shop A-6 Peshawar kpk.`
    };

    setScannedFiles([...scannedFiles, newF]);
    setSelectedFileId(newF.id);
    setLastActionLog(`Injected file "${name}" to scanned target list. Ready for preview and organization.`);
  };

  // Direct Template Injection inside current Workspace
  const handleSelectTemplate = (templateId: string) => {
    const tpl = DRAFTING_TEMPLATES.find(t => t.id === templateId);
    if (!tpl) return;

    // Create a new file in scanned files
    const prefixTitle = tpl.title.split(' ')[2] || 'Draft';
    const filename = `${prefixTitle}_Draft_2026.docx`;

    const newF: FileToOrganize = {
      id: `scr-${Date.now()}`,
      name: filename,
      originalPath: `${selectedStoragePath}\\${filename}`,
      fileSizeKb: Math.floor(120 + Math.random() * 100),
      extension: "docx",
      inferredDate: "2026-05-31",
      status: "unorganized",
      textContent: tpl.content
    };

    setScannedFiles([...scannedFiles, newF]);
    setSelectedFileId(newF.id);
    setLastActionLog(`Draft Master: Generated & loaded Pakistan Provincial stamp template: ${tpl.title}`);
  };

  const handleSaveTextEdits = () => {
    if (!selectedFileId) return;
    setScannedFiles(prev => prev.map(f => {
      if (f.id === selectedFileId) {
        return { ...f, textContent: editingContent };
      }
      return f;
    }));
    setIsVerbatimEditing(false);
    setLastActionLog("Saved verbatim text modifications back to raw PC buffer.");
    alert("Draft successfully compiled and saved in the active directory!");
  };

  const handlePrintDocument = () => {
    if (!activeFile) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert("Pop-up block detected. Please allow popups to open the print layout.");
      return;
    }
    
    const printHtml = `
      <html>
        <head>
          <title>Print Draft - S7R-d legal organizer</title>
          <style>
            body { font-family: 'Courier New', Courier, monospace; padding: 40px; color: #111; line-height: 1.6; }
            h1, h2, h3 { font-family: 'Georgia', serif; text-align: center; }
            pre { white-space: pre-wrap; font-size: 14px; }
            .watermark { text-align: center; color: #ccc; font-size: 10px; margin-top: 50px; font-weight: bold; }
          </style>
        </head>
        <body onload="window.print(); window.close();">
          <h2>${activeFile.name}</h2>
          <small>Source file path: ${activeFile.originalPath}</small>
          <hr />
          <pre>${activeFile.textContent || 'Empty File'}</pre>
          <div class="watermark">PRINTED VIA S7R-d {DOC-ORGANIZER} WORKSTATION • PESHAWAR KPK - ADV. MIAN AKHTAR GUL</div>
        </body>
      </html>
    `;
    printWindow.document.write(printHtml);
    printWindow.document.close();
  };

  const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    
    if (crookiHighlight) {
      setCrookiLabels([...crookiLabels, { x, y, text: crookiLabelInput }]);
      setLastActionLog(`Placed Cadastral Landmark marker at coordinates X:${x} Y:${y}`);
    }
  };

  const clearLabels = () => {
    setCrookiLabels([]);
    setLastActionLog("Cleared custom cadastral landmark tags.");
  };

  return (
    <div id="active-folder-organizer-view" className="space-y-6 text-left">
      
      {/* 1. Drive Selection System & Quick Operations Bar */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5 items-center">
        
        {/* Active storage selector */}
        <div className="xl:col-span-5 space-y-1.5">
          <label className="block text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold">
            Select Active PC Drive / USB
          </label>
          <div className="flex bg-zinc-950 p-1 border border-zinc-850 rounded-xl">
            <button
              id="usb-source-btn"
              onClick={() => handleStoragePathChange('E:\\USB Flash Disk')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-[10px] font-mono tracking-tight rounded-lg transition ${
                selectedStoragePath.startsWith('E:') 
                  ? 'bg-[#01411C] text-stone-100 font-semibold shadow' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5" />
              <span>USB Flash Disk (E:)</span>
            </button>
            <button
              id="pc-docs-source-btn"
              onClick={() => handleStoragePathChange('C:\\Users\\Admin\\Documents')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-[10px] font-mono tracking-tight rounded-lg transition ${
                selectedStoragePath.startsWith('C:') 
                  ? 'bg-amber-600/90 text-zinc-950 font-bold shadow' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Documents (C:)</span>
            </button>
            <button
              id="pc-d-source-btn"
              onClick={() => handleStoragePathChange('D:\\Peshawar_Court_Unorganized')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-[10px] font-mono tracking-tight rounded-lg transition ${
                selectedStoragePath.startsWith('D:') 
                  ? 'bg-amber-500 text-zinc-950 font-bold shadow' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Folder className="w-3.5 h-3.5" />
              <span>Unfiled Folder (D:)</span>
            </button>
          </div>
        </div>

        {/* Path string */}
        <div className="xl:col-span-4 space-y-1">
          <span className="text-[10px] text-zinc-500 font-mono block">Current Sector Address:</span>
          <div className="bg-zinc-950 text-emerald-400 font-mono text-xs px-3 py-2 rounded-xl border border-zinc-850 truncate select-all">
            {selectedStoragePath}
          </div>
        </div>

        {/* Append files/Bulk Trigger buttons */}
        <div className="xl:col-span-3 flex justify-end gap-2 shrink-0">
          <button
            onClick={handleAddManualFile}
            className="px-3 py-2.5 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 transition font-mono text-[10px] rounded-xl text-zinc-350"
          >
            + Inject Raw File
          </button>
          
          <button
            id="batch-organize-trigger-btn"
            disabled={isOrganizingAll || scannedFiles.every(f => f.status === 'organized')}
            onClick={handleOrganizeAllMessy}
            className={`px-3 py-2.5 font-sans font-semibold text-xs tracking-wide uppercase rounded-xl transition ${
              isOrganizingAll || scannedFiles.every(f => f.status === 'organized')
                ? 'bg-zinc-850 text-zinc-505 cursor-not-allowed'
                : 'bg-zinc-100 hover:bg-zinc-50 text-zinc-950 active:scale-95 shadow-md flex items-center gap-1.5'
            }`}
          >
            <Play className="w-3.5 h-3.5 text-zinc-950" />
            <span>Chronological Send</span>
          </button>
        </div>

      </div>

      {/* S7R Console indicator */}
      <div className="bg-zinc-950 font-mono text-[10px] p-2.5 px-4 border border-zinc-900 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-zinc-400">S7R-d Workstation Console:</span> 
          <span className="text-zinc-200 truncate max-w-[400px] md:max-w-xl">{lastActionLog}</span>
        </div>
        <button 
          onClick={() => {
            setIsScanning(true);
            setTimeout(() => { 
              setIsScanning(false); 
              setLastActionLog("Full sweep completed. No file collisions detected."); 
            }, 500);
          }} 
          className="text-amber-500 hover:text-white font-bold"
        >
          [Full Sector Sweep]
        </button>
      </div>

      {/* 2. ADVANCED COURT DRAFTING MASTER, HEURISTIC REPAIR & CLOUD TRANSCEIVER CONTROL WORKSTATION */}
      <div className="bg-zinc-955 border border-[#01411C]/40 rounded-2xl p-5 flex flex-col space-y-4 shadow-xl relative overflow-hidden backdrop-blur-md">
        
        {/* Subtle decorative background flag accent */}
        <div className="absolute right-0 top-0 w-24 h-full bg-[#01411C]/3 pointer-events-none -skew-x-12" />

        {/* Tab Selectors */}
        <div className="flex items-center justify-between border-b border-zinc-900 pb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-400" />
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold block">★ Saghir Ahmad Premium Suite</span>
              <h4 className="text-sm font-extrabold text-zinc-100 font-sans tracking-tight">Legal Composition & Wireless Cloud Transceiver</h4>
            </div>
          </div>
          
          <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-850 gap-1">
            <button
              onClick={() => setActiveTabPanel('template_wizard')}
              className={`p-2 px-3 text-xs font-mono rounded-lg transition-all flex items-center gap-1.5 ${
                activeTabPanel === 'template_wizard'
                  ? 'bg-[#01411C] text-stone-100 font-bold shadow-md'
                  : 'text-zinc-550 hover:text-zinc-300'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Court Template Wizard</span>
            </button>
            
            <button
              onClick={() => setActiveTabPanel('corrupt_repair')}
              className={`p-2 px-3 text-xs font-mono rounded-lg transition-all flex items-center gap-1.5 ${
                activeTabPanel === 'corrupt_repair'
                  ? 'bg-amber-600 text-zinc-950 font-bold shadow-md'
                  : 'text-zinc-550 hover:text-zinc-300'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Heuristic Docx Healer</span>
            </button>
            
            <button
              onClick={() => setActiveTabPanel('drive_cloud')}
              className={`p-2 px-3 text-xs font-mono rounded-lg transition-all flex items-center gap-1.5 ${
                activeTabPanel === 'drive_cloud'
                  ? 'bg-indigo-900 text-stone-100 font-bold shadow-md'
                  : 'text-zinc-550 hover:text-zinc-300'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5" />
              <span>Drives & Wireless Link</span>
            </button>
          </div>
        </div>

        {/* Tab 1: COURT TEMPLATE WIZARD (Form builder) */}
        {activeTabPanel === 'template_wizard' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-left">
            <div className="md:col-span-3 flex flex-col space-y-2">
              <label className="text-[10px] font-mono text-zinc-500 uppercase">Target Court Jurisdiction</label>
              <select
                value={generatorCategory}
                onChange={(e) => {
                  setGeneratorCategory(e.target.value);
                  // Auto fill presets for user convenience
                  if (e.target.value === 'civil_court') {
                    setFormPlaintiff('Malik Jahangir Khan (Client Res)');
                    setFormRespondent('Central Land Revenue Officer, Peshawar');
                    setFormSection('Section 117 - Land Revenue Act 1967');
                    setFormAuthority('Senior Civil Judge Court, Peshawar');
                    setFormDetail('Disinterested survey demarcation needed for ancestral marble boundary coordinate plots.');
                    setFormExtraValue('PKR 1,200 Stamp paper');
                  } else if (e.target.value === 'magistrate') {
                    setFormPlaintiff('Sartaj Khan (Substantive Custody)');
                    setFormRespondent('Town Police PS, Peshawar');
                    setFormSection('Section 489-F PPC (Check Dishonor) / 420 Fraud');
                    setFormAuthority('Court of Judicial Magistrate I, Peshawar');
                    setFormDetail('Bail petition following false check bounce implication. Accused is ready to furnish certified security bonds.');
                    setFormExtraValue('FIR No. 451/2026');
                  } else if (e.target.value === 'atc') {
                    setFormPlaintiff('Muhammad Khalid Shinwari');
                    setFormRespondent('State anti-sabotage cell');
                    setFormSection('Section 7 ATA (Anti-Terrorism Act) 1997');
                    setFormAuthority('Special Anti-Terrorism Court, Peshawar');
                    setFormDetail('Constitutional defense argument against summary malicious prosecution in transport log cases.');
                    setFormExtraValue('ATC Case No: 99B/26');
                  } else if (e.target.value === 'service_tribunal') {
                    setFormPlaintiff('Tariq Mahmood (Senior Registrar KPK Department of Health)');
                    setFormRespondent('Secretary Health, Gov of KPK');
                    setFormSection('Section 4 of KPK Service Tribunals Act 1974');
                    setFormAuthority('KPK Services Tribunal, Peshawar');
                    setFormDetail('Appeal for restoration of promotion seniority status and grade revision with retrospective arrears.');
                    setFormExtraValue('KPK-SERV-7761');
                  } else if (e.target.value === 'supreme_court') {
                    setFormPlaintiff('Mst. Fatima Bibi (Widow of Jahanzeb Khan)');
                    setFormRespondent('SNGPL Divisional Authority Office');
                    setFormSection('Article 185(3) of Constitution of Pakistan');
                    setFormAuthority('Supreme Court of Pakistan, Rawalpindi Bench');
                    setFormDetail('Leave to Appeal seeking review of Swat land rights decree issued under Swat State legacy protocols.');
                    setFormExtraValue('CPLA No. 120-K/2026');
                  } else if (e.target.value === 'police_station') {
                    setFormPlaintiff('Sher Afghan Yousafzai');
                    setFormRespondent('Unknown Trespassers & Land Grabbers');
                    setFormSection('Section 506 (Punishment for Criminal Intimidation) PPC');
                    setFormAuthority('CCPO / SSP Police Headquarters Peshawar');
                    setFormDetail('Direct petition seeking protective intervention from SSP regarding nocturnal private compound breach.');
                    setFormExtraValue('Police Line Docket');
                  } else if (e.target.value === 'revenue_dc') {
                    setFormPlaintiff('Zarak Khan Tarin');
                    setFormRespondent('Halqa Patwari Tehsil Kabal Swat');
                    setFormSection('Mutation Records Inteqal No. 651');
                    setFormAuthority('Deputy Commissioner Office, Peshawar');
                    setFormDetail('Request for official revenue registration and land verification based on ancient Swat surveyor charts.');
                    setFormExtraValue('Swat Section');
                  } else if (e.target.value === 'shopkeeper_bill') {
                    setFormPlaintiff('White Statuary Swat Marble');
                    setFormRespondent('Green Onyx Grade-A (Import Grade)');
                    setFormSection('Total Invoice 160 Tonnes Block');
                    setFormAuthority('Celestial Granite Shop, Khyber');
                    setFormDetail('Shopkeeper billing calculations statement sheet for KPK marble blocks.');
                    setFormExtraValue('PKR 3,160,000 Total');
                  }
                }}
                className="bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 p-2.5 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="civil_court">🏛️ Civil / Family Court</option>
                <option value="magistrate">⚖️ Judicial Magistrate (Criminal)</option>
                <option value="atc">🚨 Anti-Terrorism Court (ATC)</option>
                <option value="service_tribunal">📊 KPK Services Tribunal</option>
                <option value="supreme_court">⭐ Supreme Court of Pakistan</option>
                <option value="police_station">👮 CCPO / IGP / police station FIR</option>
                <option value="revenue_dc">🗺️ DC / Land Revenue Commissioner</option>
                <option value="shopkeeper_bill">🛒 Shopkeeper Billing / Invoice</option>
              </select>
              
              <div className="bg-zinc-900/60 p-2.5 border border-zinc-850 rounded-lg">
                <span className="text-[10px] font-mono text-zinc-400 block font-bold mb-1">Standard preset templates</span>
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      handleSelectTemplate(e.target.value);
                      e.target.value = ''; // reset Select
                    }
                  }}
                  className="w-full bg-zinc-950 text-[10px] text-zinc-400 p-1.5 rounded focus:outline-none border border-zinc-805"
                >
                  <option value="">-- Apply Quick Stamp Paper --</option>
                  {DRAFTING_TEMPLATES.map(tpl => (
                    <option key={tpl.id} value={tpl.id}>{tpl.title}</option>
                  ))}
                </select>
                <p className="text-[9px] text-zinc-500 mt-1 leading-tight font-sans">Apply precompiled KPK provincial stamp seals directly without details.</p>
              </div>
            </div>

            <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-zinc-900/20 p-3.5 rounded-xl border border-zinc-900">
              <div className="flex flex-col space-y-1">
                <label className="text-[9px] font-mono text-zinc-550 uppercase">Plaintiff / Client Name</label>
                <input
                  type="text"
                  value={formPlaintiff}
                  onChange={(e) => setFormPlaintiff(e.target.value)}
                  className="bg-zinc-950 border border-zinc-850 text-xs text-zinc-250 p-2 rounded focus:outline-none placeholder-zinc-800"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[9px] font-mono text-zinc-550 uppercase">Opponent / Defendant or Department</label>
                <input
                  type="text"
                  value={formRespondent}
                  onChange={(e) => setFormRespondent(e.target.value)}
                  className="bg-zinc-950 border border-zinc-850 text-xs text-zinc-250 p-2 rounded focus:outline-none placeholder-zinc-800"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[9px] font-mono text-zinc-550 uppercase">Relevant PPC Offense / Statutory Clause</label>
                <input
                  type="text"
                  value={formSection}
                  onChange={(e) => setFormSection(e.target.value)}
                  className="bg-zinc-950 border border-zinc-850 text-xs text-zinc-250 p-2 rounded focus:outline-none placeholder-zinc-800"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[9px] font-mono text-zinc-550 uppercase">Court Level / Governing Authority</label>
                <input
                  type="text"
                  value={formAuthority}
                  onChange={(e) => setFormAuthority(e.target.value)}
                  className="bg-zinc-950 border border-zinc-850 text-xs text-zinc-250 p-2 rounded focus:outline-none placeholder-zinc-800"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col space-y-1">
                <label className="text-[9px] font-mono text-zinc-550 uppercase">Pleading detail / statement of facts</label>
                <textarea
                  rows={2}
                  value={formDetail}
                  onChange={(e) => setFormDetail(e.target.value)}
                  className="bg-zinc-950 border border-zinc-850 text-xs text-zinc-250 p-2 rounded focus:outline-none font-serif placeholder-zinc-800 resize-none"
                />
              </div>

              <div className="sm:col-span-2 flex items-center justify-between pt-1 gap-2 border-t border-zinc-900 mt-1">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-zinc-500 font-mono">Duty / Stamp Preset Header:</span>
                  <input
                    type="text"
                    value={formExtraValue}
                    onChange={(e) => setFormExtraValue(e.target.value)}
                    className="bg-zinc-950 border border-zinc-850 text-[10px] text-zinc-400 p-1 rounded focus:outline-none w-44 font-mono"
                  />
                </div>
                
                <button
                  onClick={handleCompileAdvancedCustomTemplate}
                  className="px-4 py-2 bg-[#01411C] hover:bg-emerald-800 text-stone-100 font-sans font-bold text-xs uppercase cursor-pointer rounded-lg flex items-center gap-1 shadow-lg shadow-emerald-950/40 relative group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                  <span>⚡ Compile Custom Master Draft</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: HEURISTIC CORRUPT DOCX HEALER */}
        {activeTabPanel === 'corrupt_repair' && (
          <div className="bg-zinc-900/20 p-4 rounded-xl border border-zinc-900 text-left flex flex-col space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-zinc-150 block font-sans">Heuristic Scan & XML Structure Recrystallizer</span>
                <p className="text-[10px] text-zinc-400">Picks corrupt/unreadable docx files from drive cache, cleans sector faults, and recovers standard formatting.</p>
              </div>
              <span className="text-[9px] font-mono text-amber-500 bg-amber-950/20 px-2 py-0.5 rounded border border-amber-900/30">
                PPC Codecs Ready
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-zinc-500 uppercase block">Select Damaged File docket</label>
                <div className="flex gap-2">
                  <select
                    value={repairFileId}
                    onChange={(e) => setRepairFileId(e.target.value)}
                    className="flex-1 bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 p-2.5 rounded-lg focus:outline-none"
                  >
                    {scannedFiles.map(f => (
                      <option key={f.id} value={f.id}>
                        {f.name} {f.id === 'scr-8' ? '(⚠️ Corrupted File)' : '(Healthy)'}
                      </option>
                    ))}
                  </select>
                  
                  <button
                    disabled={repairState !== 'idle'}
                    onClick={() => handleAdvancedRepairCorrupted(repairFileId)}
                    className="p-2.5 px-4 bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-sans font-extrabold text-xs uppercase rounded-lg transition-colors cursor-pointer"
                  >
                    {repairState === 'idle' ? '⚡ Heal corrupt Document' : 'Scanning...'}
                  </button>
                </div>
                
                <p className="text-[9px] text-zinc-500 font-serif italic">
                  * Note: Repair uses custom S7R-d script that analyzes zip headers and maps text records cleanly back to Word 12pt format.
                </p>
              </div>

              {/* Progress and Visual feedback area */}
              <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-850 flex flex-col justify-center min-h-[100px] relative overflow-hidden">
                {repairState === 'idle' ? (
                  <div className="flex flex-col items-center justify-center text-center opacity-60">
                    <CheckCircle2 className="w-6 h-6 text-zinc-650 mb-1" />
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Interactive Repair Daemon: Idle waiting</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-amber-500 font-bold animate-pulse">
                        {repairState === 'scanning' && '🔍 Phase I: Scanning Sector Buffers'}
                        {repairState === 'rebuilding' && '🛠️ Phase II: Rebuilding XML namespaces'}
                        {repairState === 'aligning' && '📐 Phase III: Aligning Text Margins'}
                        {repairState === 'completed' && '✅ Heuristic Scan Fix complete!'}
                      </span>
                      <span className="text-zinc-400 font-semibold">{repairProgress}%</span>
                    </div>
                    
                    <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-amber-600 to-emerald-500 h-full transition-all duration-300"
                        style={{ width: `${repairProgress}%` }}
                      />
                    </div>
                    
                    <span className="text-[9px] text-zinc-550 block font-mono truncate">
                      Processing: {scannedFiles.find(f => f.id === repairFileId)?.originalPath}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: CLOUD DRIVES & WIRELESS SYNC LINK */}
        {activeTabPanel === 'drive_cloud' && (
          <div className="bg-zinc-900/20 p-4 rounded-xl border border-zinc-900 text-left flex flex-col space-y-3">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <div>
                <span className="text-xs font-bold text-zinc-200 block font-sans">Multi-Drive Cloud Storage Integration & Wireless Sync</span>
                <p className="text-[10px] text-zinc-400">Map and sync legal drafts directly to Google Drive, Microsoft OneDrive, and local wireless client terminals.</p>
              </div>
              <span className="text-[9px] font-mono text-indigo-400 bg-indigo-950/20 px-2.5 py-0.5 rounded border border-indigo-900/30">
                P2P WiFi Active
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              {/* Google Drive Card */}
              <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-855 flex flex-col space-y-2 items-start justify-between min-h-[105px]">
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-bold text-zinc-300 font-sans">Google Drive</span>
                  <span className={`h-2 w-2 rounded-full ${gDriveLinked ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                </div>
                <p className="text-[9px] text-zinc-500 leading-tight">Syncs cases automatically with Google Workspace & Sheets templates.</p>
                <div className="flex items-center justify-between w-full pt-1.5 border-t border-zinc-900">
                  <span className="text-[9px] font-mono text-zinc-400">{gDriveLinked ? 'STATUS: Handshaking' : 'Not Synchronized'}</span>
                  <button
                    onClick={() => {
                      setGDriveLinked(!gDriveLinked);
                      setLastActionLog(gDriveLinked ? "Severed Google drive sync portal." : "Google Drive Workspace linking initiated. Secure token approved.");
                    }}
                    className={`px-2 py-1 text-[9px] font-mono uppercase rounded transition ${
                      gDriveLinked ? 'bg-zinc-800 text-red-400 border border-zinc-700' : 'bg-indigo-900 hover:bg-slate-800 text-stone-100'
                    }`}
                  >
                    {gDriveLinked ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              </div>

              {/* OneDrive Card */}
              <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-855 flex flex-col space-y-2 items-start justify-between min-h-[105px]">
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-bold text-zinc-300 font-sans">Microsoft OneDrive</span>
                  <span className={`h-2 w-2 rounded-full ${oneDriveLinked ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                </div>
                <p className="text-[9px] text-zinc-500 leading-tight">Sync Office MS Word `.docx` direct live layout configurations.</p>
                <div className="flex items-center justify-between w-full pt-1.5 border-t border-zinc-900">
                  <span className="text-[9px] font-mono text-zinc-400">{oneDriveLinked ? 'STATUS: Active Feed' : 'Not Synchronized'}</span>
                  <button
                    onClick={() => {
                      setOneDriveLinked(!oneDriveLinked);
                      setLastActionLog(oneDriveLinked ? "OneDrive offline." : "OneDrive cloud sync online. Mapping Swat & Peshawar folders.");
                    }}
                    className={`px-2 py-1 text-[9px] font-mono uppercase rounded transition ${
                      oneDriveLinked ? 'bg-zinc-800 text-red-400 border border-zinc-700' : 'bg-indigo-900 hover:bg-slate-800 text-stone-100'
                    }`}
                  >
                    {oneDriveLinked ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              </div>

              {/* Local Wireless P2P Card */}
              <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-855 flex flex-col space-y-2 items-start justify-between min-h-[105px]">
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-bold text-zinc-300 font-sans">Wireless P2P Sync</span>
                  <span className={`h-2 w-2 rounded-full ${wirelessConnected ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-700'}`} />
                </div>
                
                <div className="w-full">
                  <span className="text-[8px] font-mono text-zinc-650 block uppercase leading-none mb-1">Local Network AP:</span>
                  <span className="text-[9.5px] font-mono text-zinc-400 block truncate">{localSSID}</span>
                </div>
                
                <div className="flex items-center justify-between w-full pt-1 border-t border-zinc-900">
                  <button
                    onClick={() => {
                      setIsWirelessScanning(true);
                      setLastActionLog("Scanning for local drafting terminals on WiFi SSID...");
                      setTimeout(() => {
                        setIsWirelessScanning(false);
                        const ssids = ['Shop_A6_Drafting_Terminal', 'PHC_Advocates_Bar_5G', 'Lawyers_Chamber_High_Speed'];
                        const randomS = ssids[Math.floor(Math.random() * ssids.length)];
                        setLocalSSID(randomS);
                        setLastActionLog(`Successfully registered and paired wirelessly with ${randomS}!`);
                      }, 1000);
                    }}
                    className="text-[9px] font-mono text-amber-500 hover:text-white uppercase flex items-center gap-1"
                  >
                    {isWirelessScanning ? 'Scanning...' : '🔄 Scan SSID'}
                  </button>
                  
                  <span className="text-[9px] font-mono text-zinc-500">
                    Port: 3000
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* 3. THREE-PANEL CORE: FILESYSTEM TREE + SCANNED WORKBENCH + PREVIEW PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch h-full">
        
        {/* PANEL A: Collapsible Directory Folders System Tree (3 columns) */}
        <div className="lg:col-span-3 bg-zinc-950 border border-zinc-900 rounded-2xl p-4 flex flex-col space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-zinc-900">
            <FolderTree className="w-4 h-4 text-amber-500" />
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-bold">File System Drives</h4>
          </div>

          <div className="flex-1 overflow-y-auto font-mono text-xs text-zinc-400 space-y-2 select-none">
            
            {/* C Drive */}
            <div className="space-y-1">
              <div onClick={() => toggleFolderNode('C:')} className="flex items-center gap-1.5 py-1 hover:text-white cursor-pointer rounded px-1 hover:bg-zinc-900">
                {folderTreeExpanded['C:'] ? <FolderOpen className="w-3.5 h-3.5 text-amber-500" /> : <Folder className="w-3.5 h-3.5 text-zinc-600" />}
                <span className="font-bold text-zinc-300">Local System (C:)</span>
              </div>
              {folderTreeExpanded['C:'] && (
                <div className="pl-4 space-y-1 border-l border-zinc-900 ml-1.5">
                  <div className="flex items-center gap-1 py-1 hover:text-white cursor-pointer">
                    <Folder className="w-3 h-3 text-zinc-650" />
                    <span>Documents</span>
                  </div>
                  <div className="flex items-center gap-1 py-1 hover:text-white cursor-pointer">
                    <Folder className="w-3 h-3 text-zinc-650" />
                    <span>Downloads</span>
                  </div>
                  <div className="flex items-center gap-1 py-1 hover:text-white cursor-pointer">
                    <Folder className="w-3 h-3 text-zinc-650" />
                    <span>Khyber Law Cases</span>
                  </div>
                </div>
              )}
            </div>

            {/* D Drive Chronological Folders */}
            <div className="space-y-1">
              <div onClick={() => toggleFolderNode('D:')} className="flex items-center gap-1.5 py-1 hover:text-white cursor-pointer rounded px-1 hover:bg-zinc-900">
                {folderTreeExpanded['D:'] ? <FolderOpen className="w-3.5 h-3.5 text-amber-500" /> : <Folder className="w-3.5 h-3.5 text-zinc-600" />}
                <span className="font-bold text-zinc-300">Legal Sorter (D:)</span>
              </div>
              {folderTreeExpanded['D:'] && (
                <div className="pl-4 space-y-1 border-l border-zinc-950 ml-1.5">
                  
                  {/* D:\Word Files */}
                  <div className="space-y-1">
                    <div onClick={() => toggleFolderNode('D:\\Word Files')} className="flex items-center gap-1 py-0.5 hover:text-white cursor-pointer text-zinc-350">
                      <FolderTree className="w-3 h-3 text-emerald-500" />
                      <span>Word Files</span>
                    </div>
                    {folderTreeExpanded['D:\\Word Files'] && (
                      <div className="pl-3 border-l border-zinc-900/40 ml-1">
                        <div onClick={() => toggleFolderNode('D:\\Word Files\\Year 2026')} className="flex items-center gap-1 py-0.5 hover:text-white cursor-pointer hover:bg-zinc-900/30">
                          <Folder className="w-3 h-3 text-amber-500" />
                          <span>Year 2026</span>
                        </div>
                        {folderTreeExpanded['D:\\Word Files\\Year 2026'] && (
                          <div className="pl-3 text-[10px] text-zinc-500 border-l border-zinc-900">
                            <div>May 2026</div>
                            <div className="pl-2 font-mono text-[9px] text-[#01411C] font-semibold">↳ Shop A-6 Peshawar files</div>
                          </div>
                        )}

                        <div onClick={() => toggleFolderNode('D:\\Word Files\\Year 2025')} className="flex items-center gap-1 py-0.5 hover:text-white cursor-pointer hover:bg-zinc-900/30">
                          <Folder className="w-3 h-3 text-amber-500" />
                          <span>Year 2025</span>
                        </div>
                        {folderTreeExpanded['D:\\Word Files\\Year 2025'] && (
                          <div className="pl-3 text-[10px] text-zinc-504 border-l border-zinc-900">
                            <div>May 2025</div>
                            <div className="pl-2 text-[9px] text-emerald-500">↳ 18 May 2025 dockets</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* D:\PDF Files */}
                  <div className="space-y-1">
                    <div onClick={() => toggleFolderNode('D:\\PDF Files')} className="flex items-center gap-1 py-0.5 hover:text-white cursor-pointer text-zinc-350">
                      <FolderTree className="w-3 h-3 text-red-500" />
                      <span>PDF Files</span>
                    </div>
                  </div>

                  {/* D:\Crooki Layout Maps */}
                  <div className="flex items-center gap-1 py-0.5 hover:text-white cursor-pointer text-zinc-350">
                    <Folder className="w-3 h-3 text-indigo-500" />
                    <span>Krooki Layout Maps</span>
                  </div>

                </div>
              )}
            </div>

            {/* E Drive (USB) */}
            <div className="space-y-1">
              <div onClick={() => toggleFolderNode('E:')} className="flex items-center gap-1.5 py-1 hover:text-white cursor-pointer rounded px-1 hover:bg-zinc-900">
                {folderTreeExpanded['E:'] ? <FolderOpen className="w-3.5 h-3.5 text-emerald-400" /> : <Folder className="w-3.5 h-3.5 text-zinc-650" />}
                <span className="font-bold text-zinc-300">USB Flash Drive (E:)</span>
              </div>
              {folderTreeExpanded['E:'] && (
                <div className="pl-4 text-[10px] text-zinc-500 border-l border-zinc-900 ml-1.5">
                  <div className="truncate text-zinc-400 font-sans italic py-0.5">• 5 Unorganized court files</div>
                  <div className="truncate text-zinc-400 font-sans italic py-0.5">• PropertyLayoutMapKrooki.png</div>
                </div>
              )}
            </div>

          </div>

          <div className="pt-3 border-t border-zinc-900 text-center">
            <span className="text-[9px] text-zinc-600 font-mono block">Secured using S7R-d Sandbox v1.4</span>
          </div>
        </div>

        {/* PANEL B: Files Sorter Workbench (5 columns) */}
        <div className="lg:col-span-5 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-zinc-900 bg-zinc-900/10 flex justify-between items-center flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 text-amber-500" />
              <h4 className="text-xs font-bold uppercase text-zinc-300 tracking-wider font-mono">Dockets in {selectedStoragePath.split('\\')[0]} Drive</h4>
            </div>
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search active drive..."
              className="bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-200 px-2.5 py-1 rounded focus:outline-none placeholder-zinc-700 w-40"
            />
          </div>

          {isScanning ? (
            <div className="flex-1 p-12 text-center flex flex-col justify-center items-center space-y-3">
              <RefreshCw className="w-7 h-7 text-amber-500 animate-spin" />
              <p className="text-[11px] font-mono text-zinc-500">Polling Sector Block allocation structures...</p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto max-h-[500px]">
              <div className="divide-y divide-zinc-900">
                {scannedFiles
                  .filter(f => f.name.toLowerCase().includes(searchFilter.toLowerCase()))
                  .map((file) => {
                    const isSelected = file.id === selectedFileId;
                    const dateParts = file.inferredDate.split('-');
                    const year = dateParts[0];
                    const monthNum = dateParts[1];
                    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
                    const monthName = months[parseInt(monthNum) - 1] || 'May';

                    return (
                      <div 
                        key={file.id} 
                        onClick={() => setSelectedFileId(file.id)}
                        className={`p-3 text-left transition cursor-pointer flex items-center justify-between border-l-2 ${
                          isSelected 
                            ? 'bg-zinc-900/80 border-amber-500' 
                            : 'hover:bg-zinc-900/30 border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 pr-2">
                          <span className={`p-1.5 rounded shrink-0 ${
                            file.extension === 'docx' 
                              ? 'bg-blue-950/40 text-blue-400 border border-blue-900/40' 
                              : file.extension === 'pdf' 
                              ? 'bg-red-950/40 text-red-500 border border-red-900/40' 
                              : file.extension === 'xlsx'
                              ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/40'
                              : 'bg-indigo-950/40 text-indigo-400 border border-indigo-900/40'
                          }`}>
                            {file.extension === 'png' ? <ImageIcon className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
                          </span>
                          
                          <div className="truncate">
                            <span className="font-semibold text-zinc-200 text-xs block truncate leading-tight">{file.name}</span>
                            <span className="text-[9px] text-zinc-500 font-mono block truncate mt-0.5">{file.originalPath}</span>
                          </div>
                        </div>

                        <div className="shrink-0 flex items-center gap-2">
                          <span className="text-[9px] font-mono text-indigo-400 bg-indigo-950/20 px-1 py-0.5 rounded">
                            {file.inferredDate}
                          </span>

                          {file.status === 'organized' ? (
                            <span className="text-emerald-400 text-[10px] font-mono flex items-center gap-0.5 bg-emerald-950/30 px-1.5 py-0.5 rounded border border-emerald-900/40">
                              <Check className="w-3 h-3" />
                              Filed
                            </span>
                          ) : (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRepairAnomalies(file.id);
                                }}
                                className="p-1 text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded hover:border-zinc-700 transition"
                                title="Align / Repair encoding faults"
                              >
                                <Wrench className="w-3 h-3" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOrganizeSingleFile(file.id);
                                }}
                                className="px-2 py-1 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-[9px] rounded uppercase font-sans tracking-wide"
                              >
                                File
                              </button>
                            </div>
                          )}
                        </div>

                      </div>
                    );
                  })
                }
              </div>
            </div>
          )}
        </div>

        {/* PANEL C: Live Interactive Preview Pane & Visual Layout / Map Krooki Crop Tool (4 columns) */}
        <div className="lg:col-span-4 bg-zinc-950 border border-[#01411C]/35 rounded-2xl p-4 flex flex-col overflow-hidden relative shadow-2xl">
          
          <div className="flex items-center justify-between pb-3 border-b border-zinc-900 mb-3">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-300 font-bold">Document Inspector</h4>
            </div>
            
            {activeFile && activeFile.extension !== 'png' && (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrintDocument}
                  className="p-1 px-2.5 bg-zinc-900 hover:bg-zinc-855 text-zinc-350 text-[10px] uppercase font-mono border border-zinc-800 rounded flex items-center gap-1 transition-all"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>
                
                {isVerbatimEditing ? (
                  <button
                    onClick={handleSaveTextEdits}
                    className="p-1 px-2.5 bg-[#01411C] hover:bg-emerald-800 text-white text-[10px] uppercase font-mono rounded flex items-center gap-1 transition-all"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditingContent(activeFile.textContent || '');
                      setIsVerbatimEditing(true);
                    }}
                    className="p-1 px-2.5 bg-zinc-900 hover:bg-zinc-800 text-amber-500 text-[10px] uppercase font-mono border border-zinc-800 rounded flex items-center gap-1 transition-all"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    Edit
                  </button>
                )}
              </div>
            )}
          </div>

          {activeFile ? (
            <div className="flex-1 flex flex-col min-h-[300px]">
              
              {/* If PNG Layout Map Krooki - Render custom Land crooki crop boundaries marker blueprint */}
              {activeFile.extension === 'png' ? (
                <div className="flex-1 flex flex-col space-y-4 text-left select-none">
                  
                  {/* Crooki header instructions */}
                  <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-lg space-y-1">
                    <span className="text-[9px] font-mono text-amber-500 uppercase tracking-widest font-bold block">★ Krooki Interactive Map Layout Workstation</span>
                    <p className="text-[10px] text-zinc-400">
                      Click anywhere on the plot layout below to paint legal boundaries, assign registry names, or measure survey coordinates.
                    </p>
                  </div>

                  {/* interactive SVG Krooki layout */}
                  <div className="border border-zinc-800 rounded-xl overflow-hidden bg-slate-950 relative flex flex-col">
                    
                    {/* Toolbar inside canvas */}
                    <div className="absolute top-2 left-2 z-10 flex gap-1.5 bg-slate-900/90 border border-slate-800 p-1 rounded-md">
                      <button 
                        onClick={() => setCrookiHighlight(crookiHighlight ? null : 'alpha')}
                        className={`p-1 px-2 rounded font-mono text-[9px] flex items-center gap-1 ${
                          crookiHighlight ? 'bg-amber-600 text-stone-100' : 'text-zinc-450 hover:text-stone-100'
                        }`}
                        title="Highlight block coordinates"
                      >
                        <Paintbrush className="w-3 h-3" />
                        <span>Land Brush</span>
                      </button>
                      
                      <button 
                        onClick={() => setCrookiZoom(crookiZoom === 1 ? 1.25 : crookiZoom === 1.25 ? 1.5 : 1)}
                        className="p-1 px-2 rounded font-mono text-[9px] flex items-center gap-1 text-zinc-400 hover:text-white"
                      >
                        <ZoomIn className="w-3 h-3" />
                        <span>Zoom {crookiZoom}x</span>
                      </button>
                      
                      <button 
                        onClick={clearLabels}
                        className="p-1 px-2 rounded font-mono text-[9px] flex items-center gap-1 text-red-400 hover:text-white"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset Tags</span>
                      </button>
                    </div>

                    {/* SVG graphic canvas */}
                    <div className="overflow-auto min-h-[220px] flex items-center justify-center relative p-5 bg-gradient-to-tr from-slate-950 to-slate-900 border-b border-zinc-900">
                      <svg
                        onClick={handleCanvasClick}
                        className={`transition-transform duration-300 transform origin-center drop-shadow-2xl ${
                          crookiHighlight ? 'cursor-crosshair' : 'cursor-default'
                        }`}
                        style={{ transform: `scale(${crookiZoom})` }}
                        width="380"
                        height="200"
                        viewBox="0 0 380 200"
                      >
                        <defs>
                          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.06" />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />

                        {/* Survey Plot boundary boundaries */}
                        <polygon 
                          points="30,40 160,30 220,110 80,130" 
                          fill={crookiHighlight ? "rgba(245, 158, 11, 0.25)" : "rgba(1, 65, 28, 0.2)"} 
                          stroke={crookiHighlight ? "#f59e0b" : "#10b981"} 
                          strokeWidth="2.5" 
                          strokeDasharray={crookiHighlight ? "0" : "4,4"}
                          className="transition-all"
                        />

                        {/* Adjacent Plot Boundary */}
                        <polygon 
                          points="160,30 330,20 350,90 220,110" 
                          fill="rgba(30, 41, 59, 0.4)" 
                          stroke="#475569" 
                          strokeWidth="1.5" 
                        />

                        {/* Public Access Road layout */}
                        <path 
                          d="M 10,165 Q 180,150 370,175" 
                          fill="none" 
                          stroke="#fb7185" 
                          strokeWidth="8" 
                          strokeOpacity="0.8" 
                        />
                        <text x="180" y="190" fill="#fb7185" fontSize="8" fontFamily="monospace" textAnchor="middle">
                          University Link Bypass Road
                        </text>

                        {/* Land points tags */}
                        {crookiLabels.map((tag, idx) => (
                          <g key={idx} transform={`translate(${tag.x}, ${tag.y})`}>
                            <circle r="4" fill="#fbbf24" className="animate-ping" />
                            <circle r="3" fill="#f59e0b" />
                            <rect x="6" y="-7" width="130" height="14" rx="2" fill="#020617" stroke="#fbbf24" strokeWidth="0.5" />
                            <text x="10" y="3" fill="#fbbf24" fontSize="7" fontFamily="monospace" fontWeight="bold">
                              {tag.text}
                            </text>
                          </g>
                        ))}
                      </svg>
                    </div>

                    {/* Cadastral Label Placement Controls */}
                    <div className="p-3 bg-zinc-900/30 flex flex-col space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={crookiLabelInput}
                          onChange={(e) => setCrookiLabelInput(e.target.value)}
                          placeholder="Rename label and tap canvas..."
                          className="flex-1 bg-zinc-950 border border-zinc-800 text-[10px] text-zinc-200 px-2 rounded focus:outline-none placeholder-zinc-700 font-mono"
                        />
                        <button
                          onClick={() => setCrookiHighlight(crookiHighlight ? null : 'active')}
                          className={`px-3 py-1 text-[9px] font-mono leading-none rounded uppercase transition ${
                            crookiHighlight ? 'bg-amber-500 text-zinc-950 font-bold' : 'bg-zinc-805 text-zinc-400 border border-zinc-800'
                          }`}
                        >
                          {crookiHighlight ? 'Placing State...' : 'Set Tag'}
                        </button>
                      </div>
                      <div className="flex justify-between items-center text-[8px] font-mono text-zinc-500">
                        <span>Boundary Coordinates: Kabal Swat District Registrar</span>
                        <span>Provincial Cadastre Code: KPK-SW-6651</span>
                      </div>
                    </div>

                  </div>

                </div>
              ) : activeFile.extension === 'xlsx' ? (
                /* Interactive Excel Grid View & Editable Calculations Worksheet */
                <div className="flex-1 flex flex-col space-y-3">
                  <div className="p-3 bg-emerald-950/20 border border-emerald-900/40 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div className="truncate">
                        <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block">Excel Ledger Workstation</span>
                        <span className="text-[10px] text-zinc-400 block truncate font-mono">Row-Value calculation Formula Active</span>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono uppercase bg-zinc-900 px-2 py-0.5 rounded text-zinc-400 border border-zinc-800 shrink-0">
                      =SUM() Live Sync
                    </span>
                  </div>

                  {/* Inline text search within Excel */}
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-2 top-2 w-3.5 h-3.5 text-zinc-600" />
                      <input
                        type="text"
                        value={previewSearchQuery}
                        onChange={(e) => setPreviewSearchQuery(e.target.value)}
                        placeholder="Search ledger cells..."
                        className="w-full bg-zinc-950 border border-zinc-850 px-3 pl-8 py-1.5 rounded-lg text-xs text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-emerald-600 font-mono"
                      />
                    </div>
                    {previewSearchQuery && (
                      <button
                        onClick={() => setPreviewSearchQuery('')}
                        className="text-[10px] text-zinc-500 hover:text-white"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  {/* Excel spreadsheets sheet grid layout table */}
                  <div className="flex-1 overflow-auto border border-zinc-900 rounded-xl bg-zinc-950/40 select-text max-h-[380px]">
                    <div className="min-w-[450px]">
                      {/* Grid header row */}
                      <div className="grid grid-cols-5 bg-zinc-900 text-[10px] font-mono font-bold text-zinc-400 divide-x divide-zinc-850 py-1 border-b border-zinc-850 select-none">
                        <div className="px-2">A (ID)</div>
                        <div className="px-2">B (Category)</div>
                        <div className="px-2">C (Tonnes)</div>
                        <div className="px-2">D (Rate PKR)</div>
                        <div className="px-2 text-right">E (Total Value)</div>
                      </div>

                      {/* Sheet Grid Content */}
                      <div className="divide-y divide-zinc-900 text-xs">
                        {spreadsheetGrid.map((row, rowIndex) => {
                          const isTotalRow = rowIndex === spreadsheetGrid.length - 1;
                          
                          // Quick search text visibility checking
                          const matchesRowQuery = previewSearchQuery
                            ? row.some(cell => cell.toLowerCase().includes(previewSearchQuery.toLowerCase()))
                            : true;

                          if (!matchesRowQuery) return null;

                          return (
                            <div key={rowIndex} className={`grid grid-cols-5 divide-x divide-zinc-900 items-center hover:bg-zinc-900/40 ${
                              isTotalRow ? 'bg-zinc-900/60 font-bold border-t border-zinc-800' : ''
                            }`}>
                              {/* Readonly row ID / Action */}
                              <div className="px-2 py-1 select-none text-[10.5px] font-mono text-zinc-500 truncate">
                                {isTotalRow ? "Total" : row[0] || `R-${rowIndex}`}
                              </div>

                              {/* Col 1: Marble Grade description */}
                              <div className="px-1 py-1">
                                <input
                                  type="text"
                                  disabled={isTotalRow}
                                  value={row[1] || ''}
                                  onChange={(e) => handleExcelCellChange(rowIndex, 1, e.target.value)}
                                  className={`w-full bg-transparent border-0 focus:bg-zinc-950 font-sans focus:outline-none p-1 rounded text-xs truncate ${
                                    isTotalRow ? 'text-amber-500 font-bold' : 'text-zinc-350'
                                  }`}
                                />
                              </div>

                              {/* Col 2: Number of Tonnes */}
                              <div className="px-1 py-1">
                                <input
                                  type="text"
                                  disabled={isTotalRow}
                                  value={row[2] || ''}
                                  onChange={(e) => handleExcelCellChange(rowIndex, 2, e.target.value)}
                                  placeholder="0"
                                  className={`w-full bg-transparent border-0 focus:bg-zinc-900 font-mono focus:outline-none px-1 rounded text-xs text-zinc-200 ${
                                    isTotalRow ? 'text-emerald-400 font-bold' : ''
                                  }`}
                                />
                              </div>

                              {/* Col 3: Rate per Tonne */}
                              <div className="px-1 py-1">
                                <input
                                  type="text"
                                  disabled={isTotalRow || rowIndex === 0}
                                  value={row[3] || ''}
                                  onChange={(e) => handleExcelCellChange(rowIndex, 3, e.target.value)}
                                  placeholder="0"
                                  className="w-full bg-transparent border-0 focus:bg-zinc-900 font-mono focus:outline-none px-1 rounded text-xs text-zinc-200"
                                />
                              </div>

                              {/* Col 4: Total Value display (calculated) */}
                              <div className="px-2 py-1 font-mono text-xs text-right text-emerald-400 font-semibold truncate select-all">
                                {row[4] ? Number(row[4]).toLocaleString('en-PK') : "—"}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Calculator Summary */}
                  <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500">
                    <span>Audit Registrar: Shop A-6 Peshawar kpk</span>
                    <span>Excel Buffer: {spreadsheetGrid.length} Rx5C Aligned</span>
                  </div>
                </div>
              ) : (
                /* Word file layout - advanced rich text style editor with live watermark */
                <div className="flex-1 flex flex-col relative select-text">
                  
                  {/* SEARCH IN TEXT PREVIEW BAR */}
                  <div className="mb-2.5 flex items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-2 top-2 w-3.5 h-3.5 text-zinc-650" />
                      <input
                        type="text"
                        value={previewSearchQuery}
                        onChange={(e) => setPreviewSearchQuery(e.target.value)}
                        placeholder="Search text in preview pane..."
                        className="w-full bg-zinc-950 border border-zinc-850 px-3 pl-8 py-1.5 rounded-lg text-xs text-zinc-200 placeholder-zinc-750 focus:outline-none focus:border-[#01411C] font-mono"
                      />
                    </div>
                    {previewSearchQuery && (
                      <div className="text-[10px] font-mono text-amber-500 px-1 shrink-0 bg-amber-950/20 rounded border border-amber-900/30">
                        {(() => {
                          const occ = (activeFile.textContent || '').toLowerCase().split(previewSearchQuery.toLowerCase()).length - 1;
                          return `${occ} Match`;
                        })()}
                      </div>
                    )}
                  </div>

                  {/* MS-WORD FORMATTING PREFERENCE TOOLBAR */}
                  {isVerbatimEditing && (
                    <div className="p-1 px-2.5 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-between gap-1 flex-wrap mb-3 select-none">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {/* Font weight / Bold toggle */}
                        <button
                          onClick={() => setWordBold(!wordBold)}
                          className={`p-1.5 rounded text-xs transition-colors ${
                            wordBold ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-white hover:bg-zinc-805'
                          }`}
                          title="Bold Text font weight"
                        >
                          <Bold className="w-3.5 h-3.5" />
                        </button>
                        
                        {/* Italic toggle */}
                        <button
                          onClick={() => setWordItalic(!wordItalic)}
                          className={`p-1.5 rounded text-xs transition-colors ${
                            wordItalic ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-white hover:bg-zinc-805'
                          }`}
                          title="Italicize fonts"
                        >
                          <Italic className="w-3.5 h-3.5" />
                        </button>

                        {/* Underline toggle */}
                        <button
                          onClick={() => setWordUnderline(!wordUnderline)}
                          className={`p-1.5 rounded text-xs transition-colors ${
                            wordUnderline ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-white hover:bg-zinc-805'
                          }`}
                          title="Underline typography"
                        >
                          <Underline className="w-3.5 h-3.5" />
                        </button>

                        <span className="w-px h-4 bg-zinc-800" />

                        {/* Text alignments */}
                        <button
                          onClick={() => setWordAlign('left')}
                          className={`p-1.5 rounded transition ${
                            wordAlign === 'left' ? 'bg-[#01411C] text-white' : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <AlignLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setWordAlign('center')}
                          className={`p-1.5 rounded transition ${
                            wordAlign === 'center' ? 'bg-[#01411C] text-white' : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <AlignCenter className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setWordAlign('right')}
                          className={`p-1.5 rounded transition ${
                            wordAlign === 'right' ? 'bg-[#01411C] text-white' : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <AlignRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Font size & choice selectors */}
                      <div className="flex items-center gap-1.5">
                        <select
                          value={wordFontFamily}
                          onChange={(e) => setWordFontFamily(e.target.value)}
                          className="bg-zinc-950 text-[10px] text-zinc-300 border border-zinc-800 rounded p-1"
                        >
                          <option value="font-sans">Inter Sans</option>
                          <option value="font-serif">PHC Court Serif</option>
                          <option value="font-mono">JetBrains Mono</option>
                        </select>

                        <select
                          value={wordFontSize}
                          onChange={(e) => setWordFontSize(e.target.value)}
                          className="bg-zinc-950 text-[10px] text-zinc-300 border border-zinc-800 rounded p-1"
                        >
                          <option value="12px">12px</option>
                          <option value="14px">14px</option>
                          <option value="16px">16px</option>
                          <option value="18px">18px</option>
                        </select>

                        <button
                          onClick={() => {
                            // Insert KPK Government stamp duty heading
                            const stampHeader = `===================================================================\n      GOVERNMENT OF KHYBER PAKHTUNKHWA (KPK) PROVINCIAL STAMP PAPER\n                    VALUE: PKR 1,200.00 | REGISTER: PHC-ST-89012\n===================================================================\n\nDrafted by Senior Advocate Saghir Ahmad Khan\nKhyber Co, Shop A-6 Peshawar kpk\n\n`;
                            setEditingContent(prev => stampHeader + prev);
                            setLastActionLog("Peshawar Stamp duty paper template injected immediately!");
                          }}
                          className="p-1 px-1.5 bg-yellow-600 hover:bg-yellow-500 rounded text-[9px] text-zinc-950 font-sans font-bold uppercase transition"
                          title="Apply government PKR 1,200 stamp paper"
                        >
                          + Stamp
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Document watermarking selection */}
                  {isVerbatimEditing && (
                    <div className="mb-3 flex items-center gap-2">
                      <span className="text-[10px] font-mono text-zinc-500">Watermark:</span>
                      <div className="flex gap-1.5">
                        {['', 'GOVERNMENT OF KPK', 'CONFIDENTIAL', 'ADV. SAGHIR AHMAD'].map((wm) => (
                          <button
                            key={wm}
                            onClick={() => setWordWatermark(wm)}
                            className={`p-1 px-1.5 rounded text-[9px] font-mono uppercase transition ${
                              wordWatermark === wm ? 'bg-indigo-900 border border-indigo-700 text-white' : 'bg-zinc-900 border border-zinc-800 text-zinc-400'
                            }`}
                          >
                            {wm === '' ? 'None' : wm}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {isVerbatimEditing ? (
                    <div className="flex-1 flex flex-col space-y-2 relative">
                      <label className="block text-[9px] font-mono text-zinc-500 uppercase">Live MS Word Drafting Paper Canvas</label>
                      <div className="relative flex-1 bg-zinc-950 border border-zinc-850 rounded-xl overflow-hidden min-h-[300px] flex flex-col font-serif">
                        {/* Simulated diagonal watermark */}
                        {wordWatermark && (
                          <div className="absolute inset-0 flex items-center justify-center opacity-10 select-none pointer-events-none transform -rotate-[22deg]">
                            <span className="text-3xl font-extrabold text-zinc-200 tracking-widest text-center uppercase font-sans">
                              {wordWatermark}
                            </span>
                          </div>
                        )}
                        <textarea
                          value={editingContent}
                          onChange={(e) => setEditingContent(e.target.value)}
                          style={{
                            fontSize: wordFontSize,
                            fontWeight: wordBold ? 'bold' : 'normal',
                            fontStyle: wordItalic ? 'italic' : 'normal',
                            textDecoration: wordUnderline ? 'underline' : 'none',
                            textAlign: wordAlign,
                          }}
                          className={`flex-1 w-full bg-transparent text-zinc-200 p-4 leading-relaxed resize-none focus:outline-none z-10 ${wordFontFamily}`}
                          placeholder="Compose, formatting, layout, or edit..."
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 bg-zinc-950 border border-zinc-900 rounded-xl p-4 overflow-y-auto max-h-[420px] shadow-inner text-left relative">
                      <span className="text-[10px] font-mono text-zinc-500 block pb-2 border-b border-zinc-900 mb-3 uppercase tracking-wider">
                        File Verbatim Content: {activeFile.name}
                      </span>
                      
                      {/* Highlighted text rendering wrapper */}
                      <pre className="font-mono text-[10.5px] text-zinc-300 leading-relaxed whitespace-pre-wrap select-text">
                        {(() => {
                          const originalText = activeFile.textContent || '';
                          if (!previewSearchQuery) return originalText;
                          
                          // Custom highlighted text split/render
                          const parts = originalText.split(new RegExp(`(${previewSearchQuery.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')})`, 'gi'));
                          return parts.map((part, index) => 
                            part.toLowerCase() === previewSearchQuery.toLowerCase() ? (
                              <mark key={index} className="bg-amber-400 text-zinc-900 py-0.5 rounded font-bold px-0.5 shadow-md">
                                {part}
                              </mark>
                            ) : part
                          );
                        })()}
                      </pre>
                    </div>
                  )}

                  <div className="mt-3 text-[9px] font-mono text-zinc-500 flex justify-between items-center bg-zinc-950 p-2 rounded-lg border border-zinc-900 flex-wrap gap-2">
                    <div className="flex gap-2 text-zinc-400">
                      <span>File Format: {activeFile.extension.toUpperCase()}</span>
                      <span className="text-zinc-700">|</span>
                      <span>Words: {activeFile.textContent?.split(/\s+/).length || 0}</span>
                      <span className="text-zinc-700">|</span>
                      <span className="text-emerald-400 font-bold">SAGHIR AHMAD COMPOSER</span>
                    </div>

                    <button
                      onClick={handleTransmitToWhatsApp}
                      className="p-1 px-2.5 bg-[#01411C] hover:bg-emerald-800 text-stone-100 rounded text-[9.5px] uppercase font-sans font-bold flex items-center gap-1.5 transition-all shadow shadow-[#01411C]/30 cursor-pointer"
                    >
                      <Share2 className="w-3 h-3 text-emerald-300" />
                      <span>Transmit Draft via S7R WhatsWeb Link</span>
                    </button>
                  </div>

                </div>
              )}

            </div>
          ) : (
            <div className="flex-1 min-h-[300px] border border-dashed border-zinc-900 bg-zinc-900/10 rounded-2xl flex flex-col justify-center items-center text-center p-6">
              <FileText className="w-8 h-8 text-zinc-700 mb-2.5" />
              <h5 className="text-xs uppercase font-mono tracking-wider text-zinc-400 mb-1">Preview Cabinet Empty</h5>
              <p className="text-[11px] text-zinc-500 max-w-xs font-sans">
                Browse any PC storage partitions or raw USB dockets to inspect litigation details chronologically.
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
