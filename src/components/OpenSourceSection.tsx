import React from 'react';
import { Code2, Github, Cpu, ShieldCheck, Terminal, Layers, ArrowUpRight } from 'lucide-react';
import { COMFORT_APP_URL } from './Navbar';
import tradeNetworkImg from '../assets/images/comfort_trade_network_1785734363655.jpg';

interface OpenSourceSectionProps {
  onOpenAppDemo?: () => void;
}

export const OpenSourceSection: React.FC<OpenSourceSectionProps> = () => {
  return (
    <section id="open-source" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Content Left */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-teal-500/40 text-teal-400 text-xs font-mono uppercase tracking-[0.25em] mb-4">
              <Code2 className="w-3.5 h-3.5" /> DIGITAL SOVEREIGNTY & TRANSPARENCY
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              100% Free & Open-Source Software for African Trade
            </h2>

            <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
              We believe commerce infrastructure in Zimbabwe and Africa should be transparent, accessible, and community-owned — not controlled by predatory fee extractors.
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800">
                <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white text-sm font-bold">Full Source Transparency (MIT License)</strong>
                  <p className="text-slate-400 text-xs mt-1">Audit the code, inspect how trade data is handled, and rest assured there are no hidden algorithms boosting favored brokers.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800">
                <Cpu className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white text-sm font-bold">Self-Hostable Infrastructure</strong>
                  <p className="text-slate-400 text-xs mt-1">Agricultural co-operatives, municipal boards, and regional trade hubs can clone and self-host custom instances on their own servers.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800">
                <Terminal className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white text-sm font-bold">Modern Enterprise Tech Stack</strong>
                  <p className="text-slate-400 text-xs mt-1">Built with React 19, TypeScript, Express, Tailwind CSS, and lightweight JSON/Cloud database integrations for lightning performance.</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={COMFORT_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl font-mono font-bold text-xs uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20 hover:scale-[1.03] transition cursor-pointer flex items-center gap-2"
                id="open-source-cta-start-free"
              >
                <span>START FOR FREE!</span>
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl font-mono font-bold text-xs uppercase tracking-wider bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition flex items-center gap-2"
              >
                <Github className="w-4 h-4 text-cyan-400" />
                <span>GITHUB REPOSITORY</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

          </div>

          {/* Graphic Image Right */}
          <div className="lg:col-span-5 relative rounded-3xl p-3 bg-slate-900 border border-slate-800 shadow-2xl">
            <div className="rounded-2xl overflow-hidden bg-slate-950 aspect-4/3">
              <img
                src={tradeNetworkImg}
                alt="African Open Source Trade Network"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Bento Overlay Badge */}
            <div className="mt-4 p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-1">
                <Layers className="w-4 h-4" /> Open Architecture
              </div>
              <p className="text-xs text-slate-400">
                Empowering Zimbabwean and Pan-African developers to build local commerce integrations.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

