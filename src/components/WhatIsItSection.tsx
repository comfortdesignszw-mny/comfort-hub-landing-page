import React from 'react';
import { Layers, ShieldAlert, CheckCircle2, ArrowRight, RefreshCw, Smartphone, Coins } from 'lucide-react';
import { COMFORT_APP_URL } from './Navbar';

interface WhatIsItProps {
  onOpenAppDemo?: () => void;
}

export const WhatIsItSection: React.FC<WhatIsItProps> = () => {
  return (
    <section id="what-is-it" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-cyan-500/40 text-cyan-400 text-xs font-mono uppercase tracking-[0.25em] mb-4">
            <Layers className="w-3.5 h-3.5" /> WHAT IS COMFORT BUSINESS HUB?
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            A Smart Two-Sided E-Commerce Engine
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            Comfort Business Hub bridges the traditional trade gap in Zimbabwe and Southern Africa. Replacing fragmented chat groups and high-fee middleman brokers with a unified, direct open-source marketplace.
          </p>
        </div>

        {/* Bento Grid: Traditional Brokers vs. Comfort Business Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          
          {/* Traditional Broker / Middleman Model (The Old Way) */}
          <div className="p-8 rounded-3xl bg-slate-900 border border-red-500/30 relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center border border-red-500/30">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-200">Traditional Broker Model</h3>
                    <p className="text-xs text-red-400 font-mono uppercase tracking-wider">High Fees & Hidden Margins</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold text-red-400 uppercase bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20">
                  DEPRECATED
                </span>
              </div>

              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</span>
                  <span><strong>15% - 25% Middleman Commission</strong> deducted from every wholesale & retail transaction.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</span>
                  <span><strong>Blocked Direct Contact:</strong> Buyers and sellers are prevented from communicating directly or negotiating offline.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</span>
                  <span><strong>Single Currency Lock-In:</strong> Poor support for local currency fluctuations or dual pricing in USD and ZiG.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</span>
                  <span><strong>Proprietary Lock-in:</strong> Closed platform algorithms that hide smaller local suppliers.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 text-xs font-mono text-red-400/80">
              RESULT: Reduced profit margins for producers & inflated prices for buyers.
            </div>
          </div>

          {/* Comfort Business Hub Model (The Open Source Modern Way) */}
          <div className="p-8 rounded-3xl bg-slate-900 border-2 border-cyan-500/40 relative overflow-hidden flex flex-col justify-between shadow-2xl">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-teal-400 to-amber-400" />
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/40">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Comfort Business Hub</h3>
                    <p className="text-xs text-cyan-400 font-mono uppercase tracking-wider">100% Free Open Marketplace</p>
                  </div>
                </div>

                <span className="text-[10px] font-mono font-black tracking-wider uppercase bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 px-2.5 py-1 rounded-full">
                  0% COMMISSION
                </span>
              </div>

              <ul className="space-y-4 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span><strong className="text-cyan-300">0% Commission Fees:</strong> Keep 100% of your earnings. No hidden fees or subscription walls.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span><strong className="text-cyan-300">Direct WhatsApp & Call Interaction:</strong> Sellers and buyers discuss quantities, logistics, and payment terms directly.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span><strong className="text-amber-300">Native USD & ZiG Support:</strong> Multi-currency pricing built natively for Zimbabwean & regional African economies.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span><strong className="text-teal-300">Open-Source & Transparent:</strong> Powered by modern Web standards. Anyone can inspect, self-host, or extend the app.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 text-xs font-mono text-cyan-400 flex justify-between items-center">
              <span>RESULT: Maximum revenue for sellers & lowest rates for clients.</span>
            </div>
          </div>

        </div>

        {/* Core Pillars Bento Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center mb-4">
              <Smartphone className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Frictionless WhatsApp Routing</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Click once on any listed product or RFQ to start a direct WhatsApp chat or voice call with verified Zimbabwean & regional African suppliers.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 transition">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center mb-4">
              <Coins className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Dual Currency Economy (USD & ZiG)</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Set prices in United States Dollars or Zimbabwe Gold (ZiG) with instant conversion tools tailored for local retail & wholesale realities.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-teal-500/40 transition">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-400 border border-teal-500/20 flex items-center justify-center mb-4">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Request for Quotation (RFQ) Engine</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Can't find exact stock? Buyers post bulk request details and verified suppliers submit direct competitive price bids in real time.
            </p>
          </div>
        </div>

        {/* Section Callout CTA */}
        <div className="mt-12 text-center">
          <a
            href={COMFORT_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-xs font-mono uppercase tracking-wide bg-cyan-500 text-slate-950 shadow-xl shadow-cyan-500/20 hover:bg-cyan-400 hover:scale-[1.03] transition cursor-pointer"
            id="what-is-it-cta"
          >
            <span>START FOR FREE & EXPLORE PLATFORM</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};

