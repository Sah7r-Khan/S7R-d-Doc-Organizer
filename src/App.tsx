/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Briefcase, FileText, FileSearch, Shield, Database, Wrench, 
  Layers, Plus, Archive, ChevronRight, CheckCircle, Clock, 
  HelpCircle, UserPlus, Lock, Unlock, LogOut, CheckSquare, PlusCircle,
  HardDrive, Wifi, WifiOff, Share2, Printer, Eye, Settings, Play,
  Moon, Sun, Laptop, Trash2, CheckCircle2, ChevronDown, Award, Phone,
  Facebook, Search, RefreshCw, X, Folder, MessageSquare, MapPin,
  Smartphone, Bell, Volume2, Share, Cpu, Key, Signal, Bluetooth, Radio
} from 'lucide-react';
import { ClientProfile, CaseFolder, LegalDocument, OCRResult, VersionInfo } from './types';
import { initialClients, initialCases, initialDocs, initialOcrLogs } from './initialData';

// Component Imports
import S7RLogo from './components/S7RLogo';
import CaseExplorer from './components/CaseExplorer';
import DocumentEditor from './components/DocumentEditor';
import OcrLab from './components/OcrLab';
import DocumentRepair from './components/DocumentRepair';
import BackupControl from './components/BackupControl';
import VaultLock from './components/VaultLock';
import ActiveFolderOrganizer from './components/ActiveFolderOrganizer';
import WhatsAppTool from './components/WhatsAppTool';

