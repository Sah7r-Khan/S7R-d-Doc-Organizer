/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Folder, FolderOpen, Calendar, User, Search, PlusCircle, 
  ChevronRight, ChevronDown, CheckCircle, Clock, XCircle, 
  MapPin, Shield, ShieldAlert, FileText, Briefcase
} from 'lucide-react';
import { ClientProfile, CaseFolder, LegalDocument } from '../types';

interface CaseExplorerProps {
  clients: ClientProfile[];
  cases: CaseFolder[];
  documents: LegalDocument[];
  onAddClient: (name: string, email: string, phone: string, company: string) => void;
  onAddCase: (name: string, clientId: string, description: string, caseNumber: string) => void;
  selectedCaseId: string | null;
  onSelectCase: (caseId: string | null) => void;
  selectedDocId: string | null;
  onSelectDoc: (docId: string) => void;
  onAddDocToCase: (title: string, type: LegalDocument['type'], text: string, caseId: string, clientId: string) => void;
}

export default function CaseExplorer({
  clients,
  cases,
  documents,
  onAddClient,
  onAddCase,
  selectedCaseId,
  onSelectCase,
  selectedDocId,
  onSelectDoc,
  onAddDocToCase,
}: CaseExplorerProps) {
  // Navigation tabs: 'clients' or 'timeline'
  const [explorerTab, setExplorerTab] = useState<'clients' | 'timeline'>('clients');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedClientSet, setExpandedClientSet] = useState<Record<string, boolean>>({ "c1": true, "c2": true });
  const [expandedTimelineKeys, setExpandedTimelineKeys] = useState<Record<string, boolean>>({});

  // Client modal/form states
  const [showAddClientForm, setShowAddClientForm] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientCompany, setClientCompany] = useState('');

  // Case modal/form states
  const [showAddCaseForm, setShowAddCaseForm] = useState(false);
  const [caseName, setCaseName] = useState('');
  const [caseClientId, setCaseClientId] = useState('');
  const [caseDescription, setCaseDescription] = useState('');
  const [caseNumberInput, setCaseNumberInput] = useState('');

  const toggleClientExpanded = (clientId: string) => {
    setExpandedClientSet(prev => ({ ...prev, [clientId]: !prev[clientId] }));
  };

  const toggleTimelineKey = (key: string) => {
    setExpandedTimelineKeys(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName) return;
    onAddClient(clientName, clientEmail, clientPhone, clientCompany);
    setClientName('');
    setClientEmail('');
    setClientPhone('');
    setClientCompany('');
    setShowAddClientForm(false);
  };

  const handleCreateCase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseName || !caseClientId) return;
    const generatedCaseNum = caseNumberInput || `S7R-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    onAddCase(caseName, caseClientId, caseDescription, generatedCaseNum);
    setCaseName('');
    setCaseDescription('');
    setCaseNumberInput('');
    setCaseClientId('');
    setShowAddCaseForm(false);
  };

  // Chronological grouping helper: Year -> Month -> Day
  const getChronologicalGroups = () => {
    const groups: Record<string, Record<string, Record<string, LegalDocument[]>>> = {};

    documents.forEach(doc => {
      // createdDate format YYYY-MM-DD
      const dateParts = doc.createdDate.split('-');
      const year = dateParts[0] || 'Unknown Year';
      const monthNum = dateParts[1] || '01';
      const day = dateParts[2] || '01';

      const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      const monthIdx = parseInt(monthNum, 10) - 1;
      const monthName = months[monthIdx] || 'January';

      if (!groups[year]) groups[year] = {};
      if (!groups[year][monthName]) groups[year][monthName] = {};
      if (!groups[year][monthName][day]) groups[year][monthName][day] = [];

      groups[year][monthName][day].push(doc);
    });

    return groups;
  };

  const chronoTree = getChronologicalGroups();

  return (
    <div className="flex flex-col h-full bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden shadow-lg">
      {/* Header controls for Folder explorer */}
      <div className="flex border-b border-zinc-900">
        <button
          onClick={() => setExplorerTab('clients')}
          className={`flex-1 py-3 text-xs font-sans font-medium text-center border-b transition ${
            explorerTab === 'clients'
              ? 'text-zinc-50 border-zinc-100 bg-zinc-900/40'
              : 'text-zinc-500 border-transparent hover:text-zinc-300'
          }`}
        >
          <div className="flex items-center justify-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5" />
            Client Files
          </div>
        </button>
        <button
          onClick={() => setExplorerTab('timeline')}
          className={`flex-1 py-3 text-xs font-sans font-medium text-center border-b transition ${
            explorerTab === 'timeline'
              ? 'text-zinc-50 border-zinc-100 bg-zinc-900/40'
              : 'text-zinc-500 border-transparent hover:text-zinc-300'
          }`}
        >
          <div className="flex items-center justify-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Timeline Storage
          </div>
        </button>
      </div>

      {/* Explorer Search Input */}
      <div className="p-3 border-b border-zinc-900 bg-zinc-900/20">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search clients, files or docket numbers..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 font-sans"
          />
        </div>
      </div>

      {/* Primary list space */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {explorerTab === 'clients' ? (
          <div>
            {/* Action buttons */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setShowAddClientForm(true)}
                className="flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] uppercase font-mono tracking-wider bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-lg border border-zinc-800 hover:border-zinc-700 transition"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Add Client
              </button>
              <button
                onClick={() => setShowAddCaseForm(true)}
                className="flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] uppercase font-mono tracking-wider bg-zinc-100 hover:bg-zinc-50 text-zinc-900 font-medium rounded-lg transition"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Open File Case
              </button>
            </div>

            {/* Clients and cases hierarchy tree */}
            {clients.length === 0 ? (
              <p className="text-[11px] text-zinc-600 font-mono text-center py-4">No client dossiers found.</p>
            ) : (
              <div className="space-y-4">
                {clients.map(client => {
                  const clientCases = cases.filter(c => c.clientId === client.id);
                  const isExpanded = !!expandedClientSet[client.id];
                  return (
                    <div key={client.id} className="border border-zinc-900/50 rounded-lg overflow-hidden bg-zinc-950">
                      {/* Client row */}
                      <div 
                        onClick={() => toggleClientExpanded(client.id)}
                        className="flex items-center justify-between p-2.5 bg-zinc-900/30 hover:bg-zinc-900/60 cursor-pointer transition select-none"
                      >
                        <div className="flex items-center gap-2">
                          <User className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                          <div className="text-left">
                            <h4 className="text-xs font-semibold text-zinc-200 leading-none">{client.name}</h4>
                            <span className="text-[9px] font-mono text-zinc-500">{client.company || "Individual Profile"}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] font-mono bg-zinc-800 text-zinc-400 py-0.5 px-1.5 rounded-full">
                            {clientCases.length}
                          </span>
                          {isExpanded ? <ChevronDown className="w-3.5 h-3.5 text-zinc-500" /> : <ChevronRight className="w-3.5 h-3.5 text-zinc-500" />}
                        </div>
                      </div>

                      {/* Cases list */}
                      {isExpanded && (
                        <div className="p-1 px-2 border-t border-zinc-900/40 bg-zinc-950/60 space-y-1">
                          {clientCases.length === 0 ? (
                            <p className="text-[9px] font-mono text-zinc-600 py-2 pl-6">No cases filed for this client.</p>
                          ) : (
                            clientCases.map(caseFile => {
                              const caseDocs = documents.filter(d => d.caseId === caseFile.id);
                              const isCaseSelected = selectedCaseId === caseFile.id;

                              return (
                                <div key={caseFile.id} className="rounded-md overflow-hidden">
                                  {/* Case item title */}
                                  <div
                                    onClick={() => onSelectCase(isCaseSelected ? null : caseFile.id)}
                                    className={`flex items-center justify-between p-2 cursor-pointer rounded-md transition ${
                                      isCaseSelected 
                                        ? 'bg-zinc-900 border border-zinc-800' 
                                        : 'hover:bg-zinc-900/50'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2 pl-3">
                                      {isCaseSelected ? <FolderOpen className="w-3.5 h-3.5 text-zinc-300" /> : <Folder className="w-3.5 h-3.5 text-zinc-500" />}
                                      <div className="text-left">
                                        <h5 className="text-[11px] font-medium text-zinc-300 leading-snug">{caseFile.name}</h5>
                                        <span className="text-[8px] font-mono text-zinc-500">{caseFile.caseNumber}</span>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      {caseFile.status === 'Active' && <CheckCircle className="w-3 h-3 text-emerald-500" />}
                                      {caseFile.status === 'Pending' && <Clock className="w-3 h-3 text-amber-500" />}
                                      {caseFile.status === 'Closed' && <XCircle className="w-3 h-3 text-zinc-600" />}
                                    </div>
                                  </div>

                                  {/* Documents inside case */}
                                  {isCaseSelected && (
                                    <div className="pl-6 pr-2 py-1.5 space-y-1 bg-zinc-950/80 border-t border-zinc-900/30">
                                      {caseDocs.length === 0 ? (
                                        <p className="text-[9px] font-mono text-zinc-600">No transcripts or drafts inside.</p>
                                      ) : (
                                        caseDocs.map(doc => (
                                          <div
                                            key={doc.id}
                                            onClick={() => onSelectDoc(doc.id)}
                                            className={`flex items-center justify-between p-1.5 rounded text-[10px] cursor-pointer transition ${
                                              selectedDocId === doc.id
                                                ? 'bg-zinc-100 text-zinc-900 font-medium'
                                                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30'
                                            }`}
                                          >
                                            <div className="flex items-center gap-1.5 truncate">
                                              <FileText className={`w-3 h-3 ${selectedDocId === doc.id ? 'text-zinc-900' : 'text-zinc-500'}`} />
                                              <span className="truncate">{doc.title}</span>
                                            </div>
                                            {doc.isVaultLocked && (
                                              <Shield className={`w-2.5 h-2.5 shrink-0 ${selectedDocId === doc.id ? 'text-zinc-900' : 'text-amber-500'}`} />
                                            )}
                                          </div>
                                        ))
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* Timeline Chronological Storage tree */
          <div className="space-y-3">
            <div className="mb-2 p-2 rounded bg-zinc-900/30 border border-zinc-900 text-left">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">Timeline Automatic Storage</span>
              <p className="text-[10px] text-zinc-400 font-sans leading-relaxed">
                Documents are indexed by date (Year → Month → Day) instantly upon drafting or OCR imports.
              </p>
            </div>

            {Object.keys(chronoTree).length === 0 ? (
              <p className="text-[10px] font-mono text-zinc-600 text-center py-4">No chronological records cataloged.</p>
            ) : (
              Object.keys(chronoTree).sort((a,b)=>b.localeCompare(a)).map(year => {
                const yearKey = `year-${year}`;
                const isYearExpanded = !!expandedTimelineKeys[yearKey];
                const totalYearDocs = Object.values(chronoTree[year]).reduce((acc, monthObj) => {
                  return acc + Object.values(monthObj).reduce((sum, docList) => sum + docList.length, 0);
                }, 0);

                return (
                  <div key={year} className="border border-zinc-900 rounded-lg overflow-hidden bg-zinc-950">
                    {/* Year Row */}
                    <div 
                      onClick={() => toggleTimelineKey(yearKey)}
                      className="flex items-center justify-between p-2 bg-zinc-900/20 hover:bg-zinc-900/40 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                        <span className="text-[11px] font-bold text-zinc-200">{year} Archive</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[8px] font-mono bg-zinc-800 text-zinc-500 py-0.5 px-1.5 rounded">
                          {totalYearDocs} files
                        </span>
                        {isYearExpanded ? <ChevronDown className="w-3 h-3 text-zinc-500" /> : <ChevronRight className="w-3 h-3 text-zinc-500" />}
                      </div>
                    </div>

                    {isYearExpanded && (
                      <div className="p-1 pl-4 bg-zinc-950 space-y-1.5 border-t border-zinc-900/45">
                        {Object.keys(chronoTree[year]).map(month => {
                          const monthKey = `month-${year}-${month}`;
                          const isMonthExpanded = !!expandedTimelineKeys[monthKey];
                          const totalMonthDocs = Object.values(chronoTree[year][month]).reduce((acc, list) => acc + list.length, 0);

                          return (
                            <div key={month} className="space-y-1">
                              {/* Month Row */}
                              <div
                                onClick={() => toggleTimelineKey(monthKey)}
                                className="flex items-center justify-between p-1.5 rounded bg-zinc-900/10 hover:bg-zinc-900/20 cursor-pointer select-none"
                              >
                                <span className="text-[10px] font-semibold text-zinc-300 pl-1">{month}</span>
                                <div className="flex items-center gap-1 shrink-0">
                                  <span className="text-[8px] text-zinc-500 font-mono">({totalMonthDocs})</span>
                                  {isMonthExpanded ? <ChevronDown className="w-3 h-3 text-zinc-500" /> : <ChevronRight className="w-3 h-3 text-zinc-500" />}
                                </div>
                              </div>

                              {isMonthExpanded && (
                                <div className="p-0.5 pl-3 space-y-1.5">
                                  {Object.keys(chronoTree[year][month]).sort((a,b)=>parseInt(b)-parseInt(a)).map(day => {
                                    const dayKey = `day-${year}-${month}-${day}`;
                                    const isDayExpanded = !!expandedTimelineKeys[dayKey];
                                    const dayDocs = chronoTree[year][month][day];

                                    return (
                                      <div key={day} className="space-y-1">
                                        {/* Day Row */}
                                        <div
                                          onClick={() => toggleTimelineKey(dayKey)}
                                          className="flex items-center justify-between p-1 rounded hover:bg-zinc-900/10 cursor-pointer select-none"
                                        >
                                          <span className="text-[9px] font-mono text-zinc-400 pl-1">Day {day}</span>
                                          <div className="flex items-center gap-1 text-[8px] text-zinc-500 font-mono">
                                            {dayDocs.length} drafts
                                            {isDayExpanded ? <ChevronDown className="w-2.5 h-2.5 text-zinc-600" /> : <ChevronRight className="w-2.5 h-2.5 text-zinc-600" />}
                                          </div>
                                        </div>

                                        {isDayExpanded && (
                                          <div className="pl-3 space-y-1 py-0.5 border-l border-zinc-900/50">
                                            {dayDocs.map(doc => (
                                              <div
                                                key={doc.id}
                                                onClick={() => onSelectDoc(doc.id)}
                                                className={`p-1 text-[9px] font-sans rounded cursor-pointer transition flex items-center justify-between ${
                                                  selectedDocId === doc.id
                                                    ? 'bg-zinc-100 text-zinc-900 font-medium'
                                                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30'
                                                }`}
                                              >
                                                <span className="truncate">{doc.title}</span>
                                                {doc.isVaultLocked && (
                                                  <Shield className="w-2 h-2 text-amber-500 shrink-0 ml-1" />
                                                )}
                                              </div>
                                            ))}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* MODAL / BOTTOM FORM ALIGNMENT: CREATE CLIENT */}
      {showAddClientForm && (
        <div className="absolute inset-0 bg-zinc-950/90 z-20 p-5 flex flex-col justify-center text-left">
          <form onSubmit={handleCreateClient} className="space-y-3 bg-zinc-900 p-4 border border-zinc-800 rounded-xl">
            <h4 className="text-xs font-mono uppercase text-zinc-100 tracking-wider font-semibold border-b border-zinc-800 pb-2">Record Client Dossier</h4>
            <div>
              <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Full Legal Name *</label>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Abhas Mathur"
                className="w-full text-xs font-sans px-2.5 py-1.5 bg-zinc-950 border border-zinc-800 rounded text-zinc-200 placeholder-zinc-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Corporate Entity (Optional)</label>
              <input
                type="text"
                value={clientCompany}
                onChange={(e) => setClientCompany(e.target.value)}
                placeholder="e.g. Mathur & Partners Ltd"
                className="w-full text-xs font-sans px-2.5 py-1.5 bg-zinc-950 border border-zinc-800 rounded text-zinc-200 placeholder-zinc-600 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Email Address</label>
                <input
                  type="email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full text-xs font-sans px-2 py-1.5 bg-zinc-950 border border-zinc-800 rounded text-zinc-200 placeholder-zinc-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Telephone Contact</label>
                <input
                  type="text"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="+91..."
                  className="w-full text-xs font-sans px-2 py-1.5 bg-zinc-950 border border-zinc-800 rounded text-zinc-200 placeholder-zinc-600 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddClientForm(false)}
                className="flex-1 py-1.5 text-[10px] font-mono uppercase tracking-wider bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 rounded transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-1.5 text-[10px] font-mono uppercase tracking-wider bg-zinc-100 hover:bg-zinc-50 text-zinc-950 font-bold rounded transition"
              >
                Confirm Profile
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL / BOTTOM FORM ALIGNMENT: CREATE CASE */}
      {showAddCaseForm && (
        <div className="absolute inset-0 bg-zinc-950/90 z-20 p-5 flex flex-col justify-center text-left">
          <form onSubmit={handleCreateCase} className="space-y-3 bg-zinc-900 p-4 border border-zinc-800 rounded-xl">
            <h4 className="text-xs font-mono uppercase text-zinc-100 tracking-wider font-semibold border-b border-zinc-800 pb-2">Open Case Dossier Folder</h4>
            <div>
              <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Assigned Client Profile *</label>
              <select
                required
                value={caseClientId}
                onChange={(e) => setCaseClientId(e.target.value)}
                className="w-full text-xs font-sans px-2 py-1.5 bg-zinc-950 border border-zinc-800 rounded text-zinc-200 focus:outline-none"
              >
                <option value="">-- Choose Target Client dossier --</option>
                {clients.map(c => (
                  <option key={c.id} value={c.id}>{c.name} {c.company ? `(${c.company})` : ''}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Case/Litigation Heading Name *</label>
              <input
                type="text"
                required
                value={caseName}
                onChange={(e) => setCaseName(e.target.value)}
                placeholder="e.g. Patent dispute Infringement dispute"
                className="w-full text-xs font-sans px-2.5 py-1.5 bg-zinc-950 border border-zinc-800 rounded text-zinc-200 placeholder-zinc-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Docket / Case Number (Optional)</label>
              <input
                type="text"
                value={caseNumberInput}
                onChange={(e) => setCaseNumberInput(e.target.value)}
                placeholder="e.g. S7R-2026-IP-049"
                className="w-full text-xs font-sans px-2.5 py-1.5 bg-zinc-950 border border-zinc-800 rounded text-zinc-200 placeholder-zinc-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[8px] uppercase font-mono text-zinc-500 mb-1">Brief Descriptive Parameters</label>
              <textarea
                value={caseDescription}
                onChange={(e) => setCaseDescription(e.target.value)}
                placeholder="Litigation description guidelines, court parameters..."
                className="w-full h-16 text-xs font-sans p-2 bg-zinc-950 border border-zinc-800 rounded text-zinc-200 placeholder-zinc-600 focus:outline-none resize-none"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddCaseForm(false)}
                className="flex-1 py-1.5 text-[10px] font-mono uppercase tracking-wider bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 rounded transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-1.5 text-[10px] font-mono uppercase tracking-wider bg-zinc-100 hover:bg-zinc-50 text-zinc-950 font-bold rounded transition"
              >
                Launch Folder
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
