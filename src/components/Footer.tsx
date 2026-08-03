import React from 'react';
import { Github, ShieldCheck, ArrowUpRight, Phone, Mail, MessageSquare } from 'lucide-react';
import { COMFORT_APP_URL } from './Navbar';
import { Logo } from './Logo';

interface FooterProps {
  onOpenAppDemo?: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const whatsappUrl = `https://wa.me/263772824132?text=${encodeURIComponent(" Hi, I need to enquire about **Comfort Business Hub** Software...")}`;

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 pt-14 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <Logo className="w-9 h-9" />
              <span className="font-extrabold text-lg text-white">Comfort Business Hub</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Local open-source and free e-commerce platform connecting Sellers, Manufacturers, Service Providers with Buyers and Clients across Zimbabwe and regional Africa with 0% middleman fees.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full border border-cyan-500/40 font-mono font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> 100% FREE & OPEN SOURCE
              </span>
            </div>
          </div>

          {/* Col 2: Core Platform Capabilities */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 mb-4">Core Platform Features</h4>
            <ul className="space-y-2 text-xs font-mono text-slate-400">
              <li className="flex items-center gap-1.5"><span className="text-cyan-400">✓</span> Offline-First Architecture</li>
              <li className="flex items-center gap-1.5"><span className="text-cyan-400">✓</span> Dual-Sided (Sellers & Buyers)</li>
              <li className="flex items-center gap-1.5"><span className="text-cyan-400">✓</span> 0% Commission & Free to Join</li>
              <li className="flex items-center gap-1.5"><span className="text-cyan-400">✓</span> Direct Product & Store Ratings</li>
              <li className="flex items-center gap-1.5"><span className="text-cyan-400">✓</span> User Connections & Following</li>
              <li className="flex items-center gap-1.5"><span className="text-cyan-400">✓</span> Direct WhatsApp & Phone Calls</li>
              <li className="flex items-center gap-1.5"><span className="text-cyan-400">✓</span> USD, ZiG, EcoCash & ZAR Payments</li>
            </ul>
          </div>

          {/* Col 3: Support & Inquiries */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-4">Support & Inquiries</h4>
            <div className="space-y-3">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-slate-900 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 border border-emerald-500/30 transition flex items-center justify-center gap-2 group shadow-md"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400 group-hover:text-slate-950 transition" />
                <span>Chat with Support on WhatsApp</span>
              </a>

              <a 
                href="mailto:comfort.designszw@gmail.com?subject=Enquiry%20-%20Comfort%20Business%20Hub%20Software" 
                className="w-full py-3 px-4 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 text-cyan-400 border border-cyan-500/30 transition flex items-center justify-center gap-2 group shadow-md"
              >
                <Mail className="w-4 h-4 text-cyan-400 group-hover:text-slate-950 transition" />
                <span>Email Support</span>
              </a>

              <a 
                href="tel:+263772824132" 
                className="w-full py-3 px-4 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-amber-400 border border-amber-500/30 transition flex items-center justify-center gap-2 group shadow-md"
              >
                <Phone className="w-4 h-4 text-amber-400 group-hover:text-slate-950 transition" />
                <span>Call Support</span>
              </a>
            </div>
          </div>

          {/* Col 4: Prominent CTA & Direct Link */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-teal-400 mb-4">Launch Platform</h4>
            <div className="space-y-3">
              <a
                href={COMFORT_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                id="footer-cta-start-free"
              >
                <span>Start for Free!</span>
                <ArrowUpRight className="w-4 h-4 text-slate-950" />
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition flex items-center justify-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5 text-cyan-400" />
                <span>GitHub Repository</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Footer Text */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div>
            Designed with love <span className="text-red-500 inline-block animate-pulse">❤️</span> by <strong className="text-white">Comfort Designs</strong> (+263772824132)
          </div>

          <div className="flex items-center gap-3 text-slate-500">
            <span>© {new Date().getFullYear()} Comfort Business Hub. All rights reserved.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};


