import React from 'react';
import { Star, Quote, TrendingUp, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';
import { COMFORT_APP_URL } from './Navbar';

interface TestimonialsProps {
  onOpenAppDemo?: () => void;
}

export const Testimonials: React.FC<TestimonialsProps> = () => {
  return (
    <section className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono uppercase tracking-wider mb-3">
            Real African Stories
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Trusted by Zimbabwean & Regional African Businesses
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Hear how suppliers, wholesalers, and procurement directors use Comfort Business Hub to cut costs and expand trade.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="p-8 rounded-3xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between shadow-xl relative"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-cyan-500/20" />
                </div>

                <p className="text-sm text-slate-300 leading-relaxed italic mb-6">
                  "{t.content}"
                </p>
              </div>

              <div>
                <div className="p-3 rounded-xl bg-slate-900 border border-cyan-500/20 text-xs font-bold text-cyan-300 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                  <span>{t.metrics}</span>
                </div>

                <div className="flex items-center gap-3 border-t border-slate-800 pt-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-cyan-500/40"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-white">{t.name}</h4>
                    <p className="text-xs text-slate-400">{t.role}, {t.company}</p>
                    <p className="text-[11px] text-amber-300 font-semibold">{t.city}, {t.country}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <a
            href={COMFORT_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-2xl font-mono font-bold text-xs uppercase tracking-wider text-slate-950 bg-cyan-500 hover:bg-cyan-400 transition shadow-xl shadow-cyan-500/20 cursor-pointer inline-flex items-center gap-2"
          >
            <span>Start for Free & Join Regional African Merchants</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </a>
        </div>

      </div>
    </section>
  );
};

