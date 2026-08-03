import React from 'react';
import { ArrowUpRight, Globe, ShieldCheck } from 'lucide-react';
import { Currency } from '../types';
import { Logo } from './Logo';

export const COMFORT_APP_URL = "https://comfort-business-hub.comfort-designszw.workers.dev/";

interface NavbarProps {
  onOpenAppDemo?: () => void;
  selectedCurrency: Currency;
  onCurrencyChange: (c: Currency) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  selectedCurrency,
  onCurrencyChange
}) => {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-cyan-500/20 text-white transition-all shadow-md">
      {/* 1. Main Navbar Row (Top of Navbar) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
        {/* Brand Logo & Name */}
        <a href={COMFORT_APP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <Logo className="w-8 h-8 sm:w-9 sm:h-9 group-hover:scale-105 transition-transform" />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                Comfort Business Hub
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.5 rounded">
                Open Source
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono hidden sm:block">
              Two-Sided Regional African Marketplace
            </p>
          </div>
        </a>

        {/* Action Control: Small & Compact CTA Button (does not stretch top nav) */}
        <div className="flex items-center gap-2">
          <a
            href={COMFORT_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg font-mono font-bold text-[11px] sm:text-xs uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            id="nav-cta-start-free"
          >
            <span>Start for Free!</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* 2. Sub-Bar (Bottom of Top Nav) */}
      <div className="bg-slate-900 px-3 sm:px-6 py-1.5 text-xs text-slate-200 border-t border-slate-800">
        <div className="max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full font-mono text-[10px] sm:text-[11px] border border-cyan-500/30 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-cyan-400" /> 100% FREE & OPEN SOURCE
            </span>
            <span className="hidden sm:inline text-slate-300 font-medium">
              🇿🇼 Dedicated Marketplace for Zimbabweans & Regional African Trade
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono">
            {/* Currency Selector */}
            <div className="flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              <Globe className="w-3 h-3 text-cyan-400" />
              <span className="text-slate-400 text-[10px] hidden xs:inline">Currency:</span>
              <button
                onClick={() => onCurrencyChange('USD')}
                className={`px-1.5 py-0.2 rounded font-bold transition ${selectedCurrency === 'USD' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'}`}
              >
                USD
              </button>
              <button
                onClick={() => onCurrencyChange('ZiG')}
                className={`px-1.5 py-0.2 rounded font-bold transition ${selectedCurrency === 'ZiG' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'}`}
              >
                ZiG
              </button>
              <button
                onClick={() => onCurrencyChange('ZAR')}
                className={`px-1.5 py-0.2 rounded font-bold transition ${selectedCurrency === 'ZAR' ? 'bg-teal-500 text-slate-950' : 'text-slate-300 hover:text-white'}`}
              >
                ZAR
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