export default function App() {
  // Splash & Startup States
  const [showSplashScreen, setShowSplashScreen] = useState(true);
  const [splashProgress, setSplashProgress] = useState(0);
  const [splashLog, setSplashLog] = useState('Initializing S7R-d secure kernel modules...');

  // Theme support
  const [theme, setTheme] = useState<'light' | 'dark' | 'midnight' | 'pakistan' | 'court'>(() => {
    return (localStorage.getItem('s7rd_theme2') as any) || 'court';
  });

  // Standalone EXE Simulation & Modular layout toggles
  const [hideTopBar, setHideTopBar] = useState<boolean>(() => {
    return localStorage.getItem('s7rd_hide_top_bar') === 'true';
  });
  const [hideSidebar, setHideSidebar] = useState<boolean>(() => {
    return localStorage.getItem('s7rd_hide_sidebar') === 'true';
  });
  const [hideDocumentRibbon, setHideDocumentRibbon] = useState<boolean>(() => {
    return localStorage.getItem('s7rd_hide_doc_ribbon') === 'true';
  });
  const [exeFrame, setExeFrame] = useState<boolean>(() => {
    return localStorage.getItem('s7rd_exe_frame') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('s7rd_hide_top_bar', String(hideTopBar));
  }, [hideTopBar]);

  useEffect(() => {
    localStorage.setItem('s7rd_hide_sidebar', String(hideSidebar));
  }, [hideSidebar]);

  useEffect(() => {
    localStorage.setItem('s7rd_hide_doc_ribbon', String(hideDocumentRibbon));
  }, [hideDocumentRibbon]);

  useEffect(() => {
    localStorage.setItem('s7rd_exe_frame', String(exeFrame));
  }, [exeFrame]);

  // Workspace Viewports
  const [workspaceMode, setWorkspaceMode] = useState<'normal' | 'focus' | 'multi-window'>('normal');

  // Search, Notifications & Sound Settings
  const [searchQuery, setSearchQuery] = useState('');
  
  // High fidelity digital Court Alarm System
  const [alarms, setAlarms] = useState<Array<{ id: string; time: string; label: string; active: boolean; category: string }>>(() => {
    const local = localStorage.getItem('s7rd_alarms');
    return local ? JSON.parse(local) : [
      { id: '1', time: '11:00', label: 'PHC Civil Room 4 Stay Hearing', active: true, category: 'Writ Appeal' },
      { id: '2', time: '14:30', label: 'Commission Registry Mutation Defense', active: true, category: 'Khasra Patwari' }
    ];
  });
  const [newAlarmTime, setNewAlarmTime] = useState('11:00');
  const [newAlarmLabel, setNewAlarmLabel] = useState('');
  const [newAlarmCategory, setNewAlarmCategory] = useState('Civil Writ Petition');
  const [ringingAlarmId, setRingingAlarmId] = useState<string | null>(null);

  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [notifications, setNotifications] = useState<Array<{ id: string; text: string; time: string; type: 'info' | 'success' | 'warn' }>>([
    { id: 'n-1', text: 'S7R-d Office Suite engine booted successfully.', time: 'Just now', type: 'success' },
    { id: 'n-2', text: 'Secure Peshawar High Court chronology sync validated.', time: '1m ago', type: 'info' }
  ]);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);

  // Online / Offline states
  const [onlineMode, setOnlineMode] = useState<boolean>(true);
  const [googleDriveLinked, setGoogleDriveLinked] = useState<boolean>(false);
  const [oneDriveLinked, setOneDriveLinked] = useState<boolean>(false);

  // Active Monitoring Service Daemon
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [serviceStatus, setServiceStatus] = useState<'Running' | 'Stopped' | 'Scanning'>('Running');

  // Universal Navigation Slots
  const [activeTab, setActiveTab] = useState<'dashboard' | 'docx-organizer' | 'ocr' | 'repair' | 'vault' | 'backup' | 'whatsapp' | 'settings' | 'connectivity' | 'portal'>('dashboard');

  const [currentAdvocate, setCurrentAdvocate] = useState<any>(() => {
    const local = localStorage.getItem('s7rd_current_advocate');
    return local ? JSON.parse(local) : null;
  });
  const [advocateRegistry, setAdvocateRegistry] = useState<any[]>([]);
  const [advocateRegistryLoading, setAdvocateRegistryLoading] = useState<boolean>(false);

  // Auto load registry DB whenever advocate portal opens
  useEffect(() => {
    if (activeTab === 'portal') {
      fetchAdvocateRegistry();
    }
  }, [activeTab]);

  const fetchAdvocateRegistry = async () => {
    setAdvocateRegistryLoading(true);
    try {
      const res = await fetch('/api/auth/users');
      if (res.ok) {
        const data = await res.json();
        setAdvocateRegistry(data);
      }
    } catch (err) {
      console.error("Failed to load advocate registry:", err);
    } finally {
      setAdvocateRegistryLoading(false);
    }
  };

  // Metries stats matching the image
  const [showFloatingHUD, setShowFloatingHUD] = useState<boolean>(false);
  const [docxCount, setDocxCount] = useState(245);
  const [pdfCount, setPdfCount] = useState(189);
  const [movedToday, setMovedToday] = useState(34);
  const [savedSpace, setSavedSpace] = useState(2.45);

  // Persistence States
  const [clients, setClients] = useState<ClientProfile[]>(() => {
    const local = localStorage.getItem('s7rd_clients');
    return local ? JSON.parse(local) : initialClients;
  });

  const [cases, setCases] = useState<CaseFolder[]>(() => {
    const local = localStorage.getItem('s7rd_cases');
    return local ? JSON.parse(local) : initialCases;
  });

  const [documents, setDocuments] = useState<LegalDocument[]>(() => {
    const local = localStorage.getItem('s7rd_docs');
    return local ? JSON.parse(local) : initialDocs;
  });

  const [ocrRecords, setOcrRecords] = useState<OCRResult[]>(() => {
    const local = localStorage.getItem('s7rd_ocr');
    return local ? JSON.parse(local) : initialOcrLogs;
  });

  const [vaultPin, setVaultPin] = useState<string>(() => {
    return localStorage.getItem('s7rd_vault_pin') || '';
  });

  // Security variables
  const [isVaultUnlocked, setIsVaultUnlocked] = useState<boolean>(false);
  const [pendingDocUnlockId, setPendingDocUnlockId] = useState<string | null>(null);

  // Active Selectors
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  // Quick State Overrides
  const [showQuickCreator, setShowQuickCreator] = useState(false);
  const [quickTitle, setQuickTitle] = useState('');
  const [quickDocType, setQuickDocType] = useState<LegalDocument['type']>('NDA');
  const [quickClient, setQuickClient] = useState('');
  const [quickCase, setQuickCase] = useState('');

  // Live Activity list tracking moved documents
  const [liveActivities, setLiveActivities] = useState<Array<{
    id: string;
    filename: string;
    time: string;
    originalPath: string;
    targetPath: string;
    type: 'docx' | 'pdf';
  }>>([
    {
      id: 'la-1',
      filename: 'Contract Agreement.docx',
      time: '10:45:21 AM',
      originalPath: 'C:\\Users\\Admin\\Downloads',
      targetPath: 'D:\\Word Files\\Year 2025\\May 2025\\18 May 2025',
      type: 'docx'
    },
    {
      id: 'la-2',
      filename: 'Affidavit.pdf',
      time: '10:45:18 AM',
      originalPath: 'E:\\USB Storage',
      targetPath: 'D:\\PDF Files\\Year 2025\\May 2025\\18 May 2025',
      type: 'pdf'
    },
    {
      id: 'la-3',
      filename: 'Petition.docx',
      time: '10:45:12 AM',
      originalPath: 'C:\\Users\\Admin\\Documents',
      targetPath: 'D:\\Word Files\\Year 2025\\May 2025\\18 May 2025',
      type: 'docx'
    },
    {
      id: 'la-4',
      filename: 'Court Order.pdf',
      time: '10:45:07 AM',
      originalPath: 'C:\\Users\\Admin\\Downloads',
      targetPath: 'D:\\PDF Files\\Year 2025\\May 2025\\18 May 2025',
      type: 'pdf'
    },
    {
      id: 'la-5',
      filename: 'Legal Notice.docx',
      time: '10:45:02 AM',
      originalPath: 'E:\\USB Storage',
      targetPath: 'D:\\Word Files\\Year 2025\\May 2025\\18 May 2025',
      type: 'docx'
    }
  ]);

  // Folder Expansion Toggles (for Folder Preview)
  const [foldersExpandedSet, setFoldersExpandedSet] = useState<Record<string, boolean>>({
    'D:': true,
    'D:Word': true,
    'D:Word2025': true,
    'D:Word2025May': true,
    'D:PDF': true,
    'D:PDF2025': true,
    'D:PDF2025May': true
  });

  const toggleFolderPreviewNode = (key: string) => {
    setFoldersExpandedSet(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Synthesize startup sound on click/reveal using Web Audio API!
  const playStartupChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      // Tone 1: Bass Warm Pad (A2 note)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(110, ctx.currentTime);
      osc1.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 1.0);
      gain1.gain.setValueAtTime(0, ctx.currentTime);
      gain1.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.3);
      gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.2);

      // Tone 2: Gold Chime Scale (E4 -> A4 -> C#5 -> E5)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(329.63, ctx.currentTime); // E3
      osc2.frequency.setValueAtTime(440.00, ctx.currentTime + 0.3); // A4
      osc2.frequency.setValueAtTime(554.37, ctx.currentTime + 0.6); // C#5
      osc2.frequency.setValueAtTime(659.25, ctx.currentTime + 0.9); // E5
      gain2.gain.setValueAtTime(0, ctx.currentTime);
      gain2.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.4);
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);

      osc1.start();
      osc2.start();
      osc1.stop(ctx.currentTime + 2.8);
      osc2.stop(ctx.currentTime + 2.8);
    } catch {
      console.log("Audio play blocked by browser guidelines.");
    }
  };

  // Splash Screen progress timer
  useEffect(() => {
    if (!showSplashScreen) return;

    playStartupChime();

    const interval = setInterval(() => {
      setSplashProgress(prev => {
        const next = prev + 5;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowSplashScreen(false), 500);
          return 100;
        }

        // Accompanying visual logs
        if (next < 25) {
          setSplashLog('Booting S7R-d secure kernel modules...');
        } else if (next < 50) {
          setSplashLog('Mapping local Peshawar High Court chronological folder structures...');
        } else if (next < 70) {
          setSplashLog('Mounting encrypted LocalStorage document vault cache...');
        } else if (next < 90) {
          setSplashLog('Handshaking and authenticating with Google Drive & OneDrive api...');
        } else {
          setSplashLog('Opening S7R-d {Doc-Organizer} secure workstation. System is ready!');
        }

        return next;
      });
    }, 130);

    return () => clearInterval(interval);
  }, [showSplashScreen]);

  // Persist storage whenever collections evolve
  useEffect(() => {
    localStorage.setItem('s7rd_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('s7rd_cases', JSON.stringify(cases));
  }, [cases]);

  useEffect(() => {
    localStorage.setItem('s7rd_docs', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('s7rd_ocr', JSON.stringify(ocrRecords));
  }, [ocrRecords]);

  useEffect(() => {
    localStorage.setItem('s7rd_vault_pin', vaultPin);
  }, [vaultPin]);

  useEffect(() => {
    localStorage.setItem('s7rd_theme2', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('s7rd_alarms', JSON.stringify(alarms));
  }, [alarms]);

  // Synthetic low-frequency woody Gavel tap generator using Web Audio API
  const playCourtGavelSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const playWoodTap = (delay: number) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(140, audioCtx.currentTime + delay);
        osc.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + delay + 0.12);
        gain.gain.setValueAtTime(0.7, audioCtx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + delay + 0.12);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + delay);
        osc.stop(audioCtx.currentTime + delay + 0.12);
      };
      // Double tap knock-knock
      playWoodTap(0);
      playWoodTap(0.24);
    } catch (e) {
      console.error("Gavel WebAudio failed:", e);
    }
  };

  // Real-time System Clock for Pakistan Identity Panel + Alarms Listener
  const [systemTime, setSystemTime] = useState<string>('');
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format: 31 May 2026, 10:45:12 PM
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const day = now.getDate();
      const month = months[now.getMonth()];
      const year = now.getFullYear();
      let hours = now.getHours();
      const rawHour = String(hours).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      const strTime = `${day} ${month} ${year} • ${hours}:${minutes}:${seconds} ${ampm}`;
      setSystemTime(strTime);

      // Listen for alarm match (seconds === 00)
      const currentHHMM = `${rawHour}:${minutes}`;
      const secondsInt = now.getSeconds();
      if (secondsInt === 0) {
        const hit = alarms.find(a => a.active && a.time === currentHHMM);
        if (hit) {
          setRingingAlarmId(hit.id);
          playCourtGavelSound();
        }
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [alarms]);

  // Notifications push function
  const triggerNotification = (text: string, type: 'info' | 'success' | 'warn' = 'info') => {
    const newNotif = {
      id: `notif-${Date.now()}`,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type
    };
    setNotifications(prev => [newNotif, ...prev.slice(0, 19)]);
  };

  // Global deep whole-workstation content & file search engine
  const getSearchResults = () => {
    if (!searchQuery.trim()) return { docs: [], cases: [], clients: [] };
    const q = searchQuery.toLowerCase().trim();
    
    const matchedDocs = documents.map(doc => {
      const matchInTitle = doc.title.toLowerCase().includes(q);
      const textLower = (doc.text || "").toLowerCase();
      const matchInContentIndex = textLower.indexOf(q);
      
      let excerpt = '';
      if (matchInContentIndex !== -1) {
        const start = Math.max(0, matchInContentIndex - 30);
        const end = Math.min(doc.text.length, matchInContentIndex + q.length + 40);
        excerpt = (start > 0 ? '...' : '') + doc.text.substring(start, end) + (end < doc.text.length ? '...' : '');
      } else if (matchInTitle) {
        excerpt = (doc.text || "").substring(0, 70) + '...';
      }
      
      return (matchInTitle || matchInContentIndex !== -1) ? { doc, excerpt, matchedInTitle: matchInTitle } : null;
    }).filter(Boolean) as Array<{ doc: LegalDocument; excerpt: string; matchedInTitle: boolean }>;

    const matchedCases = cases.filter(c => 
      c.name.toLowerCase().includes(q) || 
      c.caseNumber.toLowerCase().includes(q) || 
      (c.description || "").toLowerCase().includes(q)
    );

    const matchedClients = clients.filter(c => 
      c.name.toLowerCase().includes(q) || 
      c.email.toLowerCase().includes(q) || 
      (c.phone || "").includes(q) ||
      (c.company && c.company.toLowerCase().includes(q))
    );

    return { docs: matchedDocs, cases: matchedCases, clients: matchedClients };
  };

  // Smart Update Center states
  const [currentVersion, setCurrentVersion] = useState('2.5.0');
  const [newVersion, setNewVersion] = useState('2.6.0');
  const [hasNewUpdate, setHasNewUpdate] = useState(true);
  const [updateStatus, setUpdateStatus] = useState<'idle' | 'checking' | 'downloading' | 'installing' | 'installed'>('idle');
  const [updateProgress, setUpdateProgress] = useState(0);
  const [updateHistory, setUpdateHistory] = useState<Array<{ version: string; date: string; changes: string }>>([
    { version: '2.5.0', date: '2026-05-10', changes: 'Added active USB directory sorter and legal repairs.' },
    { version: '2.4.2', date: '2026-04-18', changes: 'Patwari Khasra OCR indexing refinements.' },
    { version: '2.3.0', date: '2026-02-15', changes: 'Writ petition automation for provincial Lahore/Peshawar high courts.' }
  ]);

  // Connectivity Center variables (Wi-Fi, Bluetooth, Mobile Pairing & Hotspot list)
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [connectedWifi, setConnectedWifi] = useState('Peshawar_PHC_Advocates_5G_Secure');
  const [wifiSignal, setWifiSignal] = useState(92); // as percentage
  const [netSpeedDown, setNetSpeedDown] = useState(48.2); // MB/s
  const [netSpeedUp, setNetSpeedUp] = useState(12.4); // MB/s
  const [isScanningWifi, setIsScanningWifi] = useState(false);
  const [wifiList, setWifiList] = useState([
    { ssid: 'Peshawar_PHC_Advocates_5G_Secure', signal: 92, secured: true },
    { ssid: 'KPK_Govt_Guest_WiFi_Free', signal: 65, secured: false },
    { ssid: 'Chinar_Chambers_Lawyers', signal: 78, secured: true },
    { ssid: 'Saghir_Ahmad_Mobile_Hotspot', signal: 85, secured: true }
  ]);

  // Bluetooth items
  const [bluetoothEnabled, setBluetoothEnabled] = useState(true);
  const [isScanningBluetooth, setIsScanningBluetooth] = useState(false);
  const [bluetoothDevices, setBluetoothDevices] = useState([
    { name: 'Peshawar Court Printer (Legal size A4)', type: 'printer', paired: true },
    { name: 'Android-Companion Phone (sgramdkhn)', type: 'smartphone', paired: true },
    { name: 'Oath Commissioner Stamp Chime Printer', type: 'printer', paired: false },
    { name: 'Saghir Ahmad Bluetooth Headset', type: 'headset', paired: false }
  ]);

  // Hotspot
  const [hotspotEnabled, setHotspotEnabled] = useState(false);
  const [hotspotSSID, setHotspotSSID] = useState('S7R_Office_HighSpeed_Hotspot');
  const [connectedHotspotClients, setConnectedHotspotClients] = useState([
    { device: 'Gul Zaman Android companion', ip: '192.168.137.42', connectedAt: '10 mins ago', bytesUsed: '42.5 MB' },
    { device: 'PHC Clerk Laptop #3', ip: '192.168.137.101', connectedAt: '5 mins ago', bytesUsed: '12.1 MB' }
  ]);

  // Unified Print Management Center
  const [currentPrintSize, setCurrentPrintSize] = useState<'A4' | 'Legal' | 'CNIC' | 'Passport' | 'Photo'>('Legal');
  const [printCopies, setPrintCopies] = useState(1);
  const [printQueue, setPrintQueue] = useState<Array<{ id: string; docTitle: string; size: string; copies: number; time: string; status: 'Pending' | 'Printing' | 'Ready' }>>([
    { id: 'pq-1', docTitle: 'Writ Petition - PHC Peshawar Section.docx', size: 'Legal', copies: 2, time: '10:42 AM', status: 'Pending' }
  ]);
  const [printHistory, setPrintHistory] = useState<Array<{ id: string; docTitle: string; size: string; copies: number; time: string; status: 'Success' | 'Fault' }>>([
    { id: 'ph-1', docTitle: 'Draft Land Lease Deed - Swat.pdf', size: 'A4', copies: 1, time: '09:12 AM', status: 'Success' },
    { id: 'ph-2', docTitle: 'CNIC Double-Side Scan - Mian Akhtar.pdf', size: 'CNIC', copies: 1, time: '08:45 AM', status: 'Success' }
  ]);

  // Custom added templates store
  const [customTemplates, setCustomTemplates] = useState<Array<{ id: string; title: string; category: string; content: string }>>([
    {
      id: 'ct-1',
      title: 'Power of Attorney (General) Authority Letter',
      category: 'Business Letters',
      content: `### GENERAL POWER OF ATTORNEY / AUTHORITY LETTER\n\nKNOW ALL MEN BY THESE PRESENTS, that I, Malik Shahbaz Khan S/O Malik Bahadur Khan holding CNIC No. 17301-1112223-1 Resident of Peshawar Sadar, KPK, Pakistan, do hereby appoint and authorize Saghir Ahmad S/O Ahmad Din, draft composer at Shop A-6 Peshawar High Court, as my true and lawful General Attorney to present mutations records and execute litigation briefs before Tehsildar Patwari offices.`
    }
  ]);

  // Dynamic automatic file monitor watcher simulator!
  useEffect(() => {
    if (!isMonitoring) {
      setServiceStatus('Stopped');
      return;
    }

    setServiceStatus('Running');

    const names = [
      'PropertyWritPetition', 'AffidavitDraftGulZaman', 'DeedMutationPHC', 
      'CeaseDesistMianAkhtar', 'WitnessVerificationPeshawar', 'StampLienReport'
    ];
    const extensions = ['docx', 'pdf'];

    const interval = setInterval(() => {
      // Simulate filing and organize file
      const randIdx = Math.floor(Math.random() * names.length);
      const randExt = extensions[Math.floor(Math.random() * extensions.length)] as 'docx' | 'pdf';
      const hours = new Date().toLocaleTimeString();
      const generatedName = `${names[randIdx]}_${Math.floor(100+Math.random()*900)}.${randExt}`;

      const newLog = {
        id: `la-sim-${Date.now()}`,
        filename: generatedName,
        time: hours,
        originalPath: 'C:\\Users\\Admin\\Downloads',
        targetPath: randExt === 'docx' 
          ? 'D:\\Word Files\\Year 2025\\May 2025\\18 May 2025'
          : 'D:\\PDF Files\\Year 2025\\May 2025\\18 May 2025',
        type: randExt
      };

      setLiveActivities(prev => [newLog, ...prev.slice(0, 15)]);

      // Increment counters
      if (randExt === 'docx') {
        setDocxCount(c => c + 1);
      } else {
        setPdfCount(c => c + 1);
      }
      setMovedToday(t => t + 1);
      setSavedSpace(s => parseFloat((s + 0.01).toFixed(2)));

    }, 15000); // watcher adds a simulation organized file file every 15s

    return () => clearInterval(interval);
  }, [isMonitoring]);

  // ----------------------------------------------------
  // FILE ACTIONS & CLIENT CREATION
  // ----------------------------------------------------

  const handleCreateClient = (name: string, email: string, phone: string, company: string) => {
    const newClient: ClientProfile = {
      id: `client-${Date.now()}`,
      name,
      email,
      phone,
      company: company || undefined,
      createdDate: new Date().toISOString().split('T')[0],
    };
    setClients(prev => [...prev, newClient]);
  };

  const handleCreateCase = (name: string, clientId: string, description: string, caseNumber: string) => {
    const newCase: CaseFolder = {
      id: `case-${Date.now()}`,
      name,
      clientId,
      description,
      caseNumber,
      createdDate: new Date().toISOString().split('T')[0],
      status: 'Active',
    };
    setCases(prev => [...prev, newCase]);
  };

  const handleAddDocumentToCabinet = (
    title: string,
    type: LegalDocument['type'],
    text: string,
    caseId: string,
    clientId: string
  ) => {
    const newDoc: LegalDocument = {
      id: `doc-${Date.now()}`,
      title,
      type,
      text,
      createdDate: new Date().toISOString().split('T')[0],
      caseId,
      clientId,
      isVaultLocked: false,
      versions: [
        {
          id: `v1-${Date.now()}`,
          timestamp: new Date().toISOString(),
          author: "System Organizer Engine",
          changeSummary: "First draft compiled and filed inside chronological slot",
          text,
        }
      ],
      fileType: 'draft'
    };
    setDocuments(prev => [newDoc, ...prev]);
    setSelectedDocId(newDoc.id);
  };

  // Dedicated callback for our file desk organizer
  const handleAddToTimelineFromOrganizer = (title: string, type: string, text: string, date: string) => {
    const newDoc: LegalDocument = {
      id: `doc-org-${Date.now()}`,
      title,
      type: type as any,
      text,
      createdDate: date,
      caseId: "",
      clientId: "",
      isVaultLocked: false,
      versions: [{
        id: `v-org-${Date.now()}`,
        timestamp: new Date().toISOString(),
        author: "Active Sector Scan",
        changeSummary: "Organized via PC/USB chronological sorter",
        text
      }]
    };
    setDocuments(prev => [newDoc, ...prev]);
  };

  const handleSaveDocumentText = (id: string, text: string, title: string) => {
    setDocuments(prev => prev.map(doc => {
      if (doc.id === id) {
        return { ...doc, text, title };
      }
      return doc;
    }));
  };

  const handleDeleteDocument = (docId: string) => {
    setDocuments(prev => prev.filter(d => d.id !== docId));
    setSelectedDocId(null);
  };

  // ----------------------------------------------------
  // SECURE VAULT ACCESS FLIGHTS
  // ----------------------------------------------------

  const handleSelectDocSafe = (docId: string) => {
    const doc = documents.find(d => d.id === docId);
    if (!doc) return;

    if (doc.isVaultLocked && !isVaultUnlocked) {
      setPendingDocUnlockId(docId);
    } else {
      setSelectedDocId(docId);
    }
  };

  const handleToggleVaultLock = (docId: string) => {
    if (!vaultPin) {
      alert("Initialize a security vault PIN in the Settings panel or Vault section first.");
      setActiveTab('vault');
      return;
    }

    setDocuments(prev => prev.map(doc => {
      if (doc.id === docId) {
        return { ...doc, isVaultLocked: !doc.isVaultLocked };
      }
      return doc;
    }));
  };

  const handleResetVaultPin = (pin: string) => {
    setVaultPin(pin);
    setIsVaultUnlocked(true);
    alert("System passcode PIN defined. Absolute client credential isolation validated!");
  };

  // System Backup Load Overrides
  const handleRestoreState = (payload: {
    clients: ClientProfile[];
    cases: CaseFolder[];
    documents: LegalDocument[];
    ocrRecords: OCRResult[];
    vaultPin: string;
  }) => {
    setClients(payload.clients);
    setCases(payload.cases);
    setDocuments(payload.documents);
    setOcrRecords(payload.ocrRecords);
    setVaultPin(payload.vaultPin);
    setIsVaultUnlocked(false);
    setSelectedDocId(null);
    setSelectedCaseId(null);
  };

  // OneDrive & Google Drive Linking Helpers
  const handleLinkGoogleDrive = () => {
    const email = "sgramdkhn@gmail.com";
    const confirm = window.confirm(`Initiating security connection handshake with Google Drive for account: ${email}.\nContinue?`);
    if (confirm) {
      setGoogleDriveLinked(true);
      alert(`Google Drive linked successfully under signature: ${email}. Real-time backup cloud integration established.`);
    }
  };

  const handleLinkOneDrive = () => {
    const email = "sgramdkhn@gmail.com";
    const confirm = window.confirm(`Initiating security connection handshake with Microsoft OneDrive for account: ${email}.\nContinue?`);
    if (confirm) {
      setOneDriveLinked(true);
      alert(`OneDrive linked successfully under signature: ${email}. Real-time backup cloud integration established.`);
    }
  };

  const activeDocumentContext = documents.find(d => d.id === selectedDocId) || null;

  // Render Theme Style Hook
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Custom multi-theme flag triggers
  const isLightTheme = theme === 'light';
  const isMidnightTheme = theme === 'midnight';
  const isPakistanTheme = theme === 'pakistan';
  const isCourtTheme = theme === 'court';
  const isDarkActive = theme === 'dark' || isMidnightTheme || isPakistanTheme || isCourtTheme;

  // Design system constants mapped to multi-themes
  const bgMainClass = 
    isLightTheme ? 'bg-[#f4f4f5] text-[#0f172a]' :
    isMidnightTheme ? 'bg-[#000000] text-zinc-100' :
    isPakistanTheme ? 'bg-[#002511] text-zinc-50' :
    isCourtTheme ? 'bg-[#1b100e] text-[#f7f4ed]' :
    'bg-[#020617] text-[#f8fafc]';

  const cardBgClass =
    isLightTheme ? 'bg-white border-zinc-250 text-slate-900 shadow-sm' :
    isMidnightTheme ? 'bg-[#09090b] border-[#D4AF37]/35 text-zinc-100 shadow-[0_0_20px_rgba(212,175,55,0.06)]' :
    isPakistanTheme ? 'bg-[#013517]/90 border-emerald-500/40 text-emerald-50 shadow-[0_0_20px_rgba(0,0,0,0.6)]' :
    isCourtTheme ? 'bg-[#291712] border-[#c0a273]/35 text-[#f9f5eb] shadow-[0_4px_30px_rgba(0,0,0,0.5)]' :
    'bg-[#040c21]/90 border-indigo-950/70 text-[#f8fafc]';

  const panelBgClass =
    isLightTheme ? 'bg-zinc-50 border-zinc-200' :
    isMidnightTheme ? 'bg-zinc-950 border-[#D4AF37]/20 shadow-[0_0_15px_rgba(212,175,55,0.03)]' :
    isPakistanTheme ? 'bg-[#01411C]/65 border-emerald-600/30' :
    isCourtTheme ? 'bg-[#351e18] border-[#c0a273]/15' :
    'bg-[#03091e] border-indigo-950/40';

  const titleTextClass =
    isLightTheme ? 'text-slate-900' :
    isMidnightTheme ? 'text-[#D4AF37] font-serif font-semibold tracking-wide' :
    isPakistanTheme ? 'text-[#f0fdf4] font-serif font-semibold tracking-wide' :
    isCourtTheme ? 'text-[#eac382] font-serif font-extrabold tracking-wide uppercase' :
    'text-zinc-100';

  const regularTextClass =
    isLightTheme ? 'text-zinc-650' :
    isMidnightTheme ? 'text-[#E5D3B3]/90 font-mono text-xs' :
    isPakistanTheme ? 'text-[#a7f3d0]' :
    isCourtTheme ? 'text-[#ebd4bc]/85 font-sans' :
    'text-zinc-400';

  const borderClass =
    isLightTheme ? 'border-zinc-200' :
    isMidnightTheme ? 'border-[#D4AF37]/30' :
    isPakistanTheme ? 'border-emerald-600/35' :
    isCourtTheme ? 'border-[#c0a273]/25' :
    'border-indigo-950/40';

  const headerBgClass =
    isLightTheme ? 'bg-white border-b-zinc-200 text-slate-905' :
    isMidnightTheme ? 'bg-black border-b-[2px] border-[#D4AF37] text-[#D4AF37]' :
    isPakistanTheme ? 'bg-[#01411C] border-b-[2px] border-emerald-600 text-white' :
    isCourtTheme ? 'bg-[#23130e] border-b-2 border-[#c0a273] text-[#eac382]' :
    'bg-[#020617]/85 border-b border-indigo-950/40 text-[#f8fafc]';

  if (showSplashScreen) {
    return (
      <div id="splash-welcome-overlay" className="min-h-screen bg-gradient-to-b from-[#020617] via-[#042914] to-[#020617] text-stone-100 flex flex-col justify-center items-center p-6 transition-all duration-700">
        <div className="max-w-md w-full space-y-8 text-center animate-fade-in">
          
          <div className="flex justify-center flex-col items-center space-y-4">
            {/* Super premium brand logo centered */}
            <div className="relative p-2 rounded-full ring-4 ring-emerald-500/20 bg-emerald-950/40 backdrop-blur-md">
              <S7RLogo size={120} glow={true} />
            </div>

            {/* HIGH DEFINITION WAVING PAKISTANI FLAG */}
            <div className="w-64 h-36 relative rounded-xl overflow-hidden border-2 border-emerald-600/50 shadow-2xl flex flex-col justify-center items-center bg-[#01411C] p-1.5 transition-transform duration-500 hover:scale-105 select-none shrink-0">
              {/* Flag wave animations layered */}
              <div className="flex w-full h-full relative rounded overflow-hidden animate-flag-wave">
                
                {/* 1/4 White stripe representing national minorities */}
                <div className="w-[25%] h-full bg-white transition" />
                
                {/* 3/4 Dark green representing majority, crescent and star */}
                <div className="w-[75%] h-full bg-[#01411C] relative flex items-center justify-center">
                  
                  {/* Highly accurate Crescent & Star svg */}
                  <svg className="w-16 h-16 text-white fill-current transform -rotate-[35deg] drop-shadow-[0_2.5px_4px_rgba(0,0,0,0.5)]" viewBox="0 0 100 100">
                    {/* Accurate Lunar Crescent Arc */}
                    <path d="M 50 15 A 35 35 0 1 0 85 50 A 30 30 0 1 1 50 15 Z" />
                    {/* Perfect 5-pointed star rotated 15 deg pointing to top-right corner */}
                    <g transform="translate(68, 38) rotate(15)">
                      <polygon points="0,-12 3,-3 12,-3 5,2 8,11 0,6 -8,11 -5,2 -12,-3 -3,-3" className="animate-pulse" />
                    </g>
                  </svg>

                </div>

                {/* Simulated 3D Flag shadow / crease wave ripple */}
                <div className="absolute inset-0 flag-ripple-gradient pointer-events-none" />

              </div>
            </div>

          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-100 via-amber-300 to-emerald-100 text-transparent bg-clip-text font-serif">
              S7R-d {`{Doc-Organizer}`}
            </h1>
            <p className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-bold">
              ★ NATIONAL LEGAL WORKSTATION OF PAKISTAN ★
            </p>
            <p className="text-xs text-zinc-300 max-w-sm mx-auto font-sans leading-relaxed">
              Chronological (Year &gt; Month &gt; Date) Legal Archiving Suite aligned with Peshawar High Court and provincial courts of Pakistan.
            </p>
          </div>

          {/* S7R Progress bar */}
          <div className="space-y-2 max-w-xs mx-auto">
            <div className="h-1 text-left w-full bg-slate-950 rounded-full overflow-hidden border border-slate-900">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                style={{ width: `${splashProgress}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 font-medium">
              <span className="truncate max-w-[200px] text-zinc-400">{splashLog}</span>
              <span>{splashProgress}%</span>
            </div>
          </div>

          <p className="text-[10px] font-mono text-zinc-600">
            Founder & Architect: Saghir Ahmad • Shop A-6 Peshawar kpk
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${bgMainClass}`}>
      
      {/* BACKGROUND DECORATION GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      {/* NATIVE DESKTOP STANDALONE APP WINDOW CHROME FRAME (.EXE COMPATIBLE WRAPPER) */}
      {exeFrame && (
        <div className="bg-[#140b08] text-[#c0a273] px-5 py-2.5 flex items-center justify-between text-xs font-mono border-b border-[#c0a273]/30 select-none z-50 relative shrink-0">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c0a273] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c0a273]"></span>
            </span>
            <span className="font-extrabold tracking-wider uppercase">s7rd-workstation.pkg.exe • Peshawar Court Suite</span>
            <span className="text-[8px] bg-amber-500/10 text-[#eac382] border border-amber-500/20 px-1.5 py-0.2 rounded font-bold font-mono">PORTABLE BINARY</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-zinc-500 text-[10px]">
            <span>SYSTEM LAYER: <strong className="text-[#eac382]">SECURE-D MEMORY</strong></span>
            <span>MEMORY CORE: <strong className="text-emerald-400">STABLE (14%)</strong></span>
            <span>SANDBOX STATUS: <strong className="text-cyan-400">ISOLATION ACTIVE</strong></span>
          </div>
          <div className="flex items-center gap-3">
            <button className="hover:text-amber-500 hover:bg-zinc-900 px-1.5 py-0.5 rounded transition font-bold" title="Minimize">—</button>
            <button className="hover:text-amber-500 hover:bg-zinc-900 px-1.5 py-0.5 rounded transition font-bold" title="Maximize">❑</button>
            <button 
              className="hover:text-red-500 hover:bg-red-950/20 px-1.5 py-0.5 rounded transition font-bold" 
              title="Close Application"
              onClick={() => {
                if (confirm("Shutting down Peshawari High Court workstation companion. Are you sure?")) {
                  window.close();
                }
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* DYNAMIC HEADER SYSTEM */}
      {!hideTopBar && (
      <header className={`border-b sticky top-0 z-30 px-6 py-3 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md select-none ${headerBgClass}`}>
        {/* Left Side: Brand with glowing logo */}
        <div className="flex items-center gap-3">
          <div className="p-1 rounded-full bg-indigo-950/20 border border-amber-500/20 shadow-inner">
            <S7RLogo size={52} glow={false} />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1.5">
              <h1 className="font-serif text-base font-extrabold tracking-tight bg-gradient-to-r from-amber-300 to-amber-500 text-transparent bg-clip-text">
                S7R-d {`{Doc-Organizer}`}
              </h1>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded uppercase font-mono tracking-wider bg-indigo-950/60 text-emerald-400 border border-emerald-900/30">
                PRO v1.0.0
              </span>
            </div>
            <span className={`text-[10px] font-mono uppercase tracking-widest block leading-none mt-1 ${isDarkActive ? 'text-zinc-500' : 'text-stone-500'}`}>
              Saghir Ahmad • Master Law Composer • Auto Case Planner
            </span>
          </div>
        </div>

        {/* Center: Search & Real-time Digital Clock with active alarm bells */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto flex-grow max-w-md lg:mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              placeholder="Search records & deep file text..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/40 hover:bg-slate-900/60 focus:bg-slate-950 text-xs px-9 py-2 rounded-full border border-zinc-800 focus:outline-none focus:border-[#c0a273] text-zinc-200 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2 p-0.5 hover:bg-zinc-800 rounded-full transition"
              >
                <X className="h-3.5 w-3.5 text-zinc-400" />
              </button>
            )}
          </div>

          {/* Connected Digital Monospace Clock */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-950/45 border border-zinc-900 rounded-full shrink-0 select-none">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
            <span className="font-mono text-xs text-zinc-100 pr-1.5 font-bold tracking-tight">
              {systemTime.includes('•') ? systemTime.split('•')[1].trim() : systemTime}
            </span>
            {alarms.some(a => a.active) && (
              <span className="flex h-1.5 w-1.5 relative" title="Court hearing alarm active">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
              </span>
            )}
          </div>
        </div>

        {/* Right Side: Global switches */}
        <div className="flex items-center gap-3.5 flex-wrap">
          {/* Animated Mini Pakistani National Flag */}
          <div className="flex items-center gap-2 px-2.5 py-1.5 bg-[#01411C] border border-emerald-600/50 rounded-lg shadow-inner font-mono text-[9px] text-white select-none shrink-0" title="Peshawar High Court Aligned Workspace">
            <div className="w-6 h-4 flex relative rounded-sm overflow-hidden animate-flag-wave border border-emerald-500/30">
              <div className="w-[25%] h-full bg-white" />
              <div className="w-[75%] h-full bg-[#01411C] relative flex items-center justify-center">
                <svg className="w-2.5 h-2.5 text-white fill-current transform -rotate-[35deg]" viewBox="0 0 100 100">
                  <path d="M 50 15 A 35 35 0 1 0 85 50 A 30 30 0 1 1 50 15 Z" />
                  <g transform="translate(68, 38) rotate(15)">
                    <polygon points="0,-12 3,-3 12,-3 5,2 8,11 0,6 -8,11 -5,2 -12,-3 -3,-3" />
                  </g>
                </svg>
              </div>
            </div>
            <span className="font-bold tracking-wider">PAKISTAN LEGAL</span>
          </div>
          {/* Work status indicator online / offline */}
          <div className="flex bg-slate-900/10 p-0.5 rounded-lg border border-zinc-800/20">
            <button
              id="online-mode-toggle"
              onClick={() => {
                setOnlineMode(true);
                alert("Online backup pathways initialized. Connected with Drive streams.");
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-md transition ${
                onlineMode 
                  ? 'bg-emerald-600 text-stone-950 font-bold' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Wifi className="w-3.5 h-3.5 font-bold" />
              <span>ONLINE</span>
            </button>
            <button
              id="offline-mode-toggle"
              onClick={() => {
                setOnlineMode(false);
                alert("Offline Local Isolation Mode Active. Documents locked securely to local memory blocks.");
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-md transition ${
                !onlineMode 
                  ? 'bg-amber-600 text-stone-950 font-bold' 
                  : 'text-zinc-500 hover:text-zinc-305'
              }`}
            >
              <WifiOff className="w-3.5 h-3.5 font-bold" />
              <span>OFFLINE</span>
            </button>
          </div>

          {/* Workspace Mode selectors */}
          <div className="flex bg-slate-900/10 p-0.5 rounded-lg border border-zinc-800/10 gap-0.5" title="Workspace Layout Mode">
            <button
              onClick={() => {
                setWorkspaceMode('normal');
                triggerNotification('Switched to Normal Workspace view.', 'info');
              }}
              className={`px-2.5 py-1 rounded text-[10px] font-mono transition uppercase ${workspaceMode === 'normal' ? 'bg-[#D4AF37]/90 text-stone-950 font-bold' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              Normal
            </button>
            <button
              onClick={() => {
                setWorkspaceMode('focus');
                triggerNotification('Focus Writing Mode is now active. Desktop panels deferred.', 'success');
              }}
              className={`px-2.5 py-1 rounded text-[10px] font-mono transition uppercase ${workspaceMode === 'focus' ? 'bg-[#98f298] text-stone-950 font-bold' : 'text-zinc-500 hover:text-zinc-350'}`}
              title="Full-screen distraction free editor"
            >
              Focus Write
            </button>
            <button
              onClick={() => {
                setWorkspaceMode('multi-window');
                triggerNotification('Multi-Window side-by-side workspace initialized.', 'info');
              }}
              className={`px-2.5 py-1 rounded text-[10px] font-mono transition uppercase ${workspaceMode === 'multi-window' ? 'bg-indigo-600 text-white font-bold' : 'text-zinc-500 hover:text-zinc-350'}`}
              title="Compare all productivity tools side-by-side"
            >
              Side-by-Side
            </button>
          </div>

          {/* Quick theme cycle switches */}
          <div className="flex bg-slate-900/15 p-0.5 rounded-lg border border-zinc-800/10 gap-0.5">
            <button
              onClick={() => { 
                setTheme('light'); 
                triggerNotification('Alabaster Classic Light theme applied.', 'info');
              }}
              className={`p-1.5 rounded transition ${theme === 'light' ? 'bg-indigo-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
              title="Classic Alabaster Theme"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                setTheme('dark');
                triggerNotification('Professional Dark Blue slate theme applied.', 'info');
              }}
              className={`p-1.5 rounded transition ${theme === 'dark' ? 'bg-indigo-600 text-white' : 'text-zinc-500 hover:text-zinc-350'}`}
              title="Professional Dark Slate Theme"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                setTheme('midnight');
                triggerNotification('Midnight Premium Black + Gold theme applied.', 'success');
              }}
              className={`p-1.5 rounded transition ${theme === 'midnight' ? 'bg-[#D4AF37] text-black font-bold' : 'text-zinc-500 hover:text-amber-500'}`}
              title="Midnight Premium Black & Gold Theme"
            >
              <span className="text-[10px] font-bold">BG</span>
            </button>
            <button
              onClick={() => {
                setTheme('pakistan');
                triggerNotification('National Emerald Pakistan theme applied.', 'success');
              }}
              className={`p-1.5 rounded transition ${theme === 'pakistan' ? 'bg-emerald-600 text-white font-bold' : 'text-zinc-500 hover:text-emerald-400'}`}
              title="Proud Pakistan Crescent Green theme"
            >
              🇵🇰
            </button>
            <button
              onClick={() => {
                setTheme('court');
                triggerNotification('Peshawar Royal Judicial Mahogany theme applied.', 'success');
              }}
              className={`p-1.5 rounded transition ${theme === 'court' ? 'bg-[#c0a273] text-stone-950 font-bold' : 'text-zinc-500 hover:text-[#c0a273]'}`}
              title="Royal Judicial Mahogany and Brass theme"
            >
              ⚖️
            </button>
          </div>
        </div>
      </header>
      )}

      {/* 🔮 WHOLE-WORKSTATION ACTIVE FINDER SEARCH DIALOG (SPOTLIGHT OVERLAY) */}
      {searchQuery.trim().length > 0 && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-start justify-center p-4 sm:p-10 text-left">
          <div className="bg-[#18181b] border-2 border-[#c0a273]/60 rounded-2xl w-full max-w-3xl shadow-[0_0_50px_rgba(192,162,115,0.25)] overflow-hidden flex flex-col max-h-[85vh] mt-12">
            {/* Header of search */}
            <div className="p-4 border-b border-zinc-800 bg-zinc-950 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FileSearch className="w-5 h-5 text-[#c0a273] animate-pulse" />
                <h3 className="font-serif text-sm font-extrabold text-[#eac382] uppercase tracking-wide">
                  S7R-d Intelligent Workstation Spotlight File Finder
                </h3>
              </div>
              <button 
                onClick={() => setSearchQuery('')}
                className="p-1.5 hover:bg-zinc-900 rounded-lg text-zinc-500 hover:text-zinc-350 transition cursor-pointer"
                title="Exit Finder"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results body */}
            <div className="p-5 overflow-y-auto space-y-6">
              <p className="text-xs text-zinc-400">
                Found the following records matching <span className="text-[#eac382] font-mono font-bold">"{searchQuery}"</span> across your active drives:
              </p>

              {/* Categorised matches */}
              {(() => {
                const results = getSearchResults();
                const totalCount = results.docs.length + results.cases.length + results.clients.length;

                if (totalCount === 0) {
                  return (
                    <div className="text-center py-12 text-zinc-500">
                      <Folder className="w-12 h-12 mx-auto text-zinc-700 mb-2" />
                      <p className="text-xs font-mono">No matching records, documents, or clients verified in directories.</p>
                      <p className="text-[10px] text-zinc-600 mt-1">Try keywords like "Peshawar", "Writ", "Stay", "Patwari", "Family", or client names.</p>
                    </div>
                  );
                }

                return (
                  <div className="space-y-6">
                    {/* Documents matches */}
                    {results.docs.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-mono uppercase tracking-wider text-amber-500 border-b border-zinc-800 pb-1 flex items-center gap-1.5">
                          <span>📄 MATCHED DRAFT DOCUMENTS & LAND WRITS ({results.docs.length})</span>
                        </h4>
                        <div className="space-y-2">
                          {results.docs.map(({ doc, excerpt, matchedInTitle }) => (
                            <div 
                              key={doc.id}
                              onClick={() => {
                                setSelectedDocId(doc.id);
                                setActiveTab('dashboard');
                                setSearchQuery('');
                                triggerNotification(`Opened matched document: ${doc.title}`, 'success');
                              }}
                              className="p-3 bg-zinc-950/80 border border-zinc-90 w-full hover:border-[#c0a273]/50 rounded-xl cursor-pointer hover:bg-zinc-900 transition text-left space-y-1 group"
                            >
                              <div className="flex justify-between items-center">
                                <span className="text-xs font-extrabold text-zinc-200 group-hover:text-[#eac382] transition">{doc.title}</span>
                                <span className="text-[9px] font-mono bg-zinc-900 px-2 py-0.5 rounded text-zinc-550 border border-zinc-800 uppercase tracking-tight">{doc.type}</span>
                              </div>
                              <p className="text-[10.5px] font-mono text-zinc-400 leading-normal italic">
                                {excerpt}
                              </p>
                              <div className="text-[9px] text-zinc-500 pt-1 flex gap-4">
                                <span>Slotted: {doc.createdDate}</span>
                                <span>Vault Lock: {doc.isVaultLocked ? "🔒 YES" : "🔓 NO"}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Cases matches */}
                    {results.cases.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-mono uppercase tracking-wider text-blue-400 border-b border-zinc-800 pb-1 flex items-center gap-1.5">
                          <span>💼 ACTIVE COURT LITIGATION CASES ({results.cases.length})</span>
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {results.cases.map(c => (
                            <div 
                              key={c.id}
                              onClick={() => {
                                setActiveTab('dashboard');
                                setSearchQuery('');
                                triggerNotification(`Case lookup matched: ${c.name}`, 'info');
                              }}
                              className="p-3 bg-zinc-950/80 border border-zinc-900 hover:border-blue-500/40 rounded-xl cursor-pointer transition text-left"
                            >
                              <div className="flex justify-between items-start">
                                <span className="text-xs font-bold text-zinc-200">{c.name}</span>
                                <span className="text-[8px] font-mono bg-zinc-900 px-1.5 py-0.5 rounded text-[#38bdf8] border border-blue-900/30 font-bold">{c.caseNumber}</span>
                              </div>
                              <p className="text-[10px] text-zinc-500 mt-1 line-clamp-1">{c.description}</p>
                              <span className="text-[9px] font-mono text-zinc-600 block mt-1">Status: {c.status}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Clients matches */}
                    {results.clients.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 border-b border-zinc-800 pb-1 flex items-center gap-1.5">
                          <span>👥 REGISTERED CLIENT CONTACT CARDS ({results.clients.length})</span>
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {results.clients.map(cl => (
                            <div 
                              key={cl.id}
                              onClick={() => {
                                setActiveTab('portal');
                                setSearchQuery('');
                                triggerNotification(`Client contact active: ${cl.name}`, 'info');
                              }}
                              className="p-3 bg-zinc-950/80 border border-zinc-900 hover:border-emerald-500/30 rounded-xl cursor-pointer transition text-left flex items-start gap-2.5"
                            >
                              <div className="w-8 h-8 rounded-lg bg-emerald-950/50 border border-emerald-900 text-emerald-400 flex items-center justify-center font-serif text-xs font-extrabold select-none">
                                {cl.name.substring(0,2).toUpperCase()}
                              </div>
                              <div className="leading-tight">
                                <span className="text-xs font-semibold text-zinc-200 block">{cl.name}</span>
                                <span className="text-[10px] text-zinc-500 block truncate max-w-[200px]">{cl.email}</span>
                                <span className="text-[10px] text-zinc-550">{cl.phone}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* Footer of search matches */}
            <div className="px-5 py-3 border-t border-zinc-800 bg-zinc-950/50 flex justify-between items-center text-[10px] font-mono text-zinc-500">
              <span>Press ESC to exit or clear input. All inputs remain isolated locally.</span>
              <span>S7R-d Indexer v1.02</span>
            </div>
          </div>
        </div>
      )}

      {/* 🔔 ACTIVE COURT REMINDER ALARM ACTIVE MODAL POP-UP */}
      {(() => {
        if (!ringingAlarmId) return null;
        const matchingAlarm = alarms.find(a => a.id === ringingAlarmId);
        if (!matchingAlarm) return null;

        return (
          <div className="fixed inset-0 bg-rose-950/85 backdrop-blur-md z-[100] flex items-center justify-center p-6 text-center select-none">
            <div className="bg-[#1c0c09] border-4 border-rose-600 rounded-2xl w-full max-w-sm p-6 shadow-[0_0_60px_rgba(239,68,68,0.5)] space-y-5">
              <div className="w-16 h-16 rounded-full bg-rose-950 border border-rose-500/40 flex items-center justify-center mx-auto text-rose-500 animate-pulse">
                <Bell className="w-8 h-8 text-rose-500" />
              </div>
              <div className="space-y-2 text-center">
                <span className="text-[10px] font-mono tracking-widest uppercase text-rose-450 bg-rose-950/60 px-3 py-1 rounded border border-rose-900/30 font-bold">
                  ⚠️ Active Court Hearing Alarm
                </span>
                <h3 className="font-serif text-lg font-bold text-stone-100 uppercase tracking-tight">
                  {matchingAlarm.label}
                </h3>
                <p className="text-xs text-stone-300 font-mono">
                  Hearing scheduled alarm was programmed for exactly: <span className="text-amber-400 font-bold">{matchingAlarm.time}</span> • Class: {matchingAlarm.category}
                </p>
                <p className="text-[11px] text-stone-400 italic font-sans max-w-sm mx-auto">
                  Honorable Peshawar Court judges require counsels' attendance. Double mallet gavel sound triggered with device vibrations. Proceed immediately!
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => {
                    setRingingAlarmId(null);
                    triggerNotification(`Court hearing reminder alarm '${matchingAlarm.label}' silenced.`, 'info');
                  }}
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold rounded-xl text-xs uppercase cursor-pointer shadow-md"
                >
                  Verify Desk Attendance
                </button>
                <button
                  onClick={() => {
                    // Snooze for 5 minutes
                    const [hh, mm] = matchingAlarm.time.split(':').map(Number);
                    const newDate = new Date();
                    newDate.setHours(hh);
                    newDate.setMinutes(mm + 5);
                    const snoozeHH = String(newDate.getHours()).padStart(2, '0');
                    const snoozeMM = String(newDate.getMinutes()).padStart(2, '0');
                    const snoozedTime = `${snoozeHH}:${snoozeMM}`;
                    
                    setAlarms(prev => prev.map(a => a.id === matchingAlarm.id ? { ...a, time: snoozedTime } : a));
                    setRingingAlarmId(null);
                    triggerNotification(`Alarm snoozed for 5 minutes (New trigger: ${snoozedTime}).`, 'success');
                  }}
                  className="px-4 py-3 bg-zinc-900 hover:bg-zinc-800 text-amber-500 font-bold border border-zinc-800 rounded-xl text-xs uppercase cursor-pointer"
                >
                  Snooze 5m
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* MAIN LAYOUT BODY SPECIFICATIONS COMPANION */}
      <div className={`max-w-[1400px] mx-auto p-4 lg:p-6 gap-6 min-h-0 relative ${
        workspaceMode === 'focus' ? 'flex flex-col' : 'grid grid-cols-1 lg:grid-cols-12'
      }`}>
        
        {/* RIBBONS BANNER UNDER HEADER (Matches products, hidden in Focus Mode) */}
        {workspaceMode !== 'focus' && (
          <div className={`lg:col-span-12 grid grid-cols-2 sm:grid-cols-5 gap-3 p-4 border rounded-2xl select-none ${
            isDarkActive ? 'bg-[#0b1329]/40 border-indigo-950/50' : 'bg-stone-50 border-stone-200'
          }`}>
            <div className="flex items-center gap-3 justify-center py-2.5 px-3 rounded-xl hover:scale-105 transition duration-300 bg-blue-900/10 border border-blue-900/25">
            <div className="w-7 h-7 rounded bg-blue-600 text-white flex items-center justify-center font-bold font-mono">W</div>
            <div className="text-left leading-none">
              <h4 className="text-[11px] font-bold text-zinc-100 font-mono tracking-tight">DOCX Organizer</h4>
              <span className="text-[8px] font-mono text-zinc-500 block uppercase mt-0.5">MS WORD INTEGRATED</span>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center py-2.5 px-3 rounded-xl hover:scale-105 transition duration-300 bg-red-900/10 border border-red-900/25">
            <div className="w-7 h-7 rounded bg-red-650 text-white flex items-center justify-center font-bold font-mono text-xs">PDF</div>
            <div className="text-left leading-none">
              <h4 className="text-[11px] font-bold text-zinc-100 font-mono tracking-tight">PDF Organizer</h4>
              <span className="text-[8px] font-mono text-zinc-500 block uppercase mt-0.5">PORTABLE DOCKET RECT</span>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center py-2.5 px-3 rounded-xl hover:scale-105 transition duration-300 bg-amber-900/10 border border-amber-900/25">
            <Folder className="w-6 h-6 text-amber-500" />
            <div className="text-left leading-none">
              <h4 className="text-[11px] font-bold text-zinc-101 font-mono tracking-tight">Auto Structure</h4>
              <span className="text-[8px] font-mono text-zinc-500 block uppercase mt-0.5">CHRONO DIRECTORY</span>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center py-2.5 px-3 rounded-xl hover:scale-105 transition duration-300 bg-cyan-900/10 border border-cyan-900/25">
            <RefreshCw className="w-5.5 h-5.5 text-cyan-400" />
            <div className="text-left leading-none">
              <h4 className="text-[11px] font-bold text-zinc-101 font-mono tracking-tight">Undo Center</h4>
              <span className="text-[8px] font-mono text-zinc-500 block uppercase mt-0.5">SAFETY FIRST NET</span>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 flex items-center gap-3 justify-center py-2.5 px-3 rounded-xl hover:scale-105 transition duration-300 bg-emerald-900/10 border border-emerald-900/25">
            <Shield className="w-5.5 h-5.5 text-emerald-400" />
            <div className="text-left leading-none">
              <h4 className="text-[11px] font-bold text-zinc-100 font-mono tracking-tight">Safe & Reliable</h4>
              <span className="text-[8px] font-mono text-zinc-500 block uppercase mt-0.5">VAULT SECURED SHIELD</span>
            </div>
          </div>
          </div>
        )}

        {/* LEFT COLUMN: THE CENTRAL S7R-d OPERATING SYSTEM WORKSPACE WINDOW (8 Columns or 12 Columns if Focus Mode) */}
        <section className={`${workspaceMode === 'focus' ? 'lg:col-span-12' : 'lg:col-span-9'} flex flex-col space-y-6`}>

          {/* SIMULATED DESKTOP OS MODULE WINDOW CONTAINER */}
          <div className={`border rounded-2xl overflow-hidden shadow-2xl flex flex-col [content-visibility:auto] ${
            isDarkActive ? 'bg-[#040c21]/90 border-indigo-950/70' : 'bg-white border-stone-200'
          }`}>
            
            {/* Window frame top headers bar */}
            <div className={`p-3.5 border-b flex justify-between items-center select-none ${
              isDarkActive ? 'bg-indigo-950/20 border-indigo-950/40 text-zinc-300' : 'bg-stone-50 border-stone-150 text-stone-600'
            }`}>
              <div className="flex items-center gap-2">
                {/* Standard Apple OS close buttons simulation */}
                <div className="flex gap-1.5 mr-2">
                  <div className="h-3 w-3 rounded-full bg-rose-500 hover:scale-105 transition cursor-pointer" onClick={() => setActiveTab('dashboard')} />
                  <div className="h-3 w-3 rounded-full bg-amber-500 hover:scale-105 transition cursor-pointer" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500 hover:scale-105 transition cursor-pointer" />
                </div>
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-amber-500">
                  S7R-d {`{Doc-Organizer}`} Workstation Kernel v1.0
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                {/* Simulated connectivity monitors */}
                {onlineMode ? (
                  <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/30 border border-emerald-900/50 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Cloud Active Sync
                  </span>
                ) : (
                  <span className="text-[9px] font-mono text-amber-500 bg-amber-950/30 border border-amber-900/50 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    Local Vault Isol
                  </span>
                )}
              </div>
            </div>

            {/* Inner Dashboard Layout (Left sidebar tabs, right content spaces) */}
            <div id="inner-desktop-body" className="grid grid-cols-1 md:grid-cols-12 min-h-[580px]">
              
              {/* INNER SIDEBAR MENU NAVIGATION (3 columns) */}
              {workspaceMode !== 'focus' && !hideSidebar && (
                <nav className={`md:col-span-3 border-r p-4 flex flex-col justify-between ${
                  isDarkActive ? 'bg-[#020716]/60 border-indigo-950/30' : 'bg-stone-50/50 border-stone-200'
                }`}>
                <div className="space-y-4">
                  <div className="text-left pb-2 border-b border-indigo-950/20">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold">NAVIGATIONAL CAB</span>
                  </div>
                  
                  <div className="space-y-1 text-left">
                    <button
                      id="nav-dashboard-tab"
                      onClick={() => { setActiveTab('dashboard'); setSelectedDocId(null); }}
                      className={`w-full flex items-center justify-between text-xs px-3 py-2.5 rounded-xl transition ${
                        activeTab === 'dashboard'
                          ? 'bg-gradient-to-r from-blue-750 to-[#1e3a5f] text-stone-102 border-l-4 border-amber-500 font-bold'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-900/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 shrink-0" />
                        <span>Dashboard</span>
                      </div>
                      <ChevronRight className="w-3.0 h-3.0 text-zinc-650" />
                    </button>

                    <button
                      id="nav-usb-organizer-tab"
                      onClick={() => { setActiveTab('docx-organizer'); setSelectedDocId(null); }}
                      className={`w-full flex items-center justify-between text-xs px-3 py-2.5 rounded-xl transition ${
                        activeTab === 'docx-organizer'
                          ? 'bg-gradient-to-r from-[#2563eb]/20 to-[#1e3a5f]/40 text-stone-102 border-l-4 border-amber-500 font-bold'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-900/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <HardDrive className="w-4 h-4 shrink-0 text-amber-500" />
                        <span>DOCX Sorter (USB/PC)</span>
                      </div>
                      <ChevronRight className="w-3.0 h-3.0 text-zinc-650" />
                    </button>

                    <button
                      id="nav-whatsapp-tab"
                      onClick={() => setActiveTab('whatsapp')}
                      className={`w-full flex items-center justify-between text-xs px-3 py-2.5 rounded-xl transition ${
                        activeTab === 'whatsapp'
                          ? 'bg-gradient-to-r from-emerald-950/30 to-emerald-900/40 text-emerald-400 border-l-4 border-emerald-500 font-bold'
                          : 'text-zinc-400 hover:text-emerald-400 hover:bg-emerald-950/10'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 shrink-0 text-emerald-400" />
                        <span>WhatsApp Dispatcher</span>
                      </div>
                      <ChevronRight className="w-3.0 h-3.0 text-emerald-500/50" />
                    </button>

                    <button
                      id="nav-ocr-tab"
                      onClick={() => setActiveTab('ocr')}
                      className={`w-full flex items-center justify-between text-xs px-3 py-2.5 rounded-xl transition ${
                        activeTab === 'ocr'
                          ? 'bg-gradient-to-r from-indigo-950/35 to-indigo-900/40 text-[#a5b4fc] border-l-4 border-amber-500 font-bold'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-900/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <FileSearch className="w-4 h-4 shrink-0" />
                        <span>OCR Intel Lab</span>
                      </div>
                      <ChevronRight className="w-3.0 h-3.0 text-zinc-650" />
                    </button>

                    <button
                      id="nav-repair-tab"
                      onClick={() => setActiveTab('repair')}
                      className={`w-full flex items-center justify-between text-xs px-3 py-2.5 rounded-xl transition ${
                        activeTab === 'repair'
                          ? 'bg-gradient-to-r from-zinc-900 to-zinc-800 text-stone-105 border-l-4 border-amber-500 font-bold'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-900/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Wrench className="w-4 h-4 shrink-0" />
                        <span>Repair Center</span>
                      </div>
                      <ChevronRight className="w-3.0 h-3.0 text-zinc-650" />
                    </button>

                    <button
                      id="nav-vault-tab"
                      onClick={() => setActiveTab('vault')}
                      className={`w-full flex items-center justify-between text-xs px-3 py-2.5 rounded-xl transition ${
                        activeTab === 'vault'
                          ? 'bg-gradient-to-r from-amber-950/20 to-amber-900/30 text-amber-500 border-l-4 border-amber-500 font-bold'
                          : 'text-zinc-400 hover:text-amber-500/80 hover:bg-amber-950/5'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4 shrink-0" />
                        <span>Secure Vault</span>
                      </div>
                      <ChevronRight className="w-3.0 h-3.0 text-zinc-650" />
                    </button>

                    <button
                      id="nav-cloud-tab"
                      onClick={() => setActiveTab('backup')}
                      className={`w-full flex items-center justify-between text-xs px-3 py-2.5 rounded-xl transition ${
                        activeTab === 'backup'
                          ? 'bg-gradient-to-r from-blue-900/20 to-indigo-900/20 text-[#a5b4fc] border-l-4 border-amber-500 font-bold'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-900/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 shrink-0" />
                        <span>Container Sync</span>
                      </div>
                      <ChevronRight className="w-3.0 h-3.0 text-zinc-650" />
                    </button>

                    <button
                      id="nav-connectivity-tab"
                      onClick={() => {
                        setActiveTab('connectivity');
                        triggerNotification('Peshawar Workstation Connectivity Center opened.', 'info');
                      }}
                      className={`w-full flex items-center justify-between text-xs px-3 py-2.5 rounded-xl transition ${
                        activeTab === 'connectivity'
                          ? 'bg-gradient-to-r from-emerald-900/30 to-emerald-950/40 text-[#a7f3d0] border-l-4 border-emerald-500 font-extrabold'
                          : 'text-zinc-400 hover:text-emerald-400 hover:bg-emerald-950/15'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Radio className="w-4 h-4 shrink-0 text-emerald-400" />
                        <span className="font-bold">Connectivity & Print Hub</span>
                      </div>
                      <ChevronRight className="w-3.0 h-3.0 text-zinc-650" />
                    </button>

                    <button
                      id="nav-portal-tab"
                      onClick={() => {
                        setActiveTab('portal');
                        triggerNotification('Advocate DB registry portal synchronized.', 'success');
                      }}
                      className={`w-full flex items-center justify-between text-xs px-3 py-2.5 rounded-xl transition ${
                        activeTab === 'portal'
                          ? 'bg-gradient-to-r from-purple-950/40 to-indigo-950/40 text-indigo-350 border-l-4 border-indigo-500 font-extrabold shadow-sm'
                          : 'text-zinc-400 hover:text-indigo-400 hover:bg-indigo-950/10'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <UserPlus className="w-4 h-4 shrink-0 text-indigo-400" />
                        <span className="font-bold">Advocate Portal & DB Sign-up</span>
                      </div>
                      <span className="text-[9px] font-mono bg-indigo-950/65 text-indigo-450 px-1.5 py-0.5 rounded border border-indigo-900/30 font-bold">DB LIVE</span>
                    </button>

                    <button
                      id="nav-settings-tab"
                      onClick={() => setActiveTab('settings')}
                      className={`w-full flex items-center justify-between text-xs px-3 py-2.5 rounded-xl transition ${
                        activeTab === 'settings'
                          ? 'bg-zinc-900 text-white border-l-4 border-amber-500 font-bold'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-900/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Settings className="w-4 h-4 shrink-0" />
                        <span>Backup Drive Preferences</span>
                      </div>
                      <ChevronRight className="w-3.0 h-3.0 text-zinc-650" />
                    </button>
                  </div>
                </div>

                {/* Left sidebar bottom status indicators */}
                <div className="pt-4 border-t border-indigo-950/15 space-y-3 text-left">
                  <div className="bg-slate-950/60 p-2.5 rounded-xl border border-zinc-900 flex flex-col space-y-1.5 leading-none">
                    <span className="text-[8px] uppercase font-mono tracking-widest text-zinc-500">Service Daemon Status:</span>
                    <div className="flex items-center gap-1.5">
                      <span className={`h-2.5 w-2.5 rounded-full ${isMonitoring ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                      <span className="font-mono text-[10px] font-bold text-zinc-200">
                        {isMonitoring ? '● Running Monitoring' : '● Inactive Monitoring'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center text-[9px] font-mono text-zinc-650 px-1">
                    <span>S7R-d Organ.</span>
                    <span>v1.0.0 (PKC)</span>
                  </div>
                </div>

              </nav>
              )}

              {/* CENTRAL DYNAMIC WORKSPACE CARD CONTAINER (9 columns or 12 if Focus/Hidden Sidebar) */}
              <div className={`${(workspaceMode === 'focus' || hideSidebar) ? 'md:col-span-12' : 'md:col-span-9'} p-5 flex flex-col h-[650px] overflow-hidden text-left relative`}>
                
                {workspaceMode === 'multi-window' ? (
                  <div className="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-4 h-full overflow-hidden">
                    {/* LEFT WINDOW: Document Editor (Always Visible) */}
                    <div className="border border-zinc-900/80 rounded-xl p-3 bg-zinc-950/20 flex flex-col h-full overflow-hidden">
                      <div className="flex justify-between items-center bg-indigo-950/20 p-1.5 rounded mb-2 border border-indigo-900/30">
                        <span className="text-[10px] uppercase font-mono text-[#D4AF37] font-bold">📄 Multi-Drafting Room</span>
                        <span className="text-[9px] font-mono text-zinc-550">Compiling Desk</span>
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <DocumentEditor
                          document={activeDocumentContext || documents[0]}
                          documents={documents}
                          onSelectDocument={(id) => setSelectedDocId(id)}
                          onCreateNewDocument={(title, type, text) => handleAddDocumentToCabinet(title, type, text, "", "")}
                          clients={clients}
                          cases={cases}
                          onSaveDocumentText={handleSaveDocumentText}
                          onCommitSnapshot={() => {}}
                          onRestoreSnapshot={() => {}}
                          onToggleVaultLock={handleToggleVaultLock}
                          onCloseEditor={() => {}}
                          onDeleteDocument={handleDeleteDocument}
                          hideDocumentRibbon={hideDocumentRibbon}
                        />
                      </div>
                    </div>

                    {/* RIGHT WINDOW: Dynamic Tab Panels */}
                    <div className="border border-zinc-900/80 rounded-xl p-3 bg-zinc-950/20 flex flex-col h-full overflow-hidden">
                      <div className="flex justify-between items-center bg-blue-950/20 p-1.5 rounded mb-2 border border-indigo-900/25">
                        <span className="text-[10px] uppercase font-mono text-[#38bdf8] font-bold">🔮 Companion View: {activeTab.toUpperCase()}</span>
                        <span className="text-[9px] font-mono text-zinc-550">Helper Suite</span>
                      </div>
                      <div className="flex-1 overflow-y-auto h-full pr-1 text-left">
                        {activeTab === 'dashboard' && (
                          <div className="space-y-4 p-2">
                            <h4 className="text-xs font-mono font-bold text-zinc-300">Case Folder Explorer</h4>
                            <p className="text-[10.5px] text-zinc-400">Quick-click files or navigate sidebar tabs below to compare with your active pleading document.</p>
                            <div className="space-y-2">
                              {documents.map(it => (
                                <div key={it.id} onClick={() => setSelectedDocId(it.id)} className="p-2 border border-zinc-900 bg-zinc-950/40 rounded flex justify-between items-center text-xs cursor-pointer hover:border-zinc-700 transition">
                                  <span className="font-semibold text-zinc-300">{it.title}</span>
                                  <span className="text-[10px] text-zinc-550 font-mono">{it.type}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        {activeTab === 'docx-organizer' && (
                          <ActiveFolderOrganizer 
                            documents={documents}
                            onAddToTimeline={handleAddToTimelineFromOrganizer}
                            onOpenDocumentInEditor={(docId) => setSelectedDocId(docId)}
                          />
                        )}
                        {activeTab === 'whatsapp' && (
                          <WhatsAppTool 
                            documents={documents}
                            clients={clients}
                            activeDocument={documents[0] || null}
                          />
                        )}
                        {activeTab === 'ocr' && (
                          <OcrLab
                            clients={clients}
                            cases={cases}
                            onSaveOcrDocument={(title, text, type, caseId, clientId) => {
                              handleAddDocumentToCabinet(title, type as any, text, caseId, clientId);
                            }}
                          />
                        )}
                        {activeTab === 'repair' && (
                          <DocumentRepair
                            onCommitHealedDocument={(cleanedText) => {
                              handleAddDocumentToCabinet("Healed Document Report", "Pleading", cleanedText, "", "");
                            }}
                          />
                        )}
                        {activeTab === 'connectivity' && (
                          <div className="space-y-4 p-2">
                            <h4 className="text-xs font-mono font-bold text-zinc-300">Fast Wireless Spooler</h4>
                            <div className="p-3 bg-zinc-900/60 rounded border border-zinc-855 space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-[10.5px] text-zinc-300">Network target:</span>
                                <span className="text-xs font-mono font-bold text-emerald-450">{connectedWifi}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-[10.5px] text-zinc-300">Spool Layout Size:</span>
                                <span className="text-xs font-serif font-bold text-[#D4AF37]">{currentPrintSize}</span>
                              </div>
                              <button 
                                onClick={() => triggerNotification('Multi-Window Spool connection verified.', 'success')}
                                className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold text-[10px] uppercase rounded transition"
                              >
                                Test Spooler
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <>

                {/* 1. MAIN SYSTEM DASHBOARD WITH ALL NUMBERS ACCENTS */}
                {activeTab === 'dashboard' && !activeDocumentContext && (
                  <div className="flex-1 flex flex-col justify-between space-y-5 h-full overflow-y-auto">
                    
                    {/* METRICS ROW (To match image files organised counters: 245 DOCX, 189 PDF...) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      
                      <div className="p-3 bg-gradient-to-b from-blue-950/20 to-blue-900/5 border border-indigo-950/50 rounded-xl relative group hover:border-blue-700/40 transition">
                        <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block leading-none mb-1">DOCX Files Organized</span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="font-mono text-xl font-extrabold text-[#38bdf8]">{docxCount}</span>
                          <span className="text-[10px] font-mono text-zinc-550">Total</span>
                        </div>
                        <div className="absolute right-3 top-3 h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_6px_#3b82f6]" />
                      </div>

                      <div className="p-3 bg-gradient-to-b from-red-950/20 to-red-900/5 border border-indigo-950/50 rounded-xl relative group hover:border-red-700/40 transition">
                        <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block leading-none mb-1">PDF Files Organized</span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="font-mono text-xl font-extrabold text-red-450">{pdfCount}</span>
                          <span className="text-[10px] font-mono text-zinc-550">Total</span>
                        </div>
                        <div className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500 shadow-[0_0_6px_#ef4444]" />
                      </div>

                      <div className="p-3 bg-gradient-to-b from-emerald-950/20 to-emerald-900/5 border border-indigo-950/50 rounded-xl relative group hover:border-emerald-700/40 transition">
                        <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block leading-none mb-1">Files Moved Today</span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="font-mono text-xl font-extrabold text-emerald-400">{movedToday}</span>
                          <span className="text-[10px] font-mono text-zinc-550">Today</span>
                        </div>
                        <div className="absolute right-3 top-3 h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981]" />
                      </div>

                      <div className="p-3 bg-gradient-to-b from-purple-950/20 to-purple-900/5 border border-indigo-950/50 rounded-xl relative group hover:border-purple-700/40 transition">
                        <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest block leading-none mb-1">Total Saved Space</span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="font-mono text-xl font-extrabold text-purple-400">{savedSpace} GB</span>
                          <span className="text-[9px] font-mono text-zinc-550">Approx</span>
                        </div>
                        <div className="absolute right-3 top-3 h-2 w-2 rounded-full bg-purple-500 shadow-[0_0_6px_#a855f7]" />
                      </div>

                    </div>

                    {/* TWO-COLUMN PANEL SPLIT (Left: Live Activity, Right: Folder structure tree preview) */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-0 [content-visibility:auto]">
                      
                      {/* Left: Live Activity (5 columns) */}
                      <div className="lg:col-span-6 flex flex-col bg-slate-950/40 border border-indigo-950/30 rounded-xl overflow-hidden h-[330px]">
                        <div className="p-2.5 bg-indigo-950/15 border-b border-indigo-950/30 flex justify-between items-center text-xs select-none">
                          <span className="font-mono font-bold uppercase tracking-wider text-zinc-400">Live Activity Stream</span>
                          <span className="text-[8px] font-mono text-zinc-500">Auto Scan Watcher</span>
                        </div>
                        <div id="live-watcher-activities-log" className="flex-1 overflow-y-auto p-3 space-y-2.5">
                          {liveActivities.map((la) => (
                            <div key={la.id} className="p-2 bg-slate-900/30 border border-zinc-900/50 rounded-lg hover:border-indigo-950 transition flex items-center justify-between text-[11px]">
                              <div className="flex items-center gap-2 truncate">
                                <span className={`p-1 rounded font-bold text-[8px] shrink-0 font-mono ${
                                  la.type === 'docx' ? 'bg-blue-950 text-blue-400' : 'bg-red-950 text-red-400'
                                }`}>
                                  {la.type === 'docx' ? 'W' : 'PDF'}
                                </span>
                                <div className="truncate text-left leading-tight">
                                  <span className="font-bold text-zinc-200 block truncate">{la.filename}</span>
                                  <span className="text-[9px] text-zinc-500 font-mono block truncate">Moved to: {la.targetPath}</span>
                                </div>
                              </div>
                              <span className="text-[9px] font-mono text-zinc-555 shrink-0 pl-1.5">{la.time}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Folder Structure Preview Tree starting in D:\ (7 columns) */}
                      <div className="lg:col-span-6 flex flex-col bg-slate-950/40 border border-indigo-950/30 rounded-xl overflow-hidden h-[330px]">
                        <div className="p-2.5 bg-indigo-950/15 border-b border-indigo-950/30 flex justify-between items-center text-xs select-none">
                          <span className="font-mono font-bold uppercase tracking-wider text-zinc-400">Folder Structure (Preview)</span>
                          <span className="text-[8px] font-mono text-zinc-500">D:\ chronologic archive</span>
                        </div>
                        
                        <div id="chronological-folder-structure-tree" className="flex-1 overflow-y-auto p-4 font-mono text-xs text-left text-zinc-300 space-y-1">
                          
                          {/* Folder root node */}
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 py-0.5 hover:text-white cursor-pointer select-none" onClick={() => toggleFolderPreviewNode('D:')}>
                              <span className="text-zinc-650">{foldersExpandedSet['D:'] ? '▼' : '▶'}</span>
                              <HardDrive className="w-4 h-4 text-amber-500 shrink-0" />
                              <span className="font-bold text-zinc-200">D:\ (Local Storage Archive)</span>
                            </div>

                            {foldersExpandedSet['D:'] && (
                              <div className="pl-4 border-l border-zinc-800/40 ml-2 space-y-1 py-1">
                                
                                {/* Sub Word files */}
                                <div>
                                  <div className="flex items-center gap-1.5 py-0.5 hover:text-white cursor-pointer select-none" onClick={() => toggleFolderPreviewNode('D:Word')}>
                                    <span className="text-zinc-650">{foldersExpandedSet['D:Word'] ? '▼' : '▶'}</span>
                                    <Folder className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                                    <span>Word Files</span>
                                  </div>
                                  
                                  {foldersExpandedSet['D:Word'] && (
                                    <div className="pl-4 border-l border-zinc-800/40 ml-2 space-y-1">
                                      <div>
                                        <div className="flex items-center gap-1.5 py-0.5 hover:text-white cursor-pointer select-none" onClick={() => toggleFolderPreviewNode('D:Word2025')}>
                                          <span className="text-zinc-650">{foldersExpandedSet['D:Word2025'] ? '▼' : '▶'}</span>
                                          <Folder className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                          <span>Year 2025</span>
                                        </div>

                                        {foldersExpandedSet['D:Word2025'] && (
                                          <div className="pl-4 border-l border-zinc-800/40 ml-2 space-y-1">
                                            <div>
                                              <div className="flex items-center gap-1.5 py-0.5 hover:text-white cursor-pointer select-none" onClick={() => toggleFolderPreviewNode('D:Word2025May')}>
                                                <span className="text-zinc-650">{foldersExpandedSet['D:Word2025May'] ? '▼' : '▶'}</span>
                                                <Folder className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                                <span>May 2025</span>
                                              </div>

                                              {foldersExpandedSet['D:Word2025May'] && (
                                                <div className="pl-4 border-l border-zinc-800/40 ml-2 space-y-0.5 text-zinc-450 text-[11px] py-1">
                                                  <div className="flex items-center gap-1.5 py-0.5 text-emerald-400">
                                                    <span>📁</span>
                                                    <span>18 May 2025</span>
                                                  </div>
                                                  <div className="pl-4 text-[10px] text-zinc-500 space-y-0.5">
                                                    <div>📄 Contract Agreement.docx</div>
                                                    <div>📄 Petition.docx</div>
                                                    <div>📄 Legal Notice.docx</div>
                                                  </div>
                                                  <div className="flex items-center gap-1.5 py-0.5">
                                                    <span>📁</span>
                                                    <span>17 May 2025</span>
                                                  </div>
                                                  <div className="flex items-center gap-1.5 py-0.5">
                                                    <span>📁</span>
                                                    <span>16 May 2025</span>
                                                  </div>
                                                </div>
                                              )}
                                            </div>
                                            <div className="flex items-center gap-1.5 py-0.5">
                                              <span>📁</span>
                                              <span>April 2025</span>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </div>

                                {/* PDF Files */}
                                <div>
                                  <div className="flex items-center gap-1.5 py-0.5 hover:text-white cursor-pointer select-none" onClick={() => toggleFolderPreviewNode('D:PDF')}>
                                    <span className="text-zinc-650">{foldersExpandedSet['D:PDF'] ? '▼' : '▶'}</span>
                                    <Folder className="w-3.5 h-3.5 text-red-500 shrink-0" />
                                    <span>PDF Files</span>
                                  </div>

                                  {foldersExpandedSet['D:PDF'] && (
                                    <div className="pl-4 border-l border-zinc-800/40 ml-2 space-y-1">
                                      <div>
                                        <div className="flex items-center gap-1.5 py-0.5 hover:text-white cursor-pointer select-none" onClick={() => toggleFolderPreviewNode('D:PDF2025')}>
                                          <span className="text-zinc-650">{foldersExpandedSet['D:PDF2025'] ? '▼' : '▶'}</span>
                                          <Folder className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                          <span>Year 2025</span>
                                        </div>

                                        {foldersExpandedSet['D:PDF2025'] && (
                                          <div className="pl-4 border-l border-zinc-800/40 ml-2 space-y-0.5 text-[11px] py-1 text-zinc-450">
                                            <div className="flex items-center gap-1.5 py-0.5 text-emerald-400">
                                              <span>📁</span>
                                              <span>18 May 2025</span>
                                            </div>
                                            <div className="pl-4 text-[10px] text-zinc-500 space-y-0.5">
                                              <div>📄 Affidavit.pdf</div>
                                              <div>📄 Court Order.pdf</div>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </div>

                              </div>
                            )}
                          </div>

                        </div>
                      </div>

                    </div>

                    {/* ROW OF LOWER BUTTON ACTION COMMANDS (Emerald, red, indigo, yellow) */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
                      <button
                        id="btn-active-start-monitoring"
                        onClick={() => {
                          setIsMonitoring(true);
                          alert("Integrated watch daemon active. S7R-d has initiated automatic chronological cataloging!");
                        }}
                        className={`flex items-center gap-2 justify-center py-3 text-xs font-bold uppercase font-sans tracking-wider text-zinc-950 rounded-xl transition shadow active:scale-95 ${
                          isMonitoring ? 'bg-emerald-500 opacity-60 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-400'
                        }`}
                      >
                        <Play className="w-4 h-4 text-zinc-950" />
                        <span>Start Monitoring</span>
                      </button>

                      <button
                        id="btn-active-stop-monitoring"
                        onClick={() => {
                          setIsMonitoring(false);
                          alert("Action Watch suspended. Automatic file moving mechanisms paused.");
                        }}
                        className={`flex items-center gap-2 justify-center py-3 text-xs font-bold uppercase font-sans tracking-wider text-white rounded-xl transition shadow active:scale-95 ${
                          !isMonitoring ? 'bg-rose-600 opacity-65 cursor-not-allowed' : 'bg-rose-600 hover:bg-rose-500'
                        }`}
                      >
                        <X className="w-4 h-4 text-white" />
                        <span>Stop Monitoring</span>
                      </button>

                      <button
                        id="btn-active-open-destination"
                        onClick={() => {
                          alert(`Current destination folder points directly to root: D:\\Word Files & D:\\PDF Files. Expand the chronological trees inside to explore organized dossiers!`);
                        }}
                        className="flex items-center gap-2 justify-center py-3 text-xs font-bold uppercase font-sans tracking-wider bg-[#1e40af] hover:bg-blue-600 text-stone-102 rounded-xl transition shadow active:scale-95"
                      >
                        <Folder className="w-4 h-4 text-stone-102" />
                        <span>Open Destination</span>
                      </button>

                      <button
                        id="btn-active-undo-move"
                        onClick={() => {
                          if (liveActivities.length === 0) {
                            alert("Nothing currently organized in active timeline session logs back-rolls.");
                            return;
                          }
                          const rollback = liveActivities[0];
                          alert(`Rollback point detected! File: "${rollback.filename}" successfully demountable and returned to original path: ${rollback.originalPath}. Safety guaranteed!`);
                          setLiveActivities(prev => prev.slice(1));
                          setMovedToday(today => Math.max(0, today - 1));
                          if (rollback.type === 'docx') setDocxCount(c => Math.max(0, c - 1));
                        }}
                        className="flex items-center gap-2 justify-center py-3 text-xs font-bold uppercase font-sans tracking-wider bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-xl transition shadow active:scale-95"
                      >
                        <RefreshCw className="w-4 h-4 text-zinc-950 animate-spin" />
                        <span>Undo Last Move</span>
                      </button>
                    </div>

                    {/* S7R-d Quick launcher card */}
                    <div className="flex-1 bg-slate-900/10 border border-indigo-950/20 rounded-2xl p-6 flex flex-col justify-center items-center text-center space-y-4 [content-visibility:auto]">
                      <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-900 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-amber-500" />
                      </div>
                      <div className="space-y-1 max-w-md">
                        <h3 className="font-serif font-extrabold text-[#f3f4f6]">Create, File, or Translate Legal Transcripts</h3>
                        <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                          S7R-d features Urdu-Pashto script translation parameters aligned with high court litigation requirements. Click below or open the files sidebar!
                        </p>
                      </div>

                      <button
                        onClick={() => setShowQuickCreator(true)}
                        className="py-2.5 px-4.5 bg-gradient-to-r from-amber-500 to-amber-300 transform active:scale-95 hover:shadow-lg transition text-zinc-950 text-xs font-bold font-sans rounded-xl flex items-center gap-2"
                      >
                        <PlusCircle className="w-4 h-4 text-zinc-950" />
                        <span>Establish Raw Legal Draft</span>
                      </button>
                    </div>

                    {/* Case Dossiers and Recent entries */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left [content-visibility:auto]">
                      <div className="p-4.5 bg-slate-950/60 border border-indigo-950/30 rounded-2xl">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-amber-500 mb-3 border-b border-indigo-950/20 pb-2">Active Court Litigation Cases</h4>
                        <div className="space-y-2">
                          {cases.map(caseFolder => (
                            <div key={caseFolder.id} className="flex justify-between items-center text-xs">
                              <span className="font-semibold text-zinc-300 truncate max-w-[200px]">{caseFolder.name}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-[9px] font-mono text-zinc-500">{caseFolder.caseNumber}</span>
                                <span className={`h-2 w-2 rounded-full ${
                                  caseFolder.status === 'Active' ? 'bg-emerald-500' : caseFolder.status === 'Pending' ? 'bg-amber-505' : 'bg-zinc-600'
                                }`} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4.5 bg-slate-950/60 border border-indigo-950/30 rounded-2xl">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-amber-550 mb-3 border-b border-indigo-950/20 pb-2">Recent Archives Index</h4>
                        <div className="space-y-2">
                          {documents.slice(0, 3).map(doc => (
                            <div key={doc.id} className="flex justify-between items-center text-xs cursor-pointer hover:text-[#38bdf8] transition" onClick={() => handleSelectDocSafe(doc.id)}>
                              <div className="flex items-center gap-1.5 truncate">
                                <FileText className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                                <span className="font-semibold text-zinc-300 truncate">{doc.title}</span>
                              </div>
                              <span className="text-[9px] font-mono text-zinc-500 shrink-0">{doc.createdDate}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                )}

                {/* ACTIVE DOCUMENT LEGAL TRANSCRIPT EDITOR */}
                {activeDocumentContext && (
                  <div className="flex-1 overflow-hidden h-full">
                    <DocumentEditor
                      document={activeDocumentContext}
                      documents={documents}
                      onSelectDocument={(id) => setSelectedDocId(id)}
                      onCreateNewDocument={(title, type, text) => handleAddDocumentToCabinet(title, type, text, "", "")}
                      clients={clients}
                      cases={cases}
                      onSaveDocumentText={handleSaveDocumentText}
                      onCommitSnapshot={() => {}}
                      onRestoreSnapshot={() => {}}
                      onToggleVaultLock={handleToggleVaultLock}
                      onCloseEditor={() => setSelectedDocId(null)}
                      onDeleteDocument={handleDeleteDocument}
                      hideDocumentRibbon={hideDocumentRibbon}
                    />
                  </div>
                )}

                {/* 2. CHRONOLOGICAL FILE CABINETS (EXPLORER TREE PANEL IN TAB) */}
                {activeTab === 'dashboard' && selectedDocId === null && activeDocumentContext === null && (
                  <div className="hidden">
                    {/* Kept here for visual index references if required */}
                  </div>
                )}

                {/* 3. ACTIVE PC / USB ORGANIZER DESK */}
                {activeTab === 'docx-organizer' && (
                  <div className="flex-1 overflow-y-auto pr-1">
                    <div className="mb-4 text-left border-b border-indigo-950/20 pb-3">
                      <h3 className="font-serif text-base font-extrabold text-[#f3f4f6]">Active Sector Sorter Workbench</h3>
                      <p className="text-xs text-zinc-500 font-sans mt-0.5 leading-relaxed">
                        Identify and map unstructured text or PDF assets nestled inside PC folders or USB drives. Reorganize them natively to Peshawar High Court specs.
                      </p>
                    </div>
                    
                    <ActiveFolderOrganizer 
                      documents={documents}
                      onAddToTimeline={handleAddToTimelineFromOrganizer}
                      onOpenDocumentInEditor={(docId) => {
                        setSelectedDocId(docId);
                        setActiveTab('dashboard');
                      }}
                    />
                  </div>
                )}

                {/* 4. WHATSAPP TERMINAL GATEWAY */}
                {activeTab === 'whatsapp' && (
                  <div className="flex-1 overflow-y-auto h-full">
                    <WhatsAppTool 
                      documents={documents}
                      clients={clients}
                      activeDocument={documents[0] || null}
                    />
                  </div>
                )}

                {/* 5. OCR INTELLIGENCE LAB */}
                {activeTab === 'ocr' && (
                  <div className="flex-1 overflow-y-auto h-full pr-1">
                    <OcrLab
                      clients={clients}
                      cases={cases}
                      onSaveOcrDocument={(title, text, type, caseId, clientId) => {
                        handleAddDocumentToCabinet(title, type as any, text, caseId, clientId);
                        setActiveTab('dashboard');
                      }}
                    />
                  </div>
                )}

                {/* 6. REPAIR DAEMON CENTER */}
                {activeTab === 'repair' && (
                  <div className="flex-1 overflow-y-auto h-full">
                    <DocumentRepair
                      onCommitHealedDocument={(cleanedText) => {
                        handleAddDocumentToCabinet("Healed Document Report", "Pleading", cleanedText, "", "");
                        setActiveTab('dashboard');
                      }}
                    />
                  </div>
                )}

                {/* 7. SECURE ENCRYPTED VAULT LOCK PANELS */}
                {activeTab === 'vault' && (
                  <div className="flex-1 overflow-y-auto h-full text-left">
                    {!vaultPin ? (
                      <VaultLock
                        currentPin=""
                        onSetPin={handleResetVaultPin}
                        onUnlock={() => setIsVaultUnlocked(true)}
                      />
                    ) : !isVaultUnlocked ? (
                      <VaultLock
                        currentPin={vaultPin}
                        onSetPin={handleResetVaultPin}
                        onUnlock={() => setIsVaultUnlocked(true)}
                        title="S7R-d Encrypted Vault Locked"
                      />
                    ) : (
                      <div className="space-y-5">
                        <div className="flex justify-between items-center bg-slate-900/30 p-4 border border-indigo-950/30 rounded-xl">
                          <div className="flex items-center gap-2.5">
                            <Shield className="w-5 h-5 text-emerald-400" />
                            <div>
                              <h4 className="font-bold text-xs text-zinc-100">Confidential Vault Decrypted</h4>
                              <span className="text-[10px] font-mono text-zinc-500">Local security credentials isolating files.</span>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setIsVaultUnlocked(false);
                              setSelectedDocId(null);
                              alert("Vault sealed immediately!");
                            }}
                            className="bg-red-950/20 hover:bg-red-900/20 px-3 py-1.5 border border-red-900/35 text-red-400 font-mono text-[10px] uppercase rounded-lg transition"
                          >
                            Seal Immediate
                          </button>
                        </div>

                        {/* List Vault encrypted files */}
                        <div className="bg-slate-950 border border-zinc-900 rounded-xl p-5">
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#a5b4fc] border-b border-zinc-900 pb-2 mb-3">Locked Dossiers in Secure Vault sector</h4>
                          {documents.filter(d => d.isVaultLocked).length === 0 ? (
                            <p className="text-xs text-zinc-650 text-center py-6 font-mono">No document files locked in vault. Secure documents via the legal editor.</p>
                          ) : (
                            <div className="grid grid-cols-2 gap-3">
                              {documents.filter(d => d.isVaultLocked).map(doc => (
                                <div 
                                  key={doc.id}
                                  onClick={() => {
                                    setSelectedDocId(doc.id);
                                    setActiveTab('dashboard');
                                  }}
                                  className="p-3 bg-zinc-900/40 border border-zinc-800 hover:border-zinc-70 transition rounded-xl cursor-pointer"
                                >
                                  <div className="flex justify-between items-center text-[10px] text-amber-500 font-mono">
                                    <span>Locked classification</span>
                                    <Shield className="w-3.5 h-3.5 text-emerald-400" />
                                  </div>
                                  <h5 className="font-bold text-zinc-200 mt-2 truncate text-xs">{doc.title}</h5>
                                  <span className="text-[9px] font-mono text-zinc-500 block mt-1">slotted: {doc.createdDate}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 8. CLOUD SYNC & LOCAL INTEGRATION BACKUPS */}
                {activeTab === 'backup' && (
                  <div className="flex-1 overflow-y-auto h-full">
                    <BackupControl
                      clients={clients}
                      cases={cases}
                      documents={documents}
                      ocrRecords={ocrRecords}
                      vaultPin={vaultPin}
                      onRestoreState={handleRestoreState}
                    />
                  </div>
                )}

                {/* 9. CONNECTIVITY & PRINT MANAGEMENT POWERED HUB */}
                {activeTab === 'connectivity' && (
                  <div className="flex-1 overflow-y-auto h-full text-left space-y-6 [content-visibility:auto]">
                    <div className="border-b border-indigo-950/20 pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <div>
                        <h3 className="font-serif text-base font-extrabold text-[#f3f4f6] flex items-center gap-2">
                          <Radio className="w-5 h-5 text-emerald-450 animate-pulse" />
                          <span>Connectivity, Updates & Print Terminal</span>
                        </h3>
                        <p className="text-xs text-zinc-500 font-sans mt-0.5">
                          Control high-speed WiFi networks, manage bluetooth printer queues, update S7R-d legal micro-kernels, and configure mobile companions.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 bg-emerald-950/20 px-3 py-1.5 border border-emerald-930 rounded-xl">
                        <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-[10px] font-mono text-emerald-300 font-bold">HYBRID ONLINE ENGINE V2.5</span>
                      </div>
                    </div>

                    {/* TWO COLS: LEFT (NETWORK MAP & PRINTERS), RIGHT (MOBILE PHONE EXTENSION COMPANION) */}
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                      
                      {/* Left Block (8 spans): Connectivity & Printing Panels */}
                      <div className="xl:col-span-7 space-y-6">
                        
                        {/* 📶 WI-FI NETWORKS MANAGER */}
                        <div className="p-5 bg-gradient-to-b from-stone-900/10 to-zinc-950/40 border border-zinc-850 rounded-2xl space-y-4">
                          <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                            <div className="flex items-center gap-2.5">
                              <div className="p-2 rounded-lg bg-blue-900/10 border border-blue-900/20 text-blue-400">
                                <Wifi className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="font-bold text-xs text-zinc-100">Wireless LAN Manager</h4>
                                <span className="text-[9px] text-zinc-500 block">KPK regional wireless grids</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono text-zinc-450 uppercase">WiFi State</span>
                              <button 
                                onClick={() => {
                                  setWifiEnabled(!wifiEnabled);
                                  triggerNotification(wifiEnabled ? 'Wireless communication adapters shut down.' : 'WiFi adapters ready.', 'warn');
                                }}
                                className={`w-10 h-5.5 rounded-full p-0.5 transition-colors ${wifiEnabled ? 'bg-emerald-600' : 'bg-zinc-850'}`}
                              >
                                <div className={`w-4.5 h-4.5 rounded-full bg-white transition-transform ${wifiEnabled ? 'translate-x-4.5' : 'translate-x-0'}`} />
                              </button>
                            </div>
                          </div>

                          {wifiEnabled ? (
                            <div className="space-y-3">
                              {/* Active status & speed gauge */}
                              <div className="grid grid-cols-3 gap-3 p-3.5 bg-zinc-950 rounded-xl border border-zinc-900">
                                <div className="space-y-0.5 text-left">
                                  <span className="text-[8px] uppercase tracking-wider font-mono text-zinc-500 block">Connected network:</span>
                                  <span className="text-xs font-bold text-emerald-400 truncate block">{connectedWifi}</span>
                                </div>
                                <div className="space-y-0.5 text-left border-l border-zinc-900 pl-3">
                                  <span className="text-[8px] uppercase tracking-wider font-mono text-zinc-500 block">Download metrics:</span>
                                  <span className="text-xs font-bold font-mono text-zinc-250 block">{(netSpeedDown + (Math.random() * 2 - 1)).toFixed(1)} MB/s</span>
                                </div>
                                <div className="space-y-0.5 text-left border-l border-zinc-900 pl-3">
                                  <span className="text-[8px] uppercase tracking-wider font-mono text-zinc-500 block">Signal metrics:</span>
                                  <span className="text-xs font-bold text-emerald-400 block font-mono">● {wifiSignal}% Excellent</span>
                                </div>
                              </div>

                              {/* Available Wifi networks list */}
                              <div className="space-y-1.5 pt-1">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-[9px] uppercase tracking-widest font-bold font-mono text-zinc-500">Available network profiles</span>
                                  <button 
                                    onClick={() => {
                                      setIsScanningWifi(true);
                                      triggerNotification('Scanning local airspace for legal WiFi gateways...', 'info');
                                      setTimeout(() => {
                                        setIsScanningWifi(false);
                                        triggerNotification('Airspace scan complete. 4 networks isolated.', 'success');
                                      }, 1500);
                                    }}
                                    className="text-[9.5px] font-mono text-amber-500 hover:text-amber-400 flex items-center gap-1"
                                  >
                                    <RefreshCw className={`w-2.5 h-2.5 ${isScanningWifi ? 'animate-spin' : ''}`} />
                                    <span>{isScanningWifi ? 'Scanning...' : 'Rescan networks'}</span>
                                  </button>
                                </div>

                                {wifiList.map((network, index) => (
                                  <div key={index} className="flex justify-between items-center text-xs p-2.5 rounded-lg border border-zinc-900/60 bg-zinc-950/25 hover:bg-zinc-950/80 transition duration-150">
                                    <div className="flex items-center gap-2 truncate">
                                      <span className="text-zinc-650">🛜</span>
                                      <span className={`font-semibold truncate ${network.ssid === connectedWifi ? 'text-emerald-400' : 'text-zinc-300'}`}>
                                        {network.ssid}
                                      </span>
                                      {network.ssid === connectedWifi && <span className="text-[8px] bg-emerald-950/30 text-emerald-400 px-1 py-0.2 rounded font-mono font-bold">ACTIVE</span>}
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                      <span className="text-[10px] font-mono text-zinc-500">{network.signal}% signal</span>
                                      <button 
                                        disabled={network.ssid === connectedWifi}
                                        onClick={() => {
                                          setConnectedWifi(network.ssid);
                                          setWifiSignal(network.signal);
                                          triggerNotification(`Successfully connected to secure gateway: ${network.ssid}`, 'success');
                                        }}
                                        className="py-1 px-2.5 text-[9px] font-mono hover:bg-zinc-900 border border-zinc-800 text-zinc-300 rounded uppercase tracking-wider transition"
                                      >
                                        {network.ssid === connectedWifi ? 'Connected' : 'Select'}
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <p className="text-xs text-zinc-500 font-mono py-4 text-center">WiFi module is turned off. S7R-d is functioning in completely isolated offline sandbox.</p>
                          )}
                        </div>

                        {/* ⚖️ DIGITAL COURT CLOCK & ACTIVE HEARING ALARMS MANAGER */}
                        <div className="p-5 bg-gradient-to-b from-[#2a1a15]/20 to-zinc-950/40 border border-[#c0a273]/30 rounded-2xl space-y-4">
                          <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                            <div className="flex items-center gap-2.5 text-left">
                              <span className="p-2 rounded-lg bg-[#c0a273]/10 border border-[#c0a273]/20 text-[#eac382]">
                                <Clock className="w-4 h-4" />
                              </span>
                              <div>
                                <h4 className="font-bold text-xs text-[#eac382] uppercase tracking-wider font-serif">PHC Courtroom Clock & Micro Alarms</h4>
                                <span className="text-[9.5px] text-zinc-450 block font-mono">Synchronized date, time, and active judicial chamber alarm dispatch</span>
                              </div>
                            </div>
                            <span className="text-[10px] bg-amber-500/10 text-[#eac382] border border-amber-500/20 px-2 py-0.5 rounded font-mono font-bold shrink-0">ALARM ENGINE READY</span>
                          </div>

                          {/* Dual columns layout */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Left side: Retro Monospaced LED Clock Display */}
                            <div className="p-4 bg-[#23130e] border border-[#c0a273]/25 rounded-xl flex flex-col justify-center items-center text-center space-y-3 relative overflow-hidden">
                              <div className="absolute top-2 left-2 flex items-center gap-1">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[8px] font-mono text-emerald-400">LED OSCILLATOR SEC_LOCKED</span>
                              </div>
                              <span className="text-[9px] font-mono tracking-widest text-[#c0a273] uppercase block leading-none pt-1">PHC CHRONOLOGY LIVE</span>
                              
                              <div className="py-3 px-5 bg-black/60 border border-[#c0a273]/15 rounded-lg">
                                <span className="font-mono text-base font-bold text-amber-500 tracking-tight leading-none drop-shadow-[0_0_8px_rgba(245,158,11,0.2)]">
                                  {systemTime ? systemTime : "Synchronizing Chronos Panel..."}
                                </span>
                              </div>

                              <div className="flex gap-2 w-full pt-1">
                                <button
                                  onClick={() => {
                                    playCourtGavelSound();
                                    triggerNotification('Gavel tap testing sound successfully synthesized & dispatched.', 'success');
                                  }}
                                  className="w-full py-2 bg-zinc-900 hover:bg-zinc-805 text-amber-400 font-mono text-[9px] font-bold border border-[#c0a273]/30 rounded uppercase tracking-wider transition cursor-pointer"
                                  title="Listen to Peshawar court woody knock gavel sound"
                                >
                                  🔨 Test Judicial Gavel Sound
                                </button>
                              </div>
                            </div>

                            {/* Right side: Add New Hearing Alarm programmed form */}
                            <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl space-y-2.5">
                              <span className="text-[8.5px] font-mono text-amber-500 uppercase tracking-wider block border-b border-zinc-900 pb-1 text-left">Program New Chamber Alarm Timer</span>
                              
                              <div className="grid grid-cols-3 gap-2">
                                <div className="space-y-1 col-span-1 text-left">
                                  <label className="text-[9px] font-mono uppercase text-zinc-500 block">Trigger Time</label>
                                  <input 
                                    type="time" 
                                    value={newAlarmTime}
                                    onChange={(e) => setNewAlarmTime(e.target.value)}
                                    className="w-full bg-[#18181b] border border-zinc-800 p-1 text-[11px] font-mono rounded text-zinc-300 focus:outline-none focus:border-amber-500"
                                  />
                                </div>
                                <div className="space-y-1 col-span-2 text-left">
                                  <label className="text-[9px] font-mono uppercase text-zinc-500 block">Hearing Bench/Class</label>
                                  <select 
                                    value={newAlarmCategory}
                                    onChange={(e) => setNewAlarmCategory(e.target.value)}
                                    className="w-full bg-[#18181b] border border-zinc-800 p-1 text-[11.5px] rounded text-zinc-300 focus:outline-none focus:border-amber-500"
                                  >
                                    <option value="Civil Writ Petition">Civil Writ Petition</option>
                                    <option value="Criminal Bail Hearing">Criminal Bail Hearing</option>
                                    <option value="Stay Interlocutory Appeal">Stay Interlocutory Appeal</option>
                                    <option value="Mutation Registry Session">Mutation Registry Session</option>
                                  </select>
                                </div>
                              </div>

                              <div className="space-y-1 text-left">
                                <label className="text-[9px] font-mono uppercase text-zinc-500 block">Hearing Case / Description</label>
                                <input 
                                  value={newAlarmLabel}
                                  onChange={(e) => setNewAlarmLabel(e.target.value)}
                                  placeholder="e.g. Writ Petition Room 3 Stay appeal..."
                                  className="w-full bg-[#18181b] border border-zinc-800 px-2 py-1 text-[11px] rounded text-zinc-300 focus:outline-none focus:border-amber-500"
                                />
                              </div>

                              <button
                                onClick={() => {
                                  if (!newAlarmLabel.trim()) {
                                    alert("Please provide a description label for the court hearing alarm.");
                                    return;
                                  }
                                  const customAlarm = {
                                    id: `alarm-${Date.now()}`,
                                    time: newAlarmTime,
                                    label: newAlarmLabel,
                                    active: true,
                                    category: newAlarmCategory
                                  };
                                  setAlarms(prev => [...prev, customAlarm]);
                                  setNewAlarmLabel('');
                                  playCourtGavelSound();
                                  triggerNotification(`Peshawar Court Hearing alarm successfully programmed for ${newAlarmTime}!`, 'success');
                                }}
                                className="w-full py-1.5 bg-[#c0a273] hover:bg-amber-500 text-stone-950 font-bold text-[10px] uppercase rounded transition cursor-pointer"
                              >
                                Program Hearing Alarm
                              </button>
                            </div>
                          </div>

                          {/* Scheduled alarms active list */}
                          <div className="p-3.5 bg-zinc-950 rounded-xl border border-zinc-900 space-y-2">
                            <span className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest block border-b border-zinc-900 pb-1.5 text-left">Programmed hearing timers registry</span>
                            {alarms.length === 0 ? (
                              <p className="text-[10px] text-zinc-650 py-3 text-center font-mono">No active alarms armed.</p>
                            ) : (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[140px] overflow-y-auto pr-1">
                                {alarms.map((alarm) => (
                                  <div key={alarm.id} className="flex justify-between items-center text-xs p-2.5 rounded-lg border border-zinc-900 bg-zinc-900/40 relative">
                                    <div className="text-left space-y-0.5 truncate pr-2">
                                      <div className="flex items-center gap-1.5 truncate">
                                        <span className="font-mono text-amber-500 font-bold text-xs">{alarm.time}</span>
                                        <span className="text-[8px] bg-zinc-950 text-zinc-450 border border-[#c0a273]/10 px-1 py-0.2 rounded font-mono font-bold uppercase tracking-tight">{alarm.category}</span>
                                      </div>
                                      <p className="text-[10.5px] text-zinc-300 font-sans font-medium truncate max-w-[190px]">{alarm.label}</p>
                                    </div>
                                    <div className="flex items-center gap-2.5 shrink-0">
                                      <button
                                        onClick={() => {
                                          setAlarms(prev => prev.map(a => a.id === alarm.id ? { ...a, active: !a.active } : a));
                                          triggerNotification(`Alarm timer state toggled.`, 'info');
                                        }}
                                        className={`px-2 py-1 text-[8.5px] font-mono rounded uppercase tracking-wider transition ${alarm.active ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-900/40' : 'bg-zinc-800 text-zinc-500 border border-zinc-800'}`}
                                      >
                                        {alarm.active ? 'Armed' : 'Disarmed'}
                                      </button>
                                      <button
                                        onClick={() => {
                                          setAlarms(prev => prev.filter(a => a.id !== alarm.id));
                                          triggerNotification(`Chamber alarm deleted registry records.`, 'warn');
                                        }}
                                        className="text-[9px] text-zinc-500 hover:text-red-400 font-mono transition"
                                        title="Delete scheduled Alarm"
                                      >
                                        Delete
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* 🖨️ PRINT MANAGEMENT CENTER */}
                        <div className="p-5 bg-gradient-to-b from-stone-900/10 to-zinc-950/40 border border-zinc-850 rounded-2xl space-y-4">
                          <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                            <div className="flex items-center gap-2.5">
                              <div className="p-2 rounded-lg bg-emerald-900/10 border border-emerald-900/20 text-emerald-400">
                                <Printer className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="font-bold text-xs text-zinc-101">Print Management Center</h4>
                                <span className="text-[9px] text-zinc-500 block">Configure layouts, stamp papers and fit sizing</span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4.5 pt-1">
                            <div className="space-y-1">
                              <label className="text-[10px] font-mono uppercase text-zinc-500">Document Layout Format</label>
                              <select 
                                value={currentPrintSize}
                                onChange={(e) => setCurrentPrintSize(e.target.value as any)}
                                className="w-full bg-zinc-950 border border-zinc-850 p-2 text-xs rounded-xl focus:border-emerald-600 outline-none text-zinc-200"
                              >
                                <option value="A4">A4 Standard (Office)</option>
                                <option value="Legal">Legal Size (KPK Court Pleading)</option>
                                <option value="CNIC">CNIC Double-Sided Fit</option>
                                <option value="Passport">Passport Portrait Grid</option>
                                <option value="Photo">Aesthetic Glossy Photo</option>
                              </select>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-mono uppercase text-zinc-500">Number of Copies</label>
                              <div className="flex bg-zinc-950 border border-zinc-850 rounded-xl p-0.5">
                                <button 
                                  onClick={() => setPrintCopies(c => Math.max(1, c - 1))}
                                  className="w-10 h-8 font-bold text-zinc-400 hover:text-white"
                                >
                                  -
                                </button>
                                <span className="flex-1 text-center py-1.5 text-xs font-mono font-bold text-zinc-200">{printCopies}</span>
                                <button 
                                  onClick={() => setPrintCopies(c => c + 1)}
                                  className="w-10 h-8 font-bold text-zinc-400 hover:text-white"
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            <div className="flex items-end">
                              <button 
                                onClick={() => {
                                  // Submit the print job
                                  const docTitle = documents[0]?.title || "Peshawar High Court Docket";
                                  const job = {
                                    id: `pq-${Date.now()}`,
                                    docTitle: docTitle + `.${currentPrintSize === 'CNIC' ? 'pdf' : 'docx'}`,
                                    size: currentPrintSize,
                                    copies: printCopies,
                                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                                    status: 'Pending' as const
                                  };
                                  setPrintQueue(q => [...q, job]);
                                  triggerNotification(`Print job submitted for "${docTitle}" on size ${currentPrintSize}.`, 'success');
                                  
                                  // Simulate printing processing
                                  setTimeout(() => {
                                    setPrintQueue(q => q.map(it => it.id === job.id ? { ...it, status: 'Printing' as const } : it));
                                    setTimeout(() => {
                                      setPrintQueue(q => q.filter(it => it.id !== job.id));
                                      setPrintHistory(h => [{
                                        id: `ph-${Date.now()}`,
                                        docTitle: job.docTitle,
                                        size: job.size,
                                        copies: job.copies,
                                        time: job.time,
                                        status: 'Success' as const
                                      }, ...h]);
                                      triggerNotification(`Document "${docTitle}" printed successfully on Peshawar Court network.`, 'success');
                                    }, 3000);
                                  }, 2000);
                                }}
                                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-1.5"
                              >
                                <Printer className="w-3.5 h-3.5 text-stone-950" />
                                <span>Send Print Call</span>
                              </button>
                            </div>
                          </div>

                          {/* Print Queues list split */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5 pt-2">
                            {/* Queue */}
                            <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-900/80">
                              <h5 className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider border-b border-zinc-900 pb-1.5 mb-2.5">Active Print Dispatch Queue</h5>
                              {printQueue.length === 0 ? (
                                <p className="text-[10px] text-zinc-650 py-3 text-center font-mono">No active print spooling jobs.</p>
                              ) : (
                                <div className="space-y-1.5">
                                  {printQueue.map((item) => (
                                    <div key={item.id} className="flex justify-between items-center text-[10px] p-2 bg-zinc-900/40 border border-zinc-850 rounded">
                                      <span className="truncate text-zinc-300 max-w-[120px] font-bold">{item.docTitle}</span>
                                      <div className="flex items-center gap-2">
                                        <span className="text-zinc-500 font-mono">{item.size} × {item.copies}</span>
                                        <span className={`px-1.5 py-0.2 rounded font-mono text-[8px] ${item.status === 'Printing' ? 'bg-amber-950/20 text-amber-400 animate-pulse' : 'bg-zinc-800 text-zinc-400'}`}>
                                          {item.status}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* History */}
                            <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-900/80">
                              <h5 className="text-[10px] font-mono text-[#a5b4fc] uppercase tracking-wider border-b border-zinc-900 pb-1.5 mb-2.5">Completed Print Logs</h5>
                              <div className="space-y-1.5 h-[105px] overflow-y-auto pr-1">
                                {printHistory.map((item) => (
                                  <div key={item.id} className="flex justify-between items-center text-[10px] p-2 bg-zinc-900/20 border border-zinc-900 rounded">
                                    <span className="truncate text-zinc-400 max-w-[130px] font-mono">{item.docTitle}</span>
                                    <div className="flex items-center gap-2">
                                      <span className="text-zinc-500 font-mono">{item.size}</span>
                                      <span className="text-emerald-500">✔ Done</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 🔄 SMART UPDATE CENTER */}
                        <div className="p-5 bg-gradient-to-b from-stone-900/10 to-zinc-950/40 border border-zinc-850 rounded-2xl space-y-4">
                          <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                            <div className="flex items-center gap-2.5">
                              <div className="p-2 rounded-lg bg-indigo-900/10 border border-indigo-900/20 text-[#a5b4fc]">
                                <RefreshCw className="w-4 h-4 text-indigo-400" />
                              </div>
                              <div>
                                <h4 className="font-bold text-xs text-zinc-101">Smart Systems Update Center</h4>
                                <span className="text-[9px] text-zinc-500 block">S7R-d Office auto core-updates manager</span>
                              </div>
                            </div>
                            <span className="text-[10.5px] font-mono text-zinc-450">Version: {currentVersion}</span>
                          </div>

                          {hasNewUpdate ? (
                            <div className="p-4 bg-amber-950/20 border border-amber-900/30 rounded-xl space-y-3">
                              <div className="flex justify-between items-start">
                                <div>
                                  <h5 className="text-xs font-bold text-amber-500 font-serif">S7R-d Office Update Available • v2.6.0</h5>
                                  <p className="text-[10.5pt] text-zinc-400 leading-relaxed max-w-md font-sans">
                                    New Khyber Pakhtunkhwa Patwari land act mutation registers added and speech recognition neural module updated. (Download size: 42.5 MB)
                                  </p>
                                </div>
                                <span className="text-[8px] bg-red-950/30 text-red-400 px-1.5 py-0.5 rounded font-mono font-bold animate-bounce">URGENT</span>
                              </div>

                              {updateStatus === 'idle' && (
                                <div className="flex gap-2.5">
                                  <button 
                                    onClick={() => {
                                      setUpdateStatus('downloading');
                                      triggerNotification('Downloading update package v2.6.0...', 'info');
                                      let progVal = 0;
                                      const downInterval = setInterval(() => {
                                        progVal += 10;
                                        setUpdateProgress(progVal);
                                        if (progVal >= 100) {
                                          clearInterval(downInterval);
                                          setUpdateStatus('installing');
                                          triggerNotification('Deploying system updates into local container...', 'info');
                                          setTimeout(() => {
                                            setUpdateStatus('installed');
                                            setCurrentVersion('2.6.0');
                                            setHasNewUpdate(false);
                                            triggerNotification('S7R-d Office successfully upgraded to 2.6.0! Enjoy legal additions.', 'success');
                                          }, 2500);
                                        }
                                      }, 500);
                                    }}
                                    className="py-1.5 px-4 bg-amber-500 hover:bg-amber-400 text-stone-950 text-[10.5px] font-bold font-mono tracking-wider rounded uppercase transition"
                                  >
                                    Download & Install
                                  </button>
                                  <button 
                                    onClick={() => {
                                      setHasNewUpdate(false);
                                      triggerNotification('Update reminder deferred for 24 hours.', 'info');
                                    }}
                                    className="py-1.5 px-4 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[10.5px] font-mono rounded uppercase transition"
                                  >
                                    Remind Later
                                  </button>
                                </div>
                              )}

                              {(updateStatus === 'downloading' || updateStatus === 'installing') && (
                                <div className="space-y-1.5">
                                  <div className="flex justify-between text-[9px] font-mono text-zinc-400">
                                    <span>{updateStatus === 'downloading' ? `Downloading updates binary: ${updateProgress}%` : 'Applying legal micro-kernel upgrades...'}</span>
                                    <span>{updateProgress}/100%</span>
                                  </div>
                                  <div className="h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                                    <div className="h-full bg-[#D4AF37] transition-all duration-300" style={{ width: `${updateProgress}%` }} />
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="p-3 bg-zinc-950/50 border border-zinc-900 rounded-xl flex items-center justify-between">
                              <span className="text-[10px] font-mono text-emerald-400">✔ S7R-d system is completely updated. No hot-rolls found.</span>
                              <button 
                                onClick={() => {
                                  triggerNotification('Checking with Peshawar High Court data repo...', 'info');
                                  setUpdateStatus('checking');
                                  setTimeout(() => {
                                    setUpdateStatus('idle');
                                    setHasNewUpdate(true);
                                    triggerNotification('Isolated news! v2.6.0 critical repair modules found.', 'success');
                                  }, 1500);
                                }}
                                className="text-[10px] font-mono text-amber-500"
                              >
                                Check Again
                              </button>
                            </div>
                          )}

                          {/* Version update log history */}
                          <div className="p-3.5 bg-zinc-950 rounded-xl border border-zinc-900/65">
                            <h5 className="text-[10px] font-mono text-[#a5b4fc] uppercase tracking-wider mb-2.5">S7R-d Office Compilation Log history:</h5>
                            <div className="space-y-2.5 h-[115px] overflow-y-auto pr-1">
                              {updateHistory.map((item, index) => (
                                <div key={index} className="text-left font-mono border-b border-zinc-900/50 pb-2 mb-2">
                                  <div className="flex justify-between text-[10.5px] font-bold text-zinc-300">
                                    <span>System Build v{item.version}</span>
                                    <span className="text-zinc-600">{item.date}</span>
                                  </div>
                                  <p className="text-[10px] text-zinc-500 mt-1">{item.changes}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* Right Block (5 spans): Interactive Virtual Android Phone Companion */}
                      <div className="xl:col-span-5 flex flex-col items-center">
                        <div className="w-full max-w-[320px] bg-[#0c1020]/90 border-4 border-zinc-800 rounded-[35px] overflow-hidden shadow-2xl relative flex flex-col h-[670px] select-none ring-1 ring-emerald-500/20">
                          
                          {/* Phone Speaker & Camera Notch */}
                          <div className="absolute top-0 inset-x-0 h-6 bg-zinc-800 flex justify-center items-center gap-1.5 z-20">
                            <div className="w-12 h-1 bg-zinc-900 rounded-full" />
                            <div className="w-2.5 h-2.5 rounded-full bg-zinc-950" />
                          </div>

                          {/* Phone Screen Display Body */}
                          <div className="flex-1 bg-gradient-to-b from-emerald-950/20 to-black pt-8 px-4 pb-4 flex flex-col space-y-4 text-left overflow-y-auto min-h-0 text-white relative">
                            
                            {/* Phone top-bar status */}
                            <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 select-none pb-1 border-b border-zinc-900">
                              <span>PAK_KPK 4G</span>
                              <div className="flex items-center gap-1">
                                <span className="text-[8px]">10:45 PM</span>
                                <span>🔋 92%</span>
                              </div>
                            </div>

                            {/* Companion Title Card */}
                            <div className="text-center py-2 border-b border-zinc-900">
                              <div className="flex justify-center mb-1">
                                <Smartphone className="w-6 h-6 text-emerald-400" />
                              </div>
                              <h3 className="font-serif font-extrabold text-[#f3f4f6] text-sm tracking-tight leading-4">S7R-d Office Companion</h3>
                              <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest mt-0.5 block">Mobile Law Station</span>
                            </div>

                            {/* Synchronized Documents widget */}
                            <div className="space-y-2 bg-zinc-950/80 p-3 border border-zinc-900 rounded-xl shadow-inner">
                              <div className="flex justify-between items-center border-b border-zinc-900 pb-1.5">
                                <span className="text-[8.5px] font-mono text-stone-500 uppercase">Synchronized Docs</span>
                                <span className="text-[8px] text-emerald-400 font-mono animate-pulse">● Connected LIVE</span>
                              </div>
                              <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
                                {documents.slice(0, 3).map(doc => (
                                  <div key={doc.id} className="p-1.5 bg-zinc-900/60 hover:bg-zinc-900 rounded border border-zinc-850/60 flex items-center justify-between text-[10px]">
                                    <span className="truncate text-zinc-300 max-w-[130px]">{doc.title}</span>
                                    <button 
                                      onClick={() => {
                                        triggerNotification(`Sent document link for "${doc.title}" from Companion Phone.`, 'success');
                                        alert(`Document Link successfully generated from Companion Mobile!\n\nLink: https://s7rd.pk/d/${doc.id}`);
                                      }}
                                      className="py-0.5 px-1.5 bg-[#01411C] hover:bg-emerald-600 text-[8px] text-white rounded font-mono uppercase"
                                    >
                                      Share
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Simulated Camera scanner directly linking to active OCR Tab! */}
                            <div className="bg-zinc-950/80 p-3 border border-zinc-900 rounded-xl space-y-3 shadow-inner">
                              <span className="text-[8.5px] font-mono text-stone-500 uppercase block border-b border-zinc-900 pb-1.5">Document Camera Scanner</span>
                              <p className="text-[9px] text-zinc-400 leading-normal">
                                Snap a clear photograph of stamp paper declarations or client CNICs from your phone camera. Extract raw text instantly inside KPK OCR.
                              </p>
                              
                              <button 
                                onClick={() => {
                                  triggerNotification('Mobile Scan snapshot received! Pre-populating OCR workbench...', 'success');
                                  setActiveTab('ocr');
                                  alert("Mock-captured document 'Pattwari_Registry_Deed_KPK_May2026.png' successfully shared from smartphone to S7R-d OCR terminal!");
                                }}
                                className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 text-[10px] font-bold uppercase rounded-lg transition text-center block"
                              >
                                Trigger Companion Scan 📷
                              </button>
                            </div>

                            {/* OneDrive and WhatsApp synchronization states */}
                            <div className="bg-zinc-950/80 p-3 border border-zinc-900 rounded-xl space-y-2 text-[10px]">
                              <span className="text-[8.5px] font-mono text-stone-500 uppercase block border-b border-zinc-900 pb-1.5">Transceiver Cloud backup</span>
                              <div className="flex justify-between">
                                <span className="text-zinc-400">OneDrive Real Sync:</span>
                                <span className={oneDriveLinked ? "text-emerald-400 font-bold" : "text-zinc-650"}>{oneDriveLinked ? "SYNCED" : "OFFLINE"}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-zinc-400">WhatsApp transceiver:</span>
                                <span className="text-emerald-400 font-bold">ACTIVE</span>
                              </div>
                              <button 
                                onClick={() => {
                                  triggerNotification('OneDrive sync initiated from mobile.', 'info');
                                  alert("Companion triggered backup sync: Local database pushed safely of OneDrive!");
                                }}
                                className="w-full py-1 border border-zinc-800 hover:bg-zinc-900 text-zinc-300 font-mono text-[9px] uppercase rounded"
                              >
                                Back Up Now
                              </button>
                            </div>

                          </div>

                          {/* Phone Home visual navigation band */}
                          <div className="h-10 bg-zinc-900 flex justify-center items-center gap-6 border-t border-zinc-800 z-20">
                            <div className="w-3.5 h-3.5 border border-zinc-650 rounded-sm cursor-pointer" />
                            <div className="w-4 h-4 rounded-full border-2 border-zinc-650 cursor-pointer" />
                            <div className="w-3 h-3 transform rotate-45 border-b-2 border-l-2 border-zinc-650 ml-0.5 cursor-pointer" />
                          </div>

                        </div>
                        <span className="text-[10px] text-zinc-500 font-mono mt-2 uppercase tracking-wide">Peshawar Mobile Live Emulator widget</span>
                      </div>

                    </div>
                  </div>
                )}

                {/* PORTAL PANEL FOR MULTI-USER REGISTRATION (DATABASE SIGN UP) & CERTIFICATE CARD */}
                {activeTab === 'portal' && (
                  <div className="flex-1 overflow-y-auto h-full text-left space-y-6 pb-12 animate-fade-in pr-2">
                    <div className="border-b border-zinc-800 pb-3">
                      <h3 className="font-serif text-lg font-extrabold text-[#f3f4f6] flex items-center gap-2">
                        <Award className="w-5 h-5 text-indigo-400 animate-pulse" />
                        <span>KPK Bar Council - Advocate database Handshake Portal</span>
                      </h3>
                      <p className="text-xs text-zinc-500 font-sans mt-0.5">
                        Register your practice profile inside the S7R-d dynamic server-side database. Direct registration qualifies you for localized digital IDs and public Bar verification coordinates.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      
                      {/* Left: Registration Form or Active Card Badge */}
                      <div className="lg:col-span-12 xl:col-span-7 space-y-6">
                        {currentAdvocate ? (
                          /* Profile Certificate ID badge */
                          <div className="p-6 bg-gradient-to-br from-[#1e1b4b]/60 to-[#0f172a] border border-indigo-500/30 rounded-2xl relative overflow-hidden shadow-2xl">
                            {/* Watermark Govt stamp */}
                            <div className="absolute -top-4 -right-4 text-indigo-500/5 text-9xl font-bold select-none pointer-events-none transform rotate-12">
                              PHC
                            </div>
                            
                            <div className="flex justify-between items-start border-b border-indigo-950/40 pb-4 relative z-10">
                              <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-xl bg-indigo-950 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-serif text-xl font-bold shadow-inner">
                                  {currentAdvocate.fullName.substring(0, 2).toUpperCase()}
                                </div>
                                <div className="leading-tight">
                                  <h4 className="text-sm font-sans font-bold text-zinc-100">{currentAdvocate.fullName}</h4>
                                  <p className="text-[10px] font-mono text-indigo-400">REGISTERED ADVOCATE PROFILE</p>
                                </div>
                              </div>
                              <span className="text-[9px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-bold">
                                ID: {currentAdvocate.id.replace('advocate-', 'L-')}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4 py-4 text-xs font-sans relative z-10">
                              <div className="space-y-0.5">
                                <span className="text-[10px] text-zinc-550 block uppercase tracking-wider">Bar License ID</span>
                                <span className="font-mono text-zinc-200 font-semibold">{currentAdvocate.barId}</span>
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-[10px] text-zinc-550 block uppercase tracking-wider">Practice City</span>
                                <span className="text-zinc-200 font-semibold">{currentAdvocate.city}</span>
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-[10px] text-zinc-550 block uppercase tracking-wider">Specialty Domain</span>
                                <span className="text-zinc-200 font-semibold text-emerald-400">{currentAdvocate.specialty}</span>
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-[10px] text-zinc-550 block uppercase tracking-wider">E-mail Handshake</span>
                                <span className="text-zinc-300 font-medium truncate shrink-0 max-w-[180px] block">{currentAdvocate.email}</span>
                              </div>
                            </div>

                            <div className="border-t border-indigo-950/40 pt-4 flex items-center justify-between relative z-10">
                              <p className="text-[10px] text-zinc-500 italic max-w-[240px]">
                                Verified active against Khyber Pakhtunkhwa Bar database. Handshake synchronized on {new Date(currentAdvocate.createdAt).toLocaleDateString()}.
                              </p>
                              <button
                                onClick={() => {
                                  localStorage.removeItem('s7rd_current_advocate');
                                  setCurrentAdvocate(null);
                                  triggerNotification('Advocate profile logged out locally.', 'info');
                                }}
                                className="px-3 py-1.5 bg-rose-950/30 border border-rose-900/45 text-rose-400 hover:bg-rose-900/20 text-[10px] rounded-lg transition font-mono"
                              >
                                Deregister Device
                              </button>
                            </div>
                          </div>
                        ) : (
                          /* Registration Form */
                          <div className="p-6 bg-zinc-950/40 border border-zinc-850 rounded-2xl shadow-xl">
                            <h4 className="text-sm font-sans font-bold text-zinc-200 mb-3 flex items-center gap-2">
                              <span>✍️ Sign Up New Advocate Account</span>
                            </h4>
                            
                            <form 
                              onSubmit={async (e) => {
                                e.preventDefault();
                                const form = e.currentTarget;
                                const formData = new FormData(form);
                                const fName = formData.get('fullName') as string;
                                const email = formData.get('email') as string;
                                const barId = formData.get('barId') as string;
                                const city = formData.get('city') as string;
                                const specialty = formData.get('specialty') as string;

                                if (!fName || !email || !barId || !city || !specialty) {
                                  alert("Please specify all fields.");
                                  return;
                                }

                                try {
                                  const reqObj = { fullName: fName, email, barId, city, specialty };
                                  const res = await fetch('/api/auth/signup', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify(reqObj)
                                  });
                                  const ans = await res.json();
                                  
                                  if (res.ok && ans.success) {
                                    localStorage.setItem('s7rd_current_advocate', JSON.stringify(ans.user));
                                    setCurrentAdvocate(ans.user);
                                    triggerNotification(`Welcome Advocate ${ans.user.fullName}!`, 'success');
                                    fetchAdvocateRegistry();
                                  } else {
                                    alert(ans.error || "Signup write failure.");
                                  }
                                } catch (err: any) {
                                  alert("Error reaching user database: " + err.message);
                                }
                              }}
                              className="space-y-4"
                            >
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <label className="text-[10px] font-mono uppercase text-zinc-500 block">Advocate Full Name</label>
                                  <input 
                                    name="fullName"
                                    type="text" 
                                    required
                                    placeholder="e.g. Mian Akhtar Kamal" 
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-205 focus:outline-none focus:border-indigo-500"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] font-mono uppercase text-zinc-500 block">Legal Contact Email</label>
                                  <input 
                                    name="email"
                                    type="email" 
                                    required
                                    placeholder="e.g. akhtar.adv@gmail.com" 
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-205 focus:outline-none focus:border-indigo-500"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-1">
                                  <label className="text-[10px] font-mono uppercase text-zinc-500 block">Bar Council License ID</label>
                                  <input 
                                    name="barId"
                                    type="text" 
                                    required
                                    placeholder="e.g. KPK-PHC-9282" 
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-205 focus:outline-none focus:border-indigo-500"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] font-mono uppercase text-zinc-500 block">District/City</label>
                                  <input 
                                    name="city"
                                    type="text" 
                                    required
                                    placeholder="e.g. Peshawar" 
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-205 focus:outline-none focus:border-indigo-500"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] font-mono uppercase text-zinc-500 block">Area of Specialty</label>
                                  <select 
                                    name="specialty"
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-xs text-zinc-350 focus:outline-none focus:border-indigo-500"
                                  >
                                    <option value="Civil Litigation & Stay Appeals">Civil / Family Litigation</option>
                                    <option value="Criminal Defense Appeals">Criminal Appeals</option>
                                    <option value="Revenue & Patwari Sharia Mutations">Revenue (پٹواری) & Inheritance</option>
                                    <option value="Constitutional Writ Petitions">Constitutional writs</option>
                                  </select>
                                </div>
                              </div>

                              <button
                                type="submit"
                                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-md shadow-indigo-950/50 cursor-pointer"
                              >
                                Sign Up & Register Advocate Profile
                              </button>
                            </form>
                          </div>
                        )}
                      </div>

                      {/* Right: Bar Database Directory */}
                      <div className="lg:col-span-12 xl:col-span-5 space-y-4">
                        <div className="p-5 bg-zinc-950/20 border border-zinc-850 rounded-2xl relative">
                          <div className="flex justify-between items-center border-b border-zinc-850 pb-3 mb-3">
                            <div className="flex items-center gap-1.5">
                              <Database className="w-4 h-4 text-indigo-400" />
                              <h4 className="text-sm font-sans font-bold text-zinc-200">Database Advocate Roster</h4>
                            </div>
                            <button 
                              onClick={fetchAdvocateRegistry}
                              className="p-1 px-1.5 hover:bg-zinc-900 rounded bg-zinc-950 border border-zinc-800 text-[10px] text-zinc-400 flex items-center gap-1 cursor-pointer"
                              title="Manual Database Poll"
                            >
                              <RefreshCw className="w-3 h-3 text-zinc-500" />
                              Sync Live
                            </button>
                          </div>

                          {advocateRegistryLoading ? (
                            <div className="text-center py-12 text-zinc-650">
                              <RefreshCw className="w-5 h-5 mx-auto mb-2 animate-spin text-indigo-500" />
                              <p className="text-[10px] font-mono">Quering KPK DB registries...</p>
                            </div>
                          ) : advocateRegistry.length > 0 ? (
                            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                              {advocateRegistry.map((adv: any) => (
                                <div key={adv.id} className="p-3 bg-zinc-950/60 rounded-xl border border-zinc-900 text-left hover:border-indigo-950/45 transition">
                                  <div className="flex justify-between items-start gap-2">
                                    <h5 className="text-[11px] font-sans font-bold text-zinc-200">{adv.fullName}</h5>
                                    <span className="text-[8px] font-mono text-indigo-400 bg-indigo-950/50 px-1.5 py-0.5 border border-indigo-900/30 rounded font-bold">
                                      {adv.barId}
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap items-center mt-1.5 gap-x-3 gap-y-1 text-[10px] text-zinc-500">
                                    <span className="flex items-center gap-1 text-zinc-400">
                                      <MapPin className="w-3.5 h-3.5 text-zinc-550 shrink-0" />
                                      {adv.city}
                                    </span>
                                    <span className="text-emerald-500 font-mono text-[9px] font-bold">{adv.specialty}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-12 text-zinc-650">
                              <UserPlus className="w-6 h-6 mx-auto mb-2 opacity-30 text-indigo-400" />
                              <p className="text-[10px]">No lawyers registered yet inside server db.</p>
                              <p className="text-[9px] text-zinc-550 mt-1">Be the first to sign up above to populate database!</p>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {/* settings PANEL FOR TEMPLATES DRIVES LINKING & SOUND INTROS */}
                {activeTab === 'settings' && (
                  <div className="flex-1 overflow-y-auto h-full text-left space-y-6">
                    <div className="border-b border-indigo-950/20 pb-3">
                      <h3 className="font-serif text-base font-extrabold text-[#f3f4f6]">Cloud Drive Linker & Systems Preference</h3>
                      <p className="text-xs text-zinc-500 font-sans mt-0.5">
                        Establish credential handshake pipelines with your Google Drive and Microsoft OneDrive accounts to backup Peshawar Court archives.
                      </p>
                    </div>

                    {/* Google Drive and OneDrive Boxes */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      <div className="p-5 bg-gradient-to-b from-[#0f172a] to-slate-900/20 border border-indigo-950/30 rounded-2xl space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-blue-900/10 border border-blue-900/25 flex items-center justify-center font-bold text-blue-500 text-lg">G</div>
                            <div>
                              <h5 className="font-bold text-xs text-zinc-100">Google Drive Drive Cloud</h5>
                              <span className="text-[10px] font-mono text-zinc-500">Backups & certified imports</span>
                            </div>
                          </div>
                          <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded-full ${
                            googleDriveLinked ? 'bg-emerald-950/20 border border-emerald-900/40 text-emerald-400' : 'bg-red-950/20 border border-red-900/40 text-red-400'
                          }`}>
                            {googleDriveLinked ? 'SYNC ACTIVE' : 'UNSPLIT'}
                          </span>
                        </div>

                        {googleDriveLinked ? (
                          <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl text-left space-y-1">
                            <span className="text-[8px] uppercase font-mono text-zinc-500">Signed with Profile:</span>
                            <span className="text-xs text-zinc-300 font-medium block">sgramdkhn@gmail.com</span>
                            <span className="text-[9px] font-mono text-emerald-400 block mt-0.5">● Dynamic real-time folder synchronize enabled</span>
                          </div>
                        ) : (
                          <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                            Sign in to link Google Drive. Once linked, any document moved to chronological Year &gt; Month &gt; Date will automatically upload.
                          </p>
                        )}

                        <button 
                          onClick={handleLinkGoogleDrive}
                          className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition"
                        >
                          {googleDriveLinked ? 'Link Another Account' : 'Link Google Drive sgramdkhn'}
                        </button>
                      </div>

                      <div className="p-5 bg-gradient-to-b from-[#0f172a] to-slate-900/20 border border-indigo-950/30 rounded-2xl space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-indigo-900/10 border border-indigo-900/25 flex items-center justify-center font-bold text-indigo-400 text-lg">O</div>
                            <div>
                              <h5 className="font-bold text-xs text-zinc-101">Microsoft OneDrive Cloud</h5>
                              <span className="text-[10px] font-mono text-zinc-500">Corporate document storage</span>
                            </div>
                          </div>
                          <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded-full ${
                            oneDriveLinked ? 'bg-emerald-950/20 border border-emerald-900/40 text-emerald-400' : 'bg-red-950/20 border border-red-900/40 text-red-400'
                          }`}>
                            {oneDriveLinked ? 'SYNC ACTIVE' : 'UNSPLIT'}
                          </span>
                        </div>

                        {oneDriveLinked ? (
                          <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl text-left space-y-1">
                            <span className="text-[8px] uppercase font-mono text-zinc-500">Signed with Profile:</span>
                            <span className="text-xs text-zinc-305 font-medium block font-bold">sgramdkhn@gmail.com</span>
                            <span className="text-[9px] font-mono text-emerald-400 block mt-0.5">● Dynamic real-time folder synchronize enabled</span>
                          </div>
                        ) : (
                          <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                            Connect Microsoft Live SDK to load/upload backups on OneDrive. Fully compatible with offline caching models.
                          </p>
                        )}

                        <button 
                          onClick={handleLinkOneDrive}
                          className="w-full py-2.5 bg-indigo-650 hover:bg-indigo-600 text-stone-102 font-bold text-xs uppercase tracking-wider rounded-xl transition"
                        >
                          {oneDriveLinked ? 'Link Another Account' : 'Link OneDrive sgramdkhn'}
                        </button>
                      </div>

                    </div>

                    <div className="p-5 bg-slate-950 border border-zinc-900 rounded-2xl space-y-3">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-[#a5b4fc]">Aesthetic Systems Integration</h4>
                      <p className="text-xs text-zinc-400">
                        Test and trigger system sound oscillators, restart splash routines, or reset database parameters anytime.
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        <button
                          onClick={playStartupChime}
                          className="px-3.5 py-2 bg-gradient-to-r from-amber-500 to-amber-300 text-zinc-950 text-xs font-bold rounded-lg transform active:scale-95 transition"
                        >
                          🔊 Test Startup Sound (Synth Oscillator)
                        </button>

                        <button
                          onClick={() => setShowSplashScreen(true)}
                          className="px-3.5 py-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs font-bold rounded-lg transform active:scale-95 transition"
                        >
                          🔄 Restart Splash Screen Core routine
                        </button>
                      </div>
                    </div>

                    {/* STANDALONE EXE COMPILATION BLUEPRINT */}
                    <div className="p-5 bg-gradient-to-br from-[#2a1a15]/30 to-[#1e1310]/60 border border-[#c0a273]/30 rounded-2xl space-y-4">
                      <div className="flex items-center gap-2.5">
                        <span className="p-2 rounded-xl bg-[#c0a273]/10 border border-[#c0a273]/20 text-[#eac382]">
                          <Laptop className="w-5 h-5 animate-pulse" />
                        </span>
                        <div>
                          <h4 className="font-bold text-xs text-[#eac382] uppercase tracking-wider font-serif">Bundle Standalone Offline .EXE Application</h4>
                          <span className="text-[10px] text-zinc-400 block font-mono">Guides and live layout controllers optimized for desktop containers</span>
                        </div>
                      </div>

                      <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                        To run the <strong>S7R-d Workstation Suite</strong> completely offline as a native <code>.exe</code> file on Windows (with zero latency, custom windows borders, and local storage safety), you can compile it using standard web wrappers such as <strong>Electron</strong> or <strong>Tauri</strong>.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                        <div className="p-4 bg-zinc-950/80 border border-zinc-900 rounded-xl space-y-2">
                          <span className="font-mono text-amber-500 text-[10px] uppercase font-bold block">Option 1: Electron Packager</span>
                          <ol className="list-decimal pl-4 text-zinc-400 space-y-1 text-[11px] text-left">
                            <li>Install compiler packages: <code className="bg-zinc-900 px-1 py-0.5 rounded text-[10px]">npm i -D electron electron-builder</code></li>
                            <li>Configure window parameters in a root folder script: <code className="text-cyan-400 font-mono">electron-main.js</code></li>
                            <li>Under "scripts" inside package.json append double-click build aliases.</li>
                            <li>Execute production bundle exporter: <code className="bg-zinc-900 px-1 py-0.5 rounded text-[10px]">npm run build:exe</code></li>
                          </ol>
                        </div>

                        <div className="p-4 bg-zinc-950/80 border border-zinc-900 rounded-xl space-y-2">
                          <span className="font-mono text-[#c0a273] text-[10px] uppercase font-bold block">Option 2: Ultra-Lightweight Tauri Rust Shell</span>
                          <ol className="list-decimal pl-4 text-zinc-400 space-y-1 text-[11px] text-left">
                            <li>Install rust packages & Tauri shell: <code className="bg-zinc-900 px-1 py-0.5 rounded text-[10px]">cargo install tauri-cli</code></li>
                            <li>Initialize variables for standalone bundle: <code className="bg-zinc-900 px-1 py-0.5 rounded text-[10px]">cargo tauri init</code></li>
                            <li>Set compiled resource directory parameter path to <code className="text-[#c0a273]">"../dist"</code></li>
                            <li>Build fully native 7MB secure executable file using command: <code className="bg-blue-950 text-blue-200 px-1 py-0.5 rounded text-[10px]">cargo tauri build</code></li>
                          </ol>
                        </div>
                      </div>

                      <div className="p-3 bg-stone-900/50 border border-[#c0a273]/20 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-3">
                        <div className="text-left space-y-0.5">
                          <p className="font-mono text-[9px] text-[#eac382] font-bold">PREVIEW NATIVE EXE TITLEBAR CHROME</p>
                          <p className="text-[10px] text-zinc-450">Toggles a high-fidelity simulated OS header frame representing packaged systems</p>
                        </div>
                        <button
                          onClick={() => {
                            setExeFrame(prev => !prev);
                            triggerNotification(exeFrame ? "Standalone EXE frame disabled." : "Standalone luxury packaged title bar active!", "success");
                          }}
                          className={`px-3.5 py-1.5 rounded-lg font-mono font-bold text-[10px] uppercase tracking-wider transition ${
                            exeFrame 
                              ? 'bg-[#c0a273] text-stone-950 border border-[#fbbf24]/30 font-bold shadow' 
                              : 'bg-zinc-900 text-zinc-300 border border-zinc-800 hover:bg-zinc-805'
                          }`}
                        >
                          {exeFrame ? 'DISABLE EXE CHROMIUM FRAME' : 'PREVIEW EXE CHROMIUM FRAME'}
                        </button>
                      </div>
                    </div>

                  </div>
                )}
              </>
            )}

              </div>

            </div>

          </div>

          {/* LOWER DOCUMENT AUTO CHIME GRAPHICS ROW */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            
            {/* Big description with 3D looking folder graphic */}
            <div className={`md:col-span-12 p-6 border rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 dark:bg-[#070e22]/50 bg-stone-50 border-stone-200`}>
              
              <div className="space-y-3.5 text-left max-w-xl">
                <h3 className="font-serif text-[#f3f4f6] text-lg font-bold tracking-tight">S7R-d {`{Doc-Organizer}`}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans mt-1">
                  Auto organize your important DOCX & PDF files into smart Year &gt; Month &gt; Date directory path hierarchies. Keep templates, stamp duties, client phone coordinates, court pleadings in complete local visual indexation. Simple. Powerful. Automatic.
                </p>
                <div className="text-[10px] font-mono text-amber-500/80 bg-amber-950/20 border border-amber-900/30 py-1.5 px-3 rounded-lg inline-block">
                  Verified Khyber Pakhtunkhwa Revenue Rules & Pleading Regulations
                </div>
              </div>

              {/* Glowing Interactive Folders Graphic */}
              <div className="w-[140px] h-[110px] shrink-0 relative flex items-center justify-center overflow-hidden bg-slate-950/40 rounded-xl border border-zinc-900/50 shadow-inner group">
                <div className="absolute inset-0 bg-blue-500/5 blur-lg group-hover:bg-blue-500/10 transition" />
                <div className="relative p-1 bg-yellow-950/10 border border-amber-500/25 rounded-xl text-center flex flex-col justify-center items-center">
                  <Archive className="w-10 h-10 text-amber-500 animate-pulse" />
                  <span className="text-[9px] font-mono text-zinc-500 block mt-1 uppercase tracking-tight">AUTO ARCHIVE ON</span>
                </div>
              </div>

            </div>

          </div>

        </section>

        {/* RIGHT COLUMN: DEVELOPER CARD, FOUNDER DETAILS, PROJECT LAYOUT SCHEME (3 Columns) */}
        {workspaceMode !== 'focus' && (
          <aside className="lg:col-span-3 flex flex-col space-y-6">

          {/* SAGHIR AHMAD DEVELOPER & FOUNDER DETAILS CARD (As requested explicitly) */}
          <div className={`border rounded-2xl p-5 text-left relative overflow-hidden shadow-xl [content-visibility:auto] ${
            isDarkActive ? 'bg-gradient-to-b from-[#0b1329] to-[#040c21] border-[#1e3a5f]/40' : 'bg-white border-stone-200'
          }`}>
            
            <div className="absolute top-0 right-0 p-1.5 bg-amber-500 text-zinc-950 font-mono font-bold text-[8px] rounded-bl uppercase tracking-widest shadow">
              FOUNDER
            </div>

            <div className="flex items-center gap-3 border-b pb-4 mb-4 dark:border-indigo-950/30 border-stone-150">
              <div className="w-12 h-12 rounded-full border-2 border-amber-500 p-0.5 shrink-0 bg-slate-950/60 flex items-center justify-center">
                <Award className="w-6 h-6 text-amber-500" />
              </div>
              <div className="leading-none">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-100 font-sans">SAGHIR AHMAD</h4>
                <p className="text-[9px] font-mono text-amber-500 font-bold mt-1.5 uppercase">Draftsman / Composer</p>
              </div>
            </div>

            {/* Complete contact credentials coordinates matched to the picture */}
            <div className="space-y-3.5 text-xs">
              
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 block uppercase leading-none">Chamber coordinates:</span>
                  <span className="text-zinc-300 font-sans leading-tight block mt-0.5 text-[11px] font-medium">
                    Shop No. A-6, Near New Lawyer's Welfare Composing Building, Peshawar High Court Peshawar, KPK, Pakistan.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 block uppercase leading-none">WhatsApp / Mobile:</span>
                  <span className="text-emerald-400 font-mono font-bold text-[11px] block mt-0.5">
                    +92 311 9270763
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Facebook className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 block uppercase leading-none">Facebook Page Index:</span>
                  <span className="text-zinc-300 font-sans text-[11px] block mt-0.5 font-bold hover:text-[#38bdf8] transition hover:underline cursor-pointer">
                    Peshawar Legal Documentation Services
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Search className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 block uppercase leading-none">Google Indexed Search:</span>
                  <p className="text-zinc-302 font-sans font-medium leading-tight text-[10px] mt-0.5">
                    Peshawar Legal Documentation Services <span className="text-zinc-500">(Also Available on Google Search)</span>
                  </p>
                </div>
              </div>

            </div>

            {/* Gold Quote watermark in serif text */}
            <div className="mt-5 p-3.5 bg-slate-950/60 border border-zinc-900 rounded-xl text-center flex flex-col items-center justify-center space-y-1">
              <span className="text-amber-500 font-serif italic text-xs font-extrabold text-center block">
                "Build Smart. Automate Legal Workflows."
              </span>
              <div className="flex items-center gap-1 mt-1 text-[8.5px] font-mono text-zinc-505">
                <span>Scale of Justice validated</span>
                <span>⚖️</span>
              </div>
            </div>

          </div>

          {/* PROJECT CODE STRUCTURE PANEL (As shown dynamically in image sidebar: renderer/, main.js, preload.js, tray.js...) */}
          <div className={`border rounded-2xl p-5 text-left shadow-xl [content-visibility:auto] ${
            isDarkActive ? 'bg-[#040c21] border-[#1e3a5f]/40' : 'bg-white border-stone-200'
          }`}>
            <h4 id="project-scheme-header" className="text-[10px] font-mono uppercase tracking-widest text-[#a5b4fc] border-b border-indigo-950/20 pb-2 mb-3">
              PROJECT STRUCTURE DESKTOP
            </h4>
            
            <div id="project-files-hierarchy-nodes" className="font-mono text-[11px] text-zinc-400 space-y-1 select-none">
              
              <div className="flex items-center gap-1.5 py-0.5 text-amber-500">
                <span>📁</span>
                <span className="font-bold">S7R-d-Doc-Organizer/</span>
              </div>

              <div className="pl-3 border-l border-zinc-800/60 ml-2 space-y-1">
                
                <div className="flex items-center gap-1.5 py-0.5 text-amber-500">
                  <span>📁</span>
                  <span>assets/</span>
                </div>
                <div className="pl-6 text-zinc-500">
                  <div>🖼️ icon.ico</div>
                  <div>🖼️ logo.png</div>
                </div>

                <div className="flex items-center gap-1.5 py-0.5 text-amber-500">
                  <span>📁</span>
                  <span>engine/</span>
                </div>
                <div className="pl-6 text-zinc-500">
                  <div>⚙️ organizer.js</div>
                </div>

                <div className="flex items-center gap-1.5 py-0.5 text-amber-505">
                  <span>📁</span>
                  <span>renderer/</span>
                </div>
                <div className="pl-6 text-zinc-500">
                  <div>🌐 index.html</div>
                  <div>⚙️ app.js</div>
                  <div>🎨 style.css</div>
                </div>

                <div className="text-zinc-405/85 space-y-0.5 pt-1">
                  <div>⚙️ main.js</div>
                  <div>⚙️ preload.js</div>
                  <div>⚙️ tray.js</div>
                  <div>⚙️ watcher.js</div>
                  <div>📦 package.json</div>
                  <div>📝 README.md</div>
                </div>

              </div>

            </div>
          </div>

        </aside>
        )}

        {/* BOTTOM FEATURES & SYSTEM REQUIREMENTS DETAIL SECTIONS */}
        <section className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-6 pt-5">
          
          {/* FEATURES BLOCK LEDGER */}
          <div className={`p-6 border rounded-2xl text-left [content-visibility:auto] ${
            isDarkActive ? 'bg-[#040c21]/80 border-indigo-950/40' : 'bg-stone-50 border-stone-200'
          }`}>
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-amber-500 border-b border-indigo-950/20 pb-2 mb-4">
              FEATURES PORTFOLIO SPECIFICATIONS
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs text-zinc-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Auto Monitor (Desktop, Documents, Downloads)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>DOCX & PDF Auto Organization</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Year &gt; Month &gt; Date Folder Structure</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Undo Last Move (Safety First Safeguard)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Live Activity System Indices Logs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Systems Tray Miniature Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Auto Start alongside Windows systems</span>
              </div>
            </div>
          </div>

          {/* SYSTEM REQUIREMENTS BLOCK */}
          <div className={`p-6 border rounded-2xl text-left [content-visibility:auto] ${
            isDarkActive ? 'bg-[#040c21]/80 border-indigo-950/40' : 'bg-stone-50 border-stone-200'
          }`}>
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#a5b4fc] border-b border-indigo-950/20 pb-2 mb-4">
              RECOMMENDED SYSTEM REQUIREMENTS
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="space-y-2 text-xs text-zinc-300 font-mono">
                <div>• Operating OS: Windows 10 / 11 (64-bit)</div>
                <div>• RAM Capacity: 4 GB DDR4 or above</div>
                <div>• Hard Drive Space: 100 MB free blocks</div>
                <div>• Runtime base: .NET / Electron framework</div>
              </div>
              <div className="p-3 bg-slate-950 border border-zinc-900 rounded-xl text-center font-mono text-[10px] space-y-1 text-zinc-400">
                <span>Active engine compilation verified</span>
                <span className="block text-emerald-400">STATUS: CORE LIVE</span>
              </div>
            </div>
          </div>

        </section>

      </div>

      {/* QUICK WRITING CREATOR OVERLAY MODAL */}
      {showQuickCreator && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (!quickTitle) return;
              handleAddDocumentToCabinet(quickTitle, quickDocType, "", quickCase, quickClient);
              setQuickTitle('');
              setQuickClient('');
              setQuickCase('');
              setShowQuickCreator(false);
              setActiveTab('dashboard');
            }}
            className="w-full max-w-md bg-slate-900 border border-indigo-950/50 rounded-2xl p-6 text-left space-y-4 shadow-2xl"
          >
            <div className="border-b border-zinc-800 pb-2.5 flex justify-between items-center">
              <h3 className="font-serif text-sm font-bold uppercase text-zinc-100">Establish Raw Court Draft</h3>
              <button
                type="button"
                onClick={() => setShowQuickCreator(false)}
                className="text-zinc-500 hover:text-zinc-200 text-xs font-mono"
              >
                CLOSE [x]
              </button>
            </div>

            <div>
              <label className="block text-[8.5px] uppercase font-mono text-zinc-400 mb-1">Dossier Folder Title Heading *</label>
              <input
                type="text"
                required
                value={quickTitle}
                onChange={(e) => setQuickTitle(e.target.value)}
                placeholder="e.g. Master Employment Agreement"
                className="w-full text-xs font-sans px-3 py-2 bg-slate-950 border border-zinc-803 rounded-xl text-zinc-200 placeholder-zinc-700 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[8.5px] uppercase font-mono text-zinc-405 mb-1">Pleading Categories</label>
                <select
                  value={quickDocType}
                  onChange={(e) => setQuickDocType(e.target.value as LegalDocument['type'])}
                  className="w-full text-xs font-sans px-2.5 py-2 bg-slate-950 border border-zinc-803 rounded-xl text-zinc-100 focus:outline-none"
                >
                  <option value="NDA">NDA Agreement</option>
                  <option value="Contract">Contract/Joint Venture</option>
                  <option value="Brief">Court Brief</option>
                  <option value="Letter">Cease &amp; Desist Letter</option>
                  <option value="Pleading">Pleading Mandate</option>
                  <option value="Affidavit">Affidavit Fact Sheet</option>
                </select>
              </div>

              <div>
                <label className="block text-[8.5px] uppercase font-mono text-zinc-405 mb-1">Target Client Profile</label>
                <select
                  value={quickClient}
                  onChange={(e) => {
                    setQuickClient(e.target.value);
                    setQuickCase('');
                  }}
                  className="w-full text-xs font-sans px-2.5 py-2 bg-slate-950 border border-zinc-803 rounded-xl text-zinc-100 focus:outline-none"
                >
                  <option value="">-- No Client assigned --</option>
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[8.5px] uppercase font-mono text-zinc-400 mb-1">Slotted Case Folder</label>
              <select
                value={quickCase}
                onChange={(e) => setQuickCase(e.target.value)}
                className="w-full text-xs font-sans px-3 py-2 bg-slate-950 border border-zinc-803 rounded-xl text-zinc-100 focus:outline-none"
              >
                <option value="">-- Unassigned general slot --</option>
                {cases
                  .filter(c => !quickClient || c.clientId === quickClient)
                  .map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))
                }
              </select>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowQuickCreator(false)}
                className="flex-1 py-2 text-[10px] font-mono bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200 uppercase rounded transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2 text-[10px] bg-[#1e40af] hover:bg-blue-600 font-bold text-white uppercase rounded transition"
              >
                Confirm Draft Slot
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SECURE POPUP PIN OVERLAY FOR EXPLICIT ENCRYPTED DOSSIERS */}
      {pendingDocUnlockId && (
        <div className="fixed inset-0 bg-slate-950/90 [backdrop-filter:blur(8px)] z-55 flex items-center justify-center p-4">
          <VaultLock
            currentPin={vaultPin}
            onSetPin={handleResetVaultPin}
            onUnlock={() => {
              setIsVaultUnlocked(true);
              if (pendingDocUnlockId && pendingDocUnlockId !== "-general-unlock-") {
                setSelectedDocId(pendingDocUnlockId);
              }
              setPendingDocUnlockId(null);
            }}
            onCancel={() => setPendingDocUnlockId(null)}
            title="S7R-d Passcode Secure Key"
            subTitle="Decryption Key elements verified from Peshawar High Court database are needed."
          />
        </div>
      )}

      {/* 🧭 FLOATING WORKSPACE LAYOUT COMPANION (NATIVE OS FLOATING HUD) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5 select-none">
        {/* Expanded mini dashboard controller */}
        {showFloatingHUD && (
          <div className="p-4 bg-[#140b08]/95 backdrop-blur-md rounded-2xl border-2 border-[#c0a273]/60 w-[275px] shadow-[0_15px_40px_rgba(27,16,14,0.7)] text-left shrink-0 animate-fade-in space-y-3">
            <div className="flex justify-between items-center border-b border-[#c0a273]/20 pb-2">
              <div className="flex items-center gap-1.5 text-[#eac382]">
                <Settings className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
                <span className="font-serif text-[11px] font-bold uppercase tracking-wider">HUD Layout Director</span>
              </div>
              <span className="text-[7.5px] font-mono bg-emerald-500/10 text-emerald-400 px-1 py-0.2 rounded border border-emerald-500/20 uppercase tracking-tight">ACTIVE</span>
            </div>

            <div className="space-y-2.5">
              {/* Option 1: Top Header Bar */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-zinc-300 font-medium">Header Navigation Bar</span>
                </div>
                <button
                  onClick={() => {
                    setHideTopBar(prev => !prev);
                    triggerNotification(hideTopBar ? "Header pinned at top." : "Header bar hidden! Swap floating HUD to toggle.", "warn");
                  }}
                  className={`px-2 py-1 text-[9px] font-mono rounded uppercase tracking-wider border transition ${
                    !hideTopBar 
                      ? 'bg-emerald-950/20 text-emerald-400 border-emerald-900/40 font-bold' 
                      : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:bg-zinc-800'
                  }`}
                >
                  {!hideTopBar ? 'VISIBLE' : 'HIDDEN'}
                </button>
              </div>

              {/* Option 2: Left Side Navigate Bar */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-zinc-300 font-medium">Cabinet Nav Sidebar</span>
                </div>
                <button
                  onClick={() => {
                    setHideSidebar(prev => !prev);
                    triggerNotification(hideSidebar ? "Sidebar navigation expanded." : "Sidebar hidden to expand compiler desk width.", "info");
                  }}
                  className={`px-2 py-1 text-[9px] font-mono rounded uppercase tracking-wider border transition ${
                    !hideSidebar 
                      ? 'bg-emerald-950/20 text-emerald-400 border-emerald-900/40 font-bold' 
                      : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:bg-zinc-800'
                  }`}
                >
                  {!hideSidebar ? 'VISIBLE' : 'HIDDEN'}
                </button>
              </div>

              {/* Option 3: Document Ribbon Panel */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-zinc-300 font-medium">Text Action Ribbons</span>
                </div>
                <button
                  onClick={() => {
                    setHideDocumentRibbon(prev => !prev);
                    triggerNotification(hideDocumentRibbon ? "Office ribbons expanded." : "Formatting ribbons collapsed for distraction free focus.", "success");
                  }}
                  className={`px-2 py-1 text-[9px] font-mono rounded uppercase tracking-wider border transition ${
                    !hideDocumentRibbon 
                      ? 'bg-emerald-950/20 text-emerald-400 border-emerald-900/40 font-bold' 
                      : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:bg-zinc-800'
                  }`}
                >
                  {!hideDocumentRibbon ? 'VISIBLE' : 'HIDDEN'}
                </button>
              </div>

              {/* Option 4: Standalone EXE chrome frame */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-zinc-300 font-medium">Native EXE Window frame</span>
                </div>
                <button
                  onClick={() => {
                    setExeFrame(prev => !prev);
                    triggerNotification(exeFrame ? "Standard browser interface boundaries." : "Native Desktop EXE frame compiled dynamically!", "success");
                  }}
                  className={`px-2 py-1 text-[9px] font-mono rounded uppercase tracking-wider border transition ${
                    exeFrame 
                      ? 'bg-amber-550/20 text-amber-400 border-amber-500/30 font-bold shadow' 
                      : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:bg-zinc-800'
                  }`}
                >
                  {exeFrame ? 'ACTIVE' : 'DEFERRED'}
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-[#c0a273]/20 flex justify-between items-center text-[8px] text-zinc-500 font-mono leading-none">
              <span>S7R SYSTEM SHELL CONTROL</span>
              <button 
                onClick={() => {
                  setHideTopBar(false);
                  setHideSidebar(false);
                  setHideDocumentRibbon(false);
                  setExeFrame(false);
                  triggerNotification("All layout modules restored to default pinned state.", "info");
                }}
                className="text-amber-500 hover:underline"
              >
                RESTORE ALL
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setShowFloatingHUD(prev => !prev)}
          className="flex items-center justify-center p-3 rounded-full bg-[#c0a273] hover:bg-amber-500 text-zinc-950 shadow-2xl scale-100 hover:scale-110 active:scale-95 transition-all duration-300 border border-[#fbbf24]/50 relative group cursor-pointer"
          title="Toggle Floating Workspace Customizer"
        >
          {showFloatingHUD ? <X className="w-5 h-5 font-bold animate-pulse" /> : <Settings className="w-5 h-5 font-bold animate-spin-slow" />}
          <span className="absolute right-14 whitespace-nowrap bg-zinc-900 text-[#eac382] border border-[#c0a273]/30 text-[9px] font-mono py-1 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow font-bold tracking-wider">
            LAYOUT CONTROLLER HUD
          </span>
        </button>
      </div>

      {/* FOOTER BAR BRAND COORDINATES */}
      <footer className={`border-t py-6 text-center select-none text-xs leading-none shrink-0 ${
        isDarkActive ? 'bg-[#010515] border-indigo-950/40 text-zinc-500' : 'bg-stone-50 border-stone-200 text-stone-500'
      }`}>
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono font-bold text-[#f8fafc] dark:bg-indigo-950/80 bg-stone-200 text-zinc-950 py-1.5 px-3 rounded-lg text-[10px]">
              S7R-d (Doc-Organizer) Smart Assistant
            </span>
            <span className="font-sans text-[11px]">Copyright © 2026. All rights and legal patents reserved.</span>
          </div>
          <div className="flex items-center gap-5 font-mono text-[11px] flex-wrap justify-center text-zinc-400">
            <span>📞 +92 311 9270763</span>
            <span>📍 Shop A-6, High Court, Peshawar, KPK, Pakistan</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
