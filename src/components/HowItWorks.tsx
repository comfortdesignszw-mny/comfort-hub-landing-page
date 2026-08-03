import React from 'react';
import { Store, ShoppingCart, UserCheck, PlusCircle, MessageSquare, Search, FileText, Scale, Handshake, ArrowRight, Zap } from 'lucide-react';
import { UserRole } from '../types';
import { COMFORT_APP_URL } from './Navbar';

interface HowItWorksProps {
  onOpenAppDemo?: () => void;
  activeRole: UserRole;
  onRoleChange: (r: UserRole) => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({
  activeRole,
  onRoleChange
}) => {
  return (
    <section id="how-it-works" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-cyan-500/40 text-cyan-400 text-xs font-mono uppercase tracking-[0.25em] mb-4">
            <Zap className="w-3.5 h-3.5" /> SIMPLE & DIRECT WORKFLOW
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            How Comfort Business Hub Works
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Choose your perspective below to explore the simple step-by-step process for both sides of the marketplace.
          </p>

          {/* Role Switcher Tabs */}
          <div className="mt-8 inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800 gap-2 shadow-xl">
            <button
              onClick={() => onRoleChange('supplier')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider transition-all ${
                activeRole === 'supplier'
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>For Suppliers & Sellers</span>
            </button>

            <button
              onClick={() => onRoleChange('buyer')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider transition-all ${
                activeRole === 'buyer'
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span>For Clients & Buyers</span>
            </button>
          </div>
        </div>

        {/* Steps for Suppliers & Sellers */}
        {activeRole === 'supplier' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            
            {/* Step 1 */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-cyan-500/30 relative flex flex-col justify-between hover:border-cyan-500/60 transition group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 font-mono font-extrabold text-xl flex items-center justify-center mb-6 border border-cyan-500/40 group-hover:scale-110 transition-transform">
                  01
                </div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-cyan-400" /> Create Store Profile
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Register your business details, location (e.g. Harare, Bulawayo, Mutare), WhatsApp contact, and verification status in under 2 minutes.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-cyan-300 font-medium">
                ✓ 100% Free Registration
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-cyan-500/30 relative flex flex-col justify-between hover:border-cyan-500/60 transition group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 font-mono font-extrabold text-xl flex items-center justify-center mb-6 border border-cyan-500/40 group-hover:scale-110 transition-transform">
                  02
                </div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-cyan-400" /> List Products
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Add products or services with photos, minimum order quantities, and dual prices in <strong className="text-cyan-300">USD ($)</strong> and <strong className="text-amber-300">ZiG</strong>.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-cyan-300 font-medium">
                ✓ Unlimited Free Product Listings
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-cyan-500/30 relative flex flex-col justify-between hover:border-cyan-500/60 transition group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 font-mono font-extrabold text-xl flex items-center justify-center mb-6 border border-cyan-500/40 group-hover:scale-110 transition-transform">
                  03
                </div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-400" /> Bid on Buyer RFQs
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Browse live Request for Quotation (RFQ) notices posted by regional commercial buyers and submit your direct competitive wholesale quotes.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-cyan-300 font-medium">
                ✓ Access High-Value Bulk Leads
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-cyan-500/30 relative flex flex-col justify-between hover:border-cyan-500/60 transition group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 font-mono font-extrabold text-xl flex items-center justify-center mb-6 border border-cyan-500/40 group-hover:scale-110 transition-transform">
                  04
                </div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-cyan-400" /> Deal Directly
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Receive buyer calls & WhatsApp chats directly. Agree on payments (EcoCash, Bank Transfer, Cash) and delivery without broker deductions.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-cyan-300 font-medium">
                ✓ Keep 100% Sales Profit
              </div>
            </div>

          </div>
        )}

        {/* Steps for Clients & Buyers */}
        {activeRole === 'buyer' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            
            {/* Step 1 */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-amber-500/30 relative flex flex-col justify-between hover:border-amber-500/60 transition group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 font-mono font-extrabold text-xl flex items-center justify-center mb-6 border border-amber-500/40 group-hover:scale-110 transition-transform">
                  01
                </div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <Search className="w-5 h-5 text-amber-400" /> Search Suppliers
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Filter verified Zimbabwean & regional African suppliers by category (Solar, Hardware, Agriculture, FMCG) and city location.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-amber-300 font-medium">
                ✓ Verified Regional Directory
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-amber-500/30 relative flex flex-col justify-between hover:border-amber-500/60 transition group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 font-mono font-extrabold text-xl flex items-center justify-center mb-6 border border-amber-500/40 group-hover:scale-110 transition-transform">
                  02
                </div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-amber-400" /> Post Free RFQ
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Need specific stock or bulk items? Post a Request for Quotation stating your exact quantity, location, and target budget in USD or ZiG.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-amber-300 font-medium">
                ✓ Get Bids in Hours
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-amber-500/30 relative flex flex-col justify-between hover:border-amber-500/60 transition group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 font-mono font-extrabold text-xl flex items-center justify-center mb-6 border border-amber-500/40 group-hover:scale-110 transition-transform">
                  03
                </div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-amber-400" /> Compare Offers
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Review direct quotes from multiple suppliers. Compare prices, minimum order terms, and delivery schedules side by side.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-amber-300 font-medium">
                ✓ Lowest Wholesale Rates
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-amber-500/30 relative flex flex-col justify-between hover:border-amber-500/60 transition group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 font-mono font-extrabold text-xl flex items-center justify-center mb-6 border border-amber-500/40 group-hover:scale-110 transition-transform">
                  04
                </div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <Handshake className="w-5 h-5 text-amber-400" /> Finalize Purchase
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Contact your chosen supplier via WhatsApp or direct line to arrange delivery or pick up across Harare, Bulawayo, or regional trade ports.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-amber-300 font-medium">
                ✓ 0% Middleman Markups
              </div>
            </div>

          </div>
        )}

        {/* Section Bottom CTA */}
        <div className="mt-14 text-center">
          <a
            href={COMFORT_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-2xl font-mono font-bold text-xs uppercase tracking-wider text-slate-950 bg-cyan-500 hover:bg-cyan-400 transition shadow-xl shadow-cyan-500/20 cursor-pointer inline-flex items-center gap-2"
            id="how-it-works-cta"
          >
            <span>Start for Free Now!</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </a>
        </div>

      </div>
    </section>
  );
};

