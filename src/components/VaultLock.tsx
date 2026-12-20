/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Lock, Unlock, Eye, EyeOff } from 'lucide-react';

interface VaultLockProps {
  currentPin: string;
  onSetPin: (pin: string) => void;
  onUnlock: () => void;
  onCancel?: () => void;
  title?: string;
  subTitle?: string;
}

export default function VaultLock({
  currentPin,
  onSetPin,
  onUnlock,
  onCancel,
  title = "S7R-d Secure Vault Access",
  subTitle = "This dossier is protected by client confidentiality algorithms. Please enter your 4-digit PIN to decrypt.",
}: VaultLockProps) {
  const [pinEntry, setPinEntry] = useState<string>('');
  const [errorCount, setErrorCount] = useState<number>(0);
  const [showError, setShowError] = useState<boolean>(false);
  const [showPin, setShowPin] = useState<boolean>(false);

  const isSetupMode = !currentPin;

  const handleKeyPress = (num: string) => {
    if (pinEntry.length < 4) {
      const updated = pinEntry + num;
      setPinEntry(updated);
      setShowError(false);

      if (updated.length === 4) {
        // Automatically check on 4th digit
        if (isSetupMode) {
          // If setup, we confirm and define the PIN
          // Simple delay for visual satisfaction
          setTimeout(() => {
            onSetPin(updated);
            setPinEntry('');
          }, 350);
        } else {
          if (updated === currentPin) {
            setTimeout(() => {
              onUnlock();
              setPinEntry('');
            }, 300);
          } else {
            setTimeout(() => {
              setErrorCount(prev => prev + 1);
              setShowError(true);
              setPinEntry('');
            }, 300);
          }
        }
      }
    }
  };

  const handleClear = () => {
    setPinEntry('');
    setShowError(false);
  };

  const handleDelete = () => {
    setPinEntry(prev => prev.slice(0, -1));
    setShowError(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full max-w-md mx-auto p-8 bg-zinc-950 border border-zinc-800 rounded-2xl shadow-xl text-zinc-100">
      <div className="flex items-center justify-center p-4 bg-zinc-900 border border-zinc-800 rounded-full mb-5">
        {isSetupMode ? (
          <ShieldAlert className="w-8 h-8 text-amber-500 animate-pulse" />
        ) : showError ? (
          <ShieldAlert className="w-8 h-8 text-red-500 animate-bounce" />
        ) : (
          <Lock className="w-8 h-8 text-zinc-400" />
        )}
      </div>

      <h3 className="font-sans text-xl font-semibold text-zinc-100 mb-2 text-center tracking-tight">
        {isSetupMode ? "Initialize Secure Vault" : title}
      </h3>
      <p className="font-sans text-xs text-zinc-400 text-center mb-6 leading-relaxed">
        {isSetupMode 
          ? "Establish a 4-digit security PIN to isolate privileged dossiers and sensitive evidence documents."
          : subTitle}
      </p>

      {/* Visual Dots for inputs */}
      <div className="flex gap-4 mb-4 justify-center items-center h-12">
        {[0, 1, 2, 3].map((idx) => {
          const filled = pinEntry.length > idx;
          return (
            <div
              key={idx}
              className={`w-4 h-4 rounded-full border transition-all duration-200 ${
                filled
                  ? "bg-zinc-100 border-zinc-100 scale-110 shadow-md"
                  : "border-zinc-700 bg-zinc-900"
              }`}
            />
          );
        })}
      </div>

      {/* Toggle View Pin text or bullets */}
      <div className="text-center h-5 mb-5">
        {pinEntry.length > 0 && (
          <button
            onClick={() => setShowPin(!showPin)}
            className="text-[10px] uppercase font-mono text-zinc-500 tracking-wider hover:text-zinc-200 transition"
          >
            {showPin ? "Hide Entry Secret" : "Show Entry Secret"}
          </button>
        )}
        {showPin && pinEntry && (
          <div className="font-mono text-xs tracking-widest text-zinc-300 transition mt-1">
            {pinEntry.padEnd(4, '·')}
          </div>
        )}
      </div>

      {showError && (
        <div className="text-red-500 text-xs font-mono mb-4 text-center select-none">
          DECRYPTION FAILURE: PIN INCORRECT. (Attempt #{errorCount})
        </div>
      )}

      {/* Keypad */}
      <div className="grid grid-cols-3 gap-3 w-full mb-6">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
          <button
            key={num}
            onClick={() => handleKeyPress(num)}
            className="py-4 text-lg font-mono font-medium rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 hover:bg-zinc-800 hover:text-zinc-50 hover:border-zinc-700 active:scale-95 transition-all outline-none"
          >
            {num}
          </button>
        ))}
        <button
          onClick={handleClear}
          className="py-4 text-xs tracking-wider uppercase font-mono rounded-xl bg-zinc-950 border border-zinc-900 text-red-500/80 hover:bg-red-950/20 active:scale-95 transition-all outline-none"
        >
          Clear
        </button>
        <button
          onClick={() => handleKeyPress("0")}
          className="py-4 text-lg font-mono font-medium rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 hover:bg-zinc-800 hover:text-zinc-50 hover:border-zinc-700 active:scale-95 transition-all outline-none"
        >
          0
        </button>
        <button
          onClick={handleDelete}
          className="py-4 text-xs tracking-wider uppercase font-mono rounded-xl bg-zinc-950 border border-zinc-900 text-zinc-500 hover:bg-zinc-900 active:scale-95 transition-all outline-none"
        >
          Del
        </button>
      </div>

      {onCancel && (
        <button
          onClick={onCancel}
          className="text-xs text-zinc-500 hover:text-zinc-400 font-sans tracking-wide transition border-b border-transparent hover:border-zinc-500"
        >
          Return to Dashboard
        </button>
      )}
    </div>
  );
}
