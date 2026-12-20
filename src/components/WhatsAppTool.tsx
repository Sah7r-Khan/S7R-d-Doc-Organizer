/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, MessageSquare, Phone, User, CheckCheck, Clock, FileText, 
  Trash2, Copy, ExternalLink, Smile, Paperclip, Check, Mic, X,
  Play as PlayIcon, Pause, Search, QrCode, Lock, ShieldCheck, Heart, UserCheck
} from 'lucide-react';
import { LegalDocument, ClientProfile } from '../types';

interface WhatsAppToolProps {
  documents: LegalDocument[];
  clients: ClientProfile[];
  activeDocument: LegalDocument | null;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'contact';
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  isAudio?: boolean;
  audioDuration?: string;
  isPlaying?: boolean;
}

interface ChatThread {
  id: string;
  name: string;
  phone: string;
  status: string;
  avatarBg: string;
  initials: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export default function WhatsAppTool({ documents, clients, activeDocument }: WhatsAppToolProps) {
  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('s7rd_wa_logged') === 'true';
  });
  const [phoneNumberInput, setPhoneNumberInput] = useState<string>('+92 311 9270763');
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpInput, setOtpInput] = useState<string>('');
  const [isScanningQR, setIsScanningQR] = useState<boolean>(false);
  
  // Chat workstation states
  const [activeThreadId, setActiveThreadId] = useState<string>('c-1');
  const [sidebarSearch, setSidebarSearch] = useState<string>('');
  const [typedMessage, setTypedMessage] = useState<string>('');
  
  // Recording states
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingSeconds, setRecordingSeconds] = useState<number>(0);
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize Threads with real Peshawar court litigants
  const [threads, setThreads] = useState<ChatThread[]>(() => {
    const cached = localStorage.getItem('s7rd_wa_threads_db');
    if (cached) return JSON.parse(cached);
    return [
      {
        id: 'c-1',
        name: 'Malik Jahangir Khan (Client - Peshawar Res)',
        phone: '+92 333 9112233',
        status: 'Online High Court',
        avatarBg: 'bg-emerald-700',
        initials: 'MJ',
        unreadCount: 0,
        messages: [
          {
            id: 'm1',
            sender: 'contact',
            text: 'Assalam-o-Alaikum Advocate Saghir Sahib! Have we compiled the commercial tenancy agreement regarding University Road Plaza?',
            timestamp: '10:02 AM',
            status: 'read'
          },
          {
            id: 'm2',
            sender: 'user',
            text: 'Walaikum-Assalam Malik Sahib! Yes, compiled and safe in S7R-d workspace. Under verification protocols now.',
            timestamp: '10:14 AM',
            status: 'read'
          },
          {
            id: 'm3',
            sender: 'contact',
            text: 'Excellent. Please send over the brief, I will sign it once back from Peshawar High Court.',
            timestamp: '10:16 AM',
            status: 'read'
          }
        ]
      },
      {
        id: 'c-2',
        name: 'Gul Zaman Shinwari (Director Swat Marble)',
        phone: '+92 311 9270763',
        status: 'Active Tehsil Kabal',
        avatarBg: 'bg-indigo-700',
        initials: 'GZ',
        unreadCount: 1,
        messages: [
          {
            id: 'm4',
            sender: 'contact',
            text: 'Advocate Sahib, did the Mines registrar sign-off the Surveyor Boundary Survey Report?',
            timestamp: '09:30 AM',
            status: 'read'
          },
          {
            id: 'm5',
            sender: 'user',
            text: 'Yes, surveyor block coordinates are successfully registered. I have saved it in the chronological dockets.',
            timestamp: '09:45 AM',
            status: 'read'
          },
          {
            id: 'm6',
            sender: 'contact',
            text: 'Thank you, waiting for final stamp verification brief!',
            timestamp: '09:47 AM',
            status: 'delivered'
          }
        ]
      },
      {
        id: 'c-3',
        name: 'Sessions Judge (District Peshawar)',
        phone: '+92 300 5511223',
        status: 'In Chambers',
        avatarBg: 'bg-amber-800',
        initials: 'SJ',
        unreadCount: 0,
        messages: [
          {
            id: 'm7',
            sender: 'contact',
            text: 'Advocate Saghir, please ensure the Sec 497 Bail arguments references are submitted by 12:00 PM tomorrow.',
            timestamp: 'Yesterday',
            status: 'read'
          },
          {
            id: 'm8',
            sender: 'user',
            text: 'Undisputed, Honor. Full pleading briefs along with 100 PKR General stamp dockets are indexed.',
            timestamp: 'Yesterday',
            status: 'read'
          }
        ]
      },
      {
        id: 'c-4',
        name: 'Muhammad Khalid (Revenue Registrar KPK)',
        phone: '+92 345 6123456',
        status: 'Busy Mutation Center',
        avatarBg: 'bg-rose-700',
        initials: 'MK',
        unreadCount: 0,
        messages: [
          {
            id: 'm9',
            sender: 'contact',
            text: 'Inteqal mutation records number 651 are approved from our end. Let me know when you initiate stamp checks.',
            timestamp: '2 Days Ago',
            status: 'read'
          }
        ]
      }
    ];
  });

  // Save to persistent storage
  useEffect(() => {
    localStorage.setItem('s7rd_wa_threads_db', JSON.stringify(threads));
  }, [threads]);

  // Handle active document briefing automatic pre-generation
  useEffect(() => {
    if (activeDocument && isLoggedIn) {
      // Find corresponding client or select active thread
      const pClient = clients.find(c => c.id === activeDocument.clientId);
      if (pClient) {
        // Try to match or create thread
        const matchedThread = threads.find(t => t.phone.replace(/[^0-9]/g, '').includes(pClient.phone.replace(/[^0-9]/g, '')));
        if (matchedThread) {
          setActiveThreadId(matchedThread.id);
        }
      }

      const rawBrief = `*S7R-D SMART DOSSIER TRANSMITTAL BRIEF*\n\n*Document:* ${activeDocument.title}\n*Class Code:* ${activeDocument.type}\n*Status:* Compiled & Stamp Sealed\n*Peshawar Circle:* KPK High Court Litigation, Pakistan\n\nRespected Litigant,\n\nPlease review this revised pleading copy compiled under standard Revenue Guidelines by Senior Advocate Saghir Ahmad Khan, Peshawar High Court. The ledger is logged in chronological archive folder directories.`;
      setTypedMessage(rawBrief);
    }
  }, [activeDocument, clients, isLoggedIn]);

  // Simulated OTP login trigger
  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumberInput) return;
    setOtpSent(true);
    alert(`Simulation OTP passcode: "786" dispatched to ${phoneNumberInput} successfully!`);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput === '786' || otpInput === '123') {
      setIsLoggedIn(true);
      localStorage.setItem('s7rd_wa_logged', 'true');
    } else {
      alert("Invalid verification code! Please use simulated code: 786");
    }
  };

  const handleQRScanSimulation = () => {
    setIsScanningQR(true);
    setTimeout(() => {
      setIsLoggedIn(true);
      localStorage.setItem('s7rd_wa_logged', 'true');
      setIsScanningQR(false);
    }, 2000);
  };

  const logoutS7rdWhatsApp = () => {
    setIsLoggedIn(false);
    localStorage.setItem('s7rd_wa_logged', 'false');
    setOtpSent(false);
    setOtpInput('');
  };

  // Recording timer tick
  useEffect(() => {
    if (isRecording) {
      recordingTimerRef.current = setInterval(() => {
        setRecordingSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
      setRecordingSeconds(0);
    }
    return () => {
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    };
  }, [isRecording]);

  // Audio simulation playback toggler
  const togglePlayAudio = (messageId: string) => {
    setThreads(prev => {
      return prev.map(t => {
        if (t.id === activeThreadId) {
          const updatedMsg = t.messages.map(m => {
            if (m.id === messageId) {
              return { ...m, isPlaying: !m.isPlaying };
            }
            return { ...m, isPlaying: false };
          });
          return { ...t, messages: updatedMsg };
        }
        return t;
      });
    });
  };

  // Submit standard text messaging
  const handleSendMessage = () => {
    if (!typedMessage.trim() && !isRecording) return;
    
    const today = new Date();
    const timeStr = today.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const activeThr = threads.find(t => t.id === activeThreadId);
    if (!activeThr) return;

    let newMsg: ChatMessage;

    if (isRecording) {
      // Complete as Voice note
      const durationFormatted = `${Math.floor(recordingSeconds / 60)}:${String(recordingSeconds % 60).padStart(2, '0')}`;
      newMsg = {
        id: `m-voice-${Date.now()}`,
        sender: 'user',
        text: `🎤 Voice note (${durationFormatted})`,
        timestamp: timeStr,
        status: 'sent',
        isAudio: true,
        audioDuration: durationFormatted || "0:04",
        isPlaying: false
      };
      setIsRecording(false);
    } else {
      // General text message
      newMsg = {
        id: `m-${Date.now()}`,
        sender: 'user',
        text: typedMessage,
        timestamp: timeStr,
        status: 'sent'
      };
      setTypedMessage('');
    }

    // Direct mutation
    const updatedThreads = threads.map(t => {
      if (t.id === activeThreadId) {
        return {
          ...t,
          messages: [...t.messages, newMsg]
        };
      }
      return t;
    });

    setThreads(updatedThreads);

    // Simulated real-time responder tick in 1.8 seconds!
    setTimeout(() => {
      const respTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const clientResponses: Record<string, string> = {
        'c-1': 'Assalam-o-Alaikum Advocate Sahib. Tenancy agreement parameters verified! Submitting KPK Stamp duty paper fee immediately and sending mutation files.',
        'c-2': 'JazakAllah Khair Senior Advocate! S7R-d automation has saved us significant coordination overhead in Swat blocks. Please keep me updated.',
        'c-3': 'Ahmad Khan Sahib, references noted. Good luck with tomorrow\'s PHC prosecution roster.',
        'c-4': 'Records updated in Peshawar Mutation Registry ledger. I am organizing the registry folders.'
      };

      const responseText = clientResponses[activeThreadId] || 'Assalam-o-Alaikum, document received with thanks! High-Court drafting looks amazing.';
      
      const replyMsg: ChatMessage = {
        id: `m-reply-${Date.now()}`,
        sender: 'contact',
        text: responseText,
        timestamp: respTime,
        status: 'read'
      };

      setThreads(prev => {
        return prev.map(t => {
          if (t.id === activeThreadId) {
            // Also tick previous message to 'read' state!
            const readM = t.messages.map(m => m.id === newMsg.id ? { ...m, status: 'read' as const } : m);
            return {
              ...t,
              messages: [...readM, replyMsg]
            };
          }
          return t;
        });
      });
    }, 1800);
  };

  const handleClearChatHistory = () => {
    if (window.confirm("Do you want to wipe local chat archive safety records for this client?")) {
      setThreads(prev => prev.map(t => t.id === activeThreadId ? { ...t, messages: [] } : t));
    }
  };

  const activeThread = threads.find(t => t.id === activeThreadId) || threads[0];
  const filteredThreads = threads.filter(t => 
    t.name.toLowerCase().includes(sidebarSearch.toLowerCase()) || 
    t.phone.includes(sidebarSearch)
  );

  // Render Login Splash screen if not authenticated
  if (!isLoggedIn) {
    return (
      <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-900 flex flex-col justify-center items-center text-center min-h-[500px]">
        <div className="max-w-md w-full bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          {/* Wave background lights */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#01411C]/10 rounded-full blur-3xl" />
          
          <div className="flex justify-center mb-6 relative">
            <div className="w-14 h-14 bg-[#01411C] rounded-2xl flex items-center justify-center border border-emerald-900 shadow-lg">
              <MessageSquare className="w-7 h-7 text-emerald-400" />
            </div>
            {/* Tiny glowing beacon */}
            <span className="absolute top-1/4 right-[42%] flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>

          <h2 className="font-serif font-extrabold text-lg text-zinc-100 mb-1">WhatsApp Legal Gateway</h2>
          <p className="text-xs text-zinc-400 font-sans mb-6">
            Saghir Ahmad's Professional Document Composition & Drafting Suite. Synchronize chronologically organized court files and bills directly with Peshawar lawyers and public clients.
          </p>

          {isScanningQR ? (
            <div className="flex flex-col items-center py-6 space-y-4">
              <QrCode className="w-32 h-32 text-emerald-400 animate-pulse border border-emerald-900/50 p-2 rounded-xl bg-zinc-950" />
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest font-bold block animate-bounce">
                  Scanning S7R-d Handshake QR...
                </span>
                <p className="text-[10px] text-zinc-500 font-sans">Verify connection key on your mobile device</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
              {/* Option A: Phone verification */}
              <div className="p-4 bg-zinc-950 rounded-2xl border border-zinc-850 flex flex-col justify-between text-left space-y-3">
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold block">Option 1: Phone Code</span>
                
                {!otpSent ? (
                  <form onSubmit={handleRequestOtp} className="space-y-2">
                    <input
                      type="text"
                      value={phoneNumberInput}
                      onChange={(e) => setPhoneNumberInput(e.target.value)}
                      placeholder="+92 311 9270763"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-xs font-mono text-zinc-100"
                    />
                    <button type="submit" className="w-full py-2 bg-[#01411C] hover:bg-emerald-800 text-stone-100 text-[10px] font-bold uppercase rounded-lg transition">
                      Dispatch OTP
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-2">
                    <input
                      type="text"
                      required
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      placeholder="Sim Code (786)"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-xs text-center tracking-widest font-mono text-emerald-400"
                    />
                    <button type="submit" className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 text-[10px] font-bold uppercase rounded-lg transition">
                      Verify & Log In
                    </button>
                  </form>
                )}
              </div>

              {/* Option B: QR Scanning */}
              <div 
                onClick={handleQRScanSimulation}
                className="p-4 bg-zinc-950 rounded-2xl border border-zinc-850 hover:border-emerald-600 transition cursor-pointer flex flex-col justify-center items-center text-center space-y-2"
              >
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                  <QrCode className="w-5 h-5 text-zinc-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-300 font-bold block">Option 2: Direct Scan</span>
                  <span className="text-[9px] text-zinc-500 block">Tap to simulate standard scanner scan</span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-zinc-850 flex justify-between items-center text-[9px] font-mono text-zinc-650">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Secure Encryption
            </span>
            <span>Version: S7Rd-WA-9.2</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden h-[540px]">
      
      {/* 1. SIDEBAR: Active Chats List Directory (4 columns) */}
      <div className="lg:col-span-4 bg-zinc-950 border-r border-zinc-900 flex flex-col min-w-0 h-full">
        {/* User Account Identity Card */}
        <div className="p-3 bg-zinc-900/40 border-b border-zinc-900 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#01411C] p-0.5 border border-emerald-505 shadow flex items-center justify-center font-bold text-xs shrink-0 text-white">
              SA
            </div>
            <div className="text-left min-w-0">
              <h4 className="text-[11px] font-bold font-sans text-zinc-200 truncate leading-none">Saghir Ahmad</h4>
              <span className="text-[9px] font-mono text-emerald-400 mt-0.5 block truncate">Master Law Composer & Document Drafter</span>
            </div>
          </div>
          <button 
            onClick={logoutS7rdWhatsApp}
            className="text-[9px] font-mono tracking-wider bg-zinc-955 hover:bg-zinc-800 text-zinc-400 hover:text-red-400 p-1 px-2 rounded-lg border border-zinc-800 transition"
          >
            Disconnect
          </button>
        </div>

        {/* Search Chats Input */}
        <div className="p-2 border-b border-zinc-900/60 flex items-center bg-zinc-950 relative">
          <Search className="absolute left-4 top-4.5 w-3.5 h-3.5 text-zinc-650" />
          <input
            type="text"
            value={sidebarSearch}
            onChange={(e) => setSidebarSearch(e.target.value)}
            placeholder="Search contacts, clients, judges..."
            className="w-full bg-zinc-900 border border-zinc-850 py-1.5 pl-9 pr-3 rounded-xl text-xs text-zinc-200 placeholder-zinc-700 font-sans focus:outline-none"
          />
        </div>

        {/* Lists of contact threads */}
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-900/60 bg-zinc-950/20">
          {filteredThreads.map(thr => {
            const lastMsg = thr.messages[thr.messages.length - 1];
            const isActive = thr.id === activeThreadId;
            return (
              <div
                key={thr.id}
                onClick={() => setActiveThreadId(thr.id)}
                className={`p-3 text-left flex gap-2.5 cursor-pointer transition ${
                  isActive ? 'bg-[#01411C]/15 border-l-4 border-emerald-500' : 'hover:bg-zinc-900/30'
                }`}
              >
                <div className={`w-9 h-9 rounded-full ${thr.avatarBg} text-white font-bold flex items-center justify-center text-xs shadow shrink-0 select-none`}>
                  {thr.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h5 className="text-[11.5px] font-bold text-zinc-250 truncate">{thr.name}</h5>
                    <span className="text-[8.5px] font-mono text-zinc-500 shrink-0">{lastMsg ? lastMsg.timestamp : '—'}</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 truncate leading-snug">
                    {lastMsg ? lastMsg.text : 'No messages compiled yet.'}
                  </p>
                </div>
                {thr.unreadCount > 0 && !isActive && (
                  <div className="self-center shrink-0 w-4 h-4 bg-emerald-550 text-zinc-950 rounded-full flex items-center justify-center text-[8px] font-bold">
                    {thr.unreadCount}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. CHAT AREA: Interactive Conversation Room (8 columns) */}
      <div className="lg:col-span-8 bg-zinc-950 flex flex-col grow min-w-0 h-full relative">
        
        {/* Chat Conversation Area Header */}
        <div className="p-3 bg-zinc-900/60 border-b border-zinc-900 flex justify-between items-center text-left select-none shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`w-9 h-9 rounded-full ${activeThread.avatarBg} text-white font-bold flex items-center justify-center text-xs shadow shrink-0`}>
              {activeThread.initials}
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-zinc-150 leading-none truncate">{activeThread.name}</h4>
              <span className="text-[9px] font-mono text-emerald-400 mt-1 block leading-none">
                ● {activeThread.status}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleClearChatHistory}
              className="p-1 px-2.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-[9px] font-mono uppercase text-zinc-400 hover:text-red-400 rounded-lg transition"
              title="Clear secure logs"
            >
              Clear Records
            </button>
          </div>
        </div>

        {/* Message Stream Bubbles Display */}
        <div className="flex-1 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat bg-opacity-[0.03] overflow-y-auto p-4 space-y-3.5 flex flex-col justify-end min-h-0 [content-visibility:auto]">
          {/* Default Encryption Privacy Warning */}
          <div className="mx-auto max-w-sm bg-zinc-900/80 border border-zinc-850 p-2 rounded-xl text-center flex items-center gap-2 select-none justify-center">
            <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="text-[9px] font-sans text-zinc-400 leading-none">
              S7R-d locks legal sync. Calls and chats are secured locally.
            </span>
          </div>

          {activeThread.messages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-10 select-none">
              <MessageSquare className="w-8 h-8 text-zinc-800 mb-2" />
              <p className="text-[10px] font-mono text-zinc-600">Secure record clean. Press record or write draft brief update is ready.</p>
            </div>
          ) : (
            <div className="space-y-3 overflow-y-auto max-h-[320px] flex-1 flex flex-col scrollbar-thin">
              {activeThread.messages.map((m) => {
                const isUser = m.sender === 'user';
                return (
                  <div 
                    key={m.id}
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed text-left shadow relative flex flex-col space-y-1 ${
                      isUser 
                        ? 'self-end bg-[#01411C]/80 border border-[#01411C] rounded-tr-none text-zinc-100' 
                        : 'self-start bg-zinc-900 border border-zinc-800 rounded-tl-none text-zinc-250'
                    }`}
                  >
                    {/* Render Audio Play icon block custom if Voice note */}
                    {m.isAudio ? (
                      <div className="flex items-center gap-2 py-1 select-none min-w-[200px]">
                        <button
                          onClick={() => togglePlayAudio(m.id)}
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                            isUser ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-850 text-emerald-400'
                          }`}
                        >
                          {m.isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <PlayIcon className="w-3.5 h-3.5 fill-current ml-0.5" />}
                        </button>
                        
                        {/* Audio track simulator bar */}
                        <div className="flex-grow flex items-center gap-0.5 h-6">
                          {[5, 12, 18, 10, 24, 15, 8, 19, 14, 21, 6, 17, 10, 4, 12].map((height, bIdx) => (
                            <span 
                              key={bIdx} 
                              style={{ height: `${m.isPlaying ? Math.max(4, height + Math.sin(Date.now() + bIdx) * 6) : 4}px` }}
                              className={`w-0.5 rounded transition-all duration-300 ${
                                isUser ? 'bg-emerald-300' : 'bg-zinc-600'
                              }`} 
                            />
                          ))}
                        </div>

                        <span className="text-[9px] font-mono text-zinc-400 shrink-0 select-none">
                          {m.audioDuration || "0:04"}
                        </span>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap font-sans selection:bg-emerald-900">{m.text}</p>
                    )}

                    <div className="flex justify-end items-center gap-1 text-[8px] font-mono select-none self-end pt-1">
                      <span className="text-zinc-500">{m.timestamp}</span>
                      {isUser && (
                        m.status === 'read' ? (
                          <CheckCheck className="w-3 h-3 text-blue-400" />
                        ) : m.status === 'delivered' ? (
                          <CheckCheck className="w-3 h-3 text-zinc-400" />
                        ) : (
                          <Check className="w-3 h-3 text-zinc-550" />
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 3. BOTTOM: Audio Wave Analyzer Layout or text controls input wrapper */}
        <div className="p-3 bg-zinc-900 border-t border-zinc-900 select-none shrink-0">
          {isRecording ? (
            /* Recording active, show bouncing spectrum visual bars */
            <div className="flex items-center justify-between bg-zinc-950 p-2.5 border border-red-900/60 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-600 animate-ping shrink-0" />
                <span className="text-[10px] font-mono text-rose-500 uppercase tracking-widest font-bold">
                  Recording Audio Note: {Math.floor(recordingSeconds / 60)}:{String(recordingSeconds % 60).padStart(2, '0')}s
                </span>
                
                {/* Spectral analyzer wave loops */}
                <div className="flex items-center gap-0.5 h-4 px-2">
                  {[10, 20, 15, 28, 8, 22, 14, 25, 12, 17, 30, 4].map((h, i) => (
                    <span 
                      key={i} 
                      style={{ 
                        height: `${h}px`,
                        animationDelay: `${i * 0.1}s`
                      }} 
                      className="w-0.5 bg-rose-500 rounded animate-bounce shrink-0" 
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsRecording(false)}
                  className="p-1 px-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-500 hover:text-white text-[10px] font-mono uppercase rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSendMessage}
                  className="p-1 px-3 bg-rose-600 hover:bg-rose-500 text-stone-100 text-[10px] font-bold uppercase rounded-lg transition-all"
                >
                  Send Outbox
                </button>
              </div>
            </div>
          ) : (
            /* General text input controls Form bar */
            <div className="flex gap-2.5 items-center">
              <div className="flex items-center gap-2 shrink-0">
                <Smile className="w-5 h-5 text-zinc-500 cursor-pointer hover:text-white shrink-0 transition-colors" />
                <Paperclip className="w-5 h-5 text-zinc-500 cursor-pointer hover:text-white shrink-0 transition-colors" />
              </div>

              <div className="flex-1 relative flex items-center">
                <textarea
                  id="whatsapp-chat-main-textarea"
                  rows={1}
                  value={typedMessage}
                  onChange={(e) => setTypedMessage(e.target.value)}
                  placeholder="Type legal notice or send PHC updates..."
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-[#01411C] focus:outline-none p-2 px-3 text-xs text-zinc-100 placeholder-zinc-700 rounded-xl leading-relaxed resize-none font-sans scrollbar-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
              </div>

              {/* MIC button or SEND icon */}
              {!typedMessage.trim() ? (
                <button
                  type="button"
                  onClick={() => setIsRecording(true)}
                  className="w-9 h-9 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-[#01411C] rounded-full flex items-center justify-center transition-all shrink-0 border border-zinc-800"
                  title="Record audio voice note"
                >
                  <Mic className="w-4 h-4" />
                </button>
              ) : (
                <button 
                  onClick={handleSendMessage}
                  className="w-9 h-9 bg-[#01411C] hover:bg-emerald-600 text-zinc-950 hover:text-white rounded-full flex items-center justify-center shadow-lg transition-all shrink-0"
                  title="Send message text"
                >
                  <Send className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
