import React from 'react';
import { ArrowRight, Zap, ShieldCheck, Github, Globe2, ArrowUpRight } from 'lucide-react';
import { COMFORT_APP_URL } from './Navbar';

interface CTASectionProps {
  onOpenAppDemo?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = () => {
  return (
    <section className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="p-8 sm:p-14 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl text-center relative overflow-hidden">
          
          {/* Bento Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950 text-cyan-400 border border-cyan-500/30 text-xs font-mono uppercase tracking-[0.2em] mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>OPEN-SOURCE E-COMMERCE FOR ZIMBABWE & AFRICA</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Ready to Experience Direct, 0% Commission Trade?
          </h2>

          <p className="mt-4 text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Comfort Business Hub is 100% free to use for all Zimbabwean suppliers, farmers, wholesalers, and regional African buyers. No credit cards, no hidden broker cuts.
          </p>

          {/* PROMINENT CTA BUTTONS */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            
            {/* CTA 1: Start for Free! */}
            <a
              href={COMFORT_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-9 py-4 rounded-2xl font-mono font-bold text-xs uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-2xl shadow-cyan-500/30 hover:scale-[1.04] transition duration-200 cursor-pointer flex items-center justify-center gap-2"
              id="bottom-cta-start-free"
            >
              <span>START FOR FREE!</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </a>

            {/* CTA 2: Use the Software for Free */}
            <a
              href={COMFORT_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-mono font-bold text-xs uppercase tracking-wider bg-slate-950 hover:bg-slate-800 text-amber-400 border border-amber-500/40 hover:border-amber-400 shadow-xl transition duration-200 cursor-pointer flex items-center justify-center gap-2.5"
              id="bottom-cta-use-software-free"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>USE THE SOFTWARE FOR FREE</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

          </div>

          {/* Sub-Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> 100% Free & Open Source
            </span>
            <span className="flex items-center gap-1.5">
              <Globe2 className="w-4 h-4 text-amber-400" /> Harare, Bulawayo, Mutare & Regional SADC
            </span>
            <span className="flex items-center gap-1.5">
              <Github className="w-4 h-4 text-teal-400" /> Community Owned & Auditable
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};

