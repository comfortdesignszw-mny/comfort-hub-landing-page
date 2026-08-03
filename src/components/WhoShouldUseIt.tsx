import React from 'react';
import { Factory, Tractor, Store, Wrench, Building2, Globe2, ArrowRight } from 'lucide-react';
import { COMFORT_APP_URL } from './Navbar';

interface WhoShouldUseItProps {
  onOpenAppDemo?: () => void;
}

export const WhoShouldUseIt: React.FC<WhoShouldUseItProps> = () => {
  const audiences = [
    {
      icon: Factory,
      title: 'Manufacturers & Factory Owners',
      badge: 'Suppliers',
      description: 'Expand your distribution footprint across Zimbabwe and SADC without paying broker percentages.',
      benefits: ['Publish catalog in USD & ZiG', 'Direct WhatsApp bulk orders', '0% commission deduction'],
    },
    {
      icon: Tractor,
      title: 'Farmers & Agricultural Co-ops',
      badge: 'Agri-Sellers',
      description: 'Sell maize, tobacco, soya, livestock, and fresh produce directly to processors and markets.',
      benefits: ['Reach commercial buyers directly', 'List seasonal grain stocks', 'Eliminate informal middleman cuts'],
    },
    {
      icon: Store,
      title: 'Wholesalers & FMCG Distributors',
      badge: 'Distributors',
      description: 'Distribute groceries, solar inverters, building materials, and auto parts directly to regional retailers.',
      benefits: ['Post bulk minimum order sizes', 'Receive RFQ bids from contractors', 'Manage verified store profiles'],
    },
    {
      icon: Wrench,
      title: 'Local Craftsmen & Artisans',
      badge: 'Producers',
      description: 'Showcase authentic Zimbabwean stone carvings, textiles, furniture, and handmade goods directly.',
      benefits: ['Direct international & regional sales', 'Custom order inquiries', 'Free open storefront'],
    },
    {
      icon: Building2,
      title: 'Contractors & Procurement Officers',
      badge: 'Buyers',
      description: 'Procure construction steel, solar systems, seeds, and commercial goods at true wholesale rates.',
      benefits: ['Post instant RFQs', 'Compare multiple supplier bids', 'Direct phone/WhatsApp negotiation'],
    },
    {
      icon: Globe2,
      title: 'Cross-Border Regional Traders',
      badge: 'Regional SADC',
      description: 'Connect trade corridors between Zimbabwe, South Africa, Zambia, Botswana, and Mozambique.',
      benefits: ['Multi-currency price transparency', 'Verified cross-border contacts', 'Zero platform barriers'],
    }
  ];

  return (
    <section id="who-should-use-it" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-cyan-500/40 text-cyan-400 text-xs font-mono uppercase tracking-[0.25em] mb-4">
            <Globe2 className="w-3.5 h-3.5" /> INCLUSIVE REGIONAL ECOSYSTEM
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Who Should Use Comfort Business Hub?
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Built to serve every tier of Zimbabwean and African commerce — from local micro-enterprises in Harare & Bulawayo to large-scale regional trade corridors.
          </p>
        </div>

        {/* Audience Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((aud, index) => {
            const IconComponent = aud.icon;
            return (
              <div
                key={index}
                className="p-7 rounded-3xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20 group-hover:scale-105 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-800 text-cyan-300 px-2.5 py-1 rounded-full border border-slate-700">
                      {aud.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{aud.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {aud.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {aud.benefits.map((b, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                        <span className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-[10px] font-bold">
                          ✓
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-800">
                  <a
                    href={COMFORT_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 border border-slate-700 transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Start for Free ({aud.badge})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

