/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

interface S7RLogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

export default function S7RLogo({ className = '', size = 120, glow = true }: S7RLogoProps) {
  const [rotationAngle, setRotationAngle] = useState(0);

  useEffect(() => {
    // Standard subtle micro-animation for reflections and light streaks
    const interval = setInterval(() => {
      setRotationAngle(prev => (prev + 0.4) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      id="s7r-dynamic-hd-logo"
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* 🔮 Dynamic Theme Adaptive Soft Aura Radial Glow */}
      {glow && (
        <div 
          className="absolute inset-0 rounded-full blur-2xl animate-pulse transition-all duration-1000"
          style={{ 
            width: size * 1.2, 
            height: size * 1.2, 
            transform: 'translate(-8%, -8%)',
            background: 'radial-gradient(circle, rgba(192,162,115,0.22) 0%, rgba(1,65,28,0.12) 50%, transparent 100%)'
          }}
        />
      )}

      {/* 🚀 Interactive High-Reflective Conic Sparkle Overlay */}
      <div 
        className="absolute inset-x-0 inset-y-0 rounded-full pointer-events-none opacity-30 mix-blend-overlay"
        style={{
          transform: `rotate(${rotationAngle}deg)`,
          background: 'conic-gradient(from 180deg, transparent 0%, rgba(251,191,36,0.45) 20%, transparent 40%, rgba(255,255,255,0.5) 50%, transparent 60%, rgba(52,211,153,0.35) 80%, transparent 100%)',
          width: size,
          height: size
        }}
      />

      {/* 🎨 Master HD Vector SVG Badge Canvas */}
      <svg
        id="s7r-hd-crest-scales"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 240 240"
        className="w-full h-full drop-shadow-[0_12px_32px_rgba(27,16,14,0.65)] transition-all duration-500 hover:scale-105 active:scale-98"
      >
        <defs>
          {/* 🏅 Ultra Premium Metallic Gold & Brass Gradient */}
          <linearGradient id="gold-premium" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2C1" />
            <stop offset="20%" stopColor="#F5D061" />
            <stop offset="50%" stopColor="#C0A273" />
            <stop offset="80%" stopColor="#8C6E3D" />
            <stop offset="100%" stopColor="#FFECA6" />
          </linearGradient>

          {/* 🏛️ Judicial Royal Mahogany & Leather Fill */}
          <linearGradient id="mahogany-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3d2119" />
            <stop offset="50%" stopColor="#251410" />
            <stop offset="100%" stopColor="#140a08" />
          </linearGradient>

          {/* 🇵🇰 KPK National Crescent Evergreen Gradient */}
          <linearGradient id="kpk-green-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#002b11" />
            <stop offset="60%" stopColor="#01411C" />
            <stop offset="100%" stopColor="#0e6833" />
          </linearGradient>

          {/* Glowing Filter Anchor */}
          <filter id="royal-gaze-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Circular Ring: Studded with Judicial Anchor Points */}
        <circle 
          cx="120" 
          cy="120" 
          r="114" 
          fill="none" 
          stroke="url(#gold-premium)" 
          strokeWidth="1.5"
          opacity="0.3"
        />

        {/* Fine Dotted Orbital Compass Tracker */}
        <circle 
          cx="120" 
          cy="120" 
          r="109" 
          fill="none" 
          stroke="url(#gold-premium)" 
          strokeWidth="1.2" 
          strokeDasharray="4,8"
          className="animate-spin"
          style={{ animationDuration: '60s' }}
        />

        {/* Solid Gilded Stepped Boundary */}
        <circle 
          cx="120" 
          cy="120" 
          r="102" 
          fill="none" 
          stroke="url(#gold-premium)" 
          strokeWidth="3.5"
          filter="url(#royal-gaze-glow)"
        />

        {/* Polished Inner Mahogany Backdrop Disk */}
        <circle 
          cx="120" 
          cy="120" 
          r="97" 
          fill="url(#mahogany-grad)" 
          stroke="#140a08" 
          strokeWidth="2"
        />

        {/* Internal Shield of Khyber Pakhtunkhwa / Federal Pakistan High Court */}
        <path 
          d="M 120 40 
             C 165 40, 185 45, 185 85 
             C 185 140, 155 180, 120 198 
             C 85 180, 55 140, 55 85 
             C 55 45, 75 40, 120 40 Z" 
          fill="url(#kpk-green-grad)" 
          stroke="url(#gold-premium)" 
          strokeWidth="1.8"
          opacity="0.95"
        />

        {/* --- ⚖️ REFINED HIGH-DEFINITION SCALES OF JUSTICE --- */}
        <g id="master-hd-scales" transform="translate(120, 115)">
          {/* Main vertical brass support pillar */}
          <line x1="0" y1="-60" x2="0" y2="40" stroke="url(#gold-premium)" strokeWidth="4" strokeLinecap="round" />
          
          {/* Pillar base pediment block */}
          <path d="M -18 40 L 18 40 L 12 30 L -12 30 Z" fill="url(#gold-premium)" />
          {/* Pediment step line */}
          <line x1="-22" y1="44" x2="22" y2="44" stroke="url(#gold-premium)" strokeWidth="2.5" />
          
          {/* Main Horizontal Pivot Beam (Balances perfectly) */}
          <path 
            d="M -50 -42 C -20 -46, 20 -46, 50 -42" 
            fill="none" 
            stroke="url(#gold-premium)" 
            strokeWidth="3.5" 
            strokeLinecap="round" 
          />
          {/* Center axis pivot bolt */}
          <circle cx="0" cy="-44" r="5" fill="#ffffff" stroke="url(#gold-premium)" strokeWidth="1.5" />

          {/* LEFT BALANCE PLAN & PAN CHAINS */}
          <g id="left-scale-pan">
            {/* Hanging chain wires */}
            <line x1="-50" y1="-42" x2="-68" y2="-10" stroke="url(#gold-premium)" strokeWidth="1" opacity="0.8" />
            <line x1="-50" y1="-42" x2="-32" y2="-10" stroke="url(#gold-premium)" strokeWidth="1" opacity="0.8" />
            {/* Left circular scale plate */}
            <path d="M -74 -10 C -74 -2, -26 -2, -26 -10 Z" fill="url(#gold-premium)" />
            {/* Weight indicator inside pan */}
            <ellipse cx="-50" cy="-10" rx="20" ry="2.5" fill="#140a08" opacity="0.4" />
          </g>

          {/* RIGHT BALANCE PLAN & PAN CHAINS */}
          <g id="right-scale-pan">
            {/* Hanging chain wires */}
            <line x1="50" y1="-42" x2="32" y2="-10" stroke="url(#gold-premium)" strokeWidth="1" opacity="0.8" />
            <line x1="50" y1="-42" x2="68" y2="-10" stroke="url(#gold-premium)" strokeWidth="1" opacity="0.8" />
            {/* Right circular scale plate */}
            <path d="M 26 -10 C 26 -2, 74 -2, 74 -10 Z" fill="url(#gold-premium)" />
            {/* Weight indicator inside pan */}
            <ellipse cx="50" cy="-10" rx="20" ry="2.5" fill="#140a08" opacity="0.4" />
          </g>

          {/* Elegant Crest Crown Finial on top of column */}
          <polygon points="0,-72 -6,-60 6,-60" fill="url(#gold-premium)" />
        </g>

        {/* --- 🇵🇰 EMBELLISHED STAR & CRESCENT ADORNMENT --- */}
        <g id="gilded-chand-tara" transform="translate(120, 68) scale(0.68)">
          <path 
            d="M -5 -32 A 30 30 0 1 0 32 5 A 25 25 0 1 1 -5 -32 Z" 
            fill="#ffffff" 
          />
          <polygon 
            points="18,-38 21,-29 30,-29 23,-24 26,-15 18,-20 10,-15 13,-29 6,-29 15,-29" 
            fill="#ffea7a" 
            className="animate-pulse"
          />
        </g>

        {/* Sparkles of wisdom on the scales */}
        <circle cx="70" cy="110" r="1.5" fill="#ffffff" className="animate-pulse" />
        <circle cx="170" cy="110" r="1.5" fill="#ffea7a" className="animate-pulse" style={{ animationDelay: '0.8s' }} />

        {/* --- 🏛️ EXQUISITE BRAND WRAPPER BADGE --- */}
        <g id="premium-brand-stamp" transform="translate(120, 203)">
          {/* Brass outer backing badge */}
          <rect 
            x="-72" 
            y="-10" 
            width="144" 
            height="21" 
            rx="6" 
            radial-gradient="url(#mahogany-grad)"
            fill="#120806" 
            stroke="url(#gold-premium)" 
            strokeWidth="1.3" 
          />
          
          <text 
            x="0" 
            y="3" 
            fill="url(#gold-premium)" 
            fontFamily="'Cinzel', 'Playfair Display', 'Inter', serif" 
            fontWeight="900" 
            fontSize="8.5" 
            textAnchor="middle" 
            letterSpacing="1.4"
          >
            S7R-D WORKSTATION
          </text>

          <text 
            x="0" 
            y="9" 
            fill="#ffffff" 
            fontFamily="'Inter', sans-serif" 
            fontWeight="bold" 
            fontSize="4.5" 
            textAnchor="middle" 
            letterSpacing="0.8"
            opacity="0.8"
          >
            SAGHIR AHMAD • KHAN COMPOSER
          </text>
        </g>
      </svg>
    </div>
  );
}
