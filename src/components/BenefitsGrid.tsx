import React from 'react';
import { DollarSign, Code, MessageCircle, ShieldCheck, Zap, ArrowRight, HeartHandshake, Award, WifiOff, Star, UserPlus, Wallet, Users, ArrowUpRight } from 'lucide-react';
import { COMFORT_APP_URL } from './Navbar';

interface BenefitsGridProps {
  onOpenAppDemo?: () => void;
}

export const BenefitsGrid: React.FC<BenefitsGridProps> = () => {
  const features = [
    {
      icon: WifiOff,
      title: 'Offline-First Architecture',
      highlight: 'Continuous Access',
      description: 'Built with progressive caching & local state sync so traders can compose listings, review catalog items, and draft quotes even in areas with poor internet connectivity.',
      tag: 'RESILIENT TECH'
    },
    {
      icon: Code,
      title: '100% Open Source Platform',
      highlight: 'MIT Licensed',
      description: 'Fully auditable codebase with zero vendor lock-in or opaque algorithms. Designed for African digital sovereignty, community contributions, and self-hosting.',
      tag: 'COMMUNITY OWNED'
    },
    {
      icon: Users,
      title: 'Dual-Sided Ecosystem',
      highlight: 'Sellers & Buyers',
      description: 'Tailored seller tools for listing wholesale inventory alongside dedicated buyer tools for posting Request For Quotations (RFQs) and receiving competitive bids.',
      tag: 'TWO-SIDED MARKET'
    },
    {
      icon: DollarSign,
      title: 'Free to Join (0% Commission)',
      highlight: 'Zero Middleman Cuts',
      description: 'No listing fees, transaction surcharges, or commission deductions. Sellers keep 100% of their hard-earned revenue and buyers pay true wholesale prices.',
      tag: '100% FREE'
    },
    {
      icon: Star,
      title: 'Direct Product & Store Ratings',
      highlight: 'Verified Credibility',
      description: 'Transparent customer feedback system for individual products and storefront reputations, giving buyers confidence and boosting top Zimbabwean suppliers.',
      tag: 'TRUST & SAFETY'
    },
    {
      icon: UserPlus,
      title: 'User Connections & Follow System',
      highlight: 'Supplier Networking',
      description: 'Follow favorite suppliers, receive stock updates, build long-term trade relationships, and stay updated when verified distributors add new inventory.',
      tag: 'COMMUNITY NETWORK'
    },
    {
      icon: MessageCircle,
      title: 'Direct WhatsApp Chats & Calls',
      highlight: 'Instant Negotiation',
      description: 'One-tap direct WhatsApp routing and phone calls for real-time negotiation on quantities, delivery terms, and custom orders without middleman barriers.',
      tag: 'DIRECT CONTACT'
    },
    {
      icon: Wallet,
      title: 'Local Payment Systems',
      highlight: 'USD, ZiG, EcoCash & ZAR',
      description: 'Supports Zimbabwean economic realities: United States Dollars (USD), ZiG (Zimbabwe Gold), EcoCash, InnBucks, South African Rand (ZAR), and bank transfers.',
      tag: 'MULTI-CURRENCY'
    },
    {
      icon: Zap,
      title: 'Live RFQ Competitive Bidding',
      highlight: 'Instant Supplier Bids',
      description: 'Buyers post specific bulk requirements, and multiple verified regional suppliers submit real-time competitive price bids directly to the buyer.',
      tag: 'REVERSE AUCTION'
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-cyan-500/40 text-cyan-400 text-xs font-mono uppercase tracking-[0.25em] mb-4">
            <Award className="w-3.5 h-3.5" /> COMPLETE FEATURE SUITE
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Features & Advantages of Comfort Business Hub
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Purpose-built to empower Zimbabwean suppliers, farmers, distributors, manufacturers, service providers, and regional buyers with cutting-edge, open-source e-commerce technology.
          </p>
        </div>

        {/* Bento Grid of Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 relative overflow-hidden shadow-xl flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase text-amber-300 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                      {item.highlight}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="text-cyan-400 font-bold">{item.tag}</span>
                  <span className="text-slate-500">100% INCLUDED</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Prominent Banner Callout with TWO BOLD CTA BUTTONS */}
        <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-cyan-950 via-slate-900 to-teal-950 border-2 border-cyan-500/40 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold mb-3 border border-cyan-400/30">
              <HeartHandshake className="w-4 h-4" /> Ready to empower your business?
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Start trading directly today with zero setup costs or listing fees.
            </h3>
            <p className="mt-2 text-slate-300 text-sm">
              Join Zimbabwean suppliers, manufacturers, service providers, and buyers benefiting from Comfort Business Hub.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full lg:w-auto">
            {/* CTA Button 1 */}
            <a
              href={COMFORT_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl font-mono font-bold text-xs uppercase tracking-wider text-slate-950 bg-cyan-500 hover:bg-cyan-400 transition shadow-2xl shadow-cyan-500/30 cursor-pointer flex items-center justify-center gap-2"
              id="benefits-cta-start-free-1"
            >
              <span>START FOR FREE!</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </a>

            {/* CTA Button 2 */}
            <a
              href={COMFORT_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl font-mono font-bold text-xs uppercase tracking-wider bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/40 hover:border-amber-400 transition shadow-xl cursor-pointer flex items-center justify-center gap-2"
              id="benefits-cta-start-free-2"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>USE THE SOFTWARE FOR FREE</span>
              <ArrowUpRight className="w-4 h-4 text-amber-400" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};


