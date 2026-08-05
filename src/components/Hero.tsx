import React from 'react';
import { ArrowRight, ShieldCheck, Store, Zap, Globe2, Code2, ArrowUpRight, Cpu, Star, MessageCircle, Wrench, Factory, Tractor, Play, Youtube } from 'lucide-react';
import { UserRole } from '../types';
import { COMFORT_APP_URL } from './Navbar';

import discoverPreviewImg from '../assets/images/comfort_discover_preview_1785746203419.jpg';
import inventoryPreviewImg from '../assets/images/comfort_inventory_preview_1785746221825.jpg';
import analyticsPreviewImg from '../assets/images/comfort_analytics_preview_1785746234273.jpg';
import iconLogoImg from '../assets/images/comforthub_icon_logo_1785746271060.jpg';

interface HeroProps {
  onOpenAppDemo?: () => void;
  activeRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const Hero: React.FC<HeroProps> = () => {
  // Software interface preview screenshots & brand assets
  const previewImages = [
    {
      src: discoverPreviewImg,
      alt: 'Comfort Business Hub Synchronized Discover UI',
    },
    {
      src: inventoryPreviewImg,
      alt: 'Comfort Business Hub Local Inventory Live UI',
    },
    {
      src: analyticsPreviewImg,
      alt: 'Comfort Business Hub Supply Node Market Trends Analytics UI',
    },
    {
      src: iconLogoImg,
      alt: 'ComfortHub App Icon Logo',
    }
  ];

  // Dedicated YouTube Tutorial Videos
  const tutorialVideos = [
    {
      id: 'IzOOKDl2bXw',
      title: 'Overview & Getting Started',
      url: 'https://youtu.be/1zr1s_tmzaY',
    },
    {
      id: 'pPQckjLqCLk',
      title: 'Business & Inventory Setup',
      url: 'https://youtu.be/H21JD7MBwy4',
    },
    {
      id: 'qzIbx_0EaFE',
      title: 'Business & Inventory Setup 2',
      url: 'https://youtu.be/MZJtBM7bFIA',
    },
    {
      id: '7BLvmghY1XM',
      title: 'Synchronized Trade and Network',
      url: 'https://youtu.be/enwJ9tR_QzQ',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-8 pb-16 md:pt-12 md:pb-20">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Bento Grid Layout Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          
          {/* Main Hero Card (Large Bento Tile - 8 cols on LG) */}
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-10 left-10 w-48 h-48 bg-teal-500/10 blur-[80px] rounded-full pointer-events-none" />

            <div>
              {/* Monospace Eyebrow Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-cyan-500/40 text-xs font-mono text-cyan-400 uppercase tracking-[0.25em] mb-6">
                <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                <span>🇿🇼 ZIMBABWE & REGIONAL AFRICAN E-COMMERCE</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
                Comfort Business Hub.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-sky-400">
                  Direct & 0% Commission.
                </span>
              </h1>

              {/* Subtitle with exact requested description */}
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-8">
                <strong className="text-white font-semibold">Comfort Business Hub</strong> is a local open-source and free e-commerce platform that connects Sellers, Manufacturers, Service Providers with Buyers and Clients across Zimbabwe and regional Africa.
              </p>
            </div>

            {/* Prominent Action Buttons inside Hero Card */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={COMFORT_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold py-4 px-8 rounded-2xl text-xs uppercase tracking-wider transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/25 cursor-pointer"
                  id="bento-hero-start-free"
                >
                  <span>START FOR FREE!</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={COMFORT_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-500/40 text-cyan-300 font-mono font-bold py-4 px-8 rounded-2xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="bento-hero-use-software"
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Use the Software for Free</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/80">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" /> 0% Fee Model
                </span>
                <span className="flex items-center gap-1.5">
                  <Code2 className="w-4 h-4 text-teal-400" /> Open Source MIT
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-amber-400" /> Harare, Bulawayo & SADC
                </span>
              </div>
            </div>
          </div>

          {/* Right Bento Column (4 cols on LG) - Stacked Cards */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            
            {/* Open Source Engine Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-slate-700 transition">
              <div>
                <div className="w-10 h-10 bg-slate-800 border border-slate-700/60 rounded-xl flex items-center justify-center mb-4 text-cyan-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Open Source Platform</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Community-owned, transparent, and auditable digital infrastructure. Zero hidden broker cuts or secret platform fees.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-cyan-400">100% Free Access</span>
                <span className="text-slate-500">MIT License</span>
              </div>
            </div>

            {/* Regional Presence Card */}
            <div className="bg-cyan-500 rounded-3xl p-6 flex flex-col justify-between text-slate-950 shadow-xl shadow-cyan-500/10">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-black uppercase leading-tight tracking-tight">
                  Two-Sided <br /> Ecosystem
                </h3>
                <Globe2 className="w-10 h-10 opacity-30 text-slate-950" />
              </div>
              <div className="mt-4">
                <p className="font-extrabold text-sm mb-1">Connecting Sellers & Buyers</p>
                <p className="text-xs font-medium opacity-90 leading-snug">
                  Uniting manufacturers, distributors, service providers, and buyers across Harare, Bulawayo & SADC corridors.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Live Software Preview Section */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 mb-1">
                LIVE SOFTWARE PREVIEW
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                Platform Screenshots & Ecosystem Interfaces
              </h3>
            </div>
            <a
              href={COMFORT_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 transition"
            >
              <span>Launch Full Platform</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Embedded 4 images without descriptions, prices, or buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewImages.map((img, idx) => (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 shadow-2xl group flex items-center justify-center h-60 sm:h-64 bg-slate-950/80"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated YouTube Video Tutorials Section */}
        <div className="mt-16 pt-12 border-t border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 mb-1 flex items-center gap-2">
                <Youtube className="w-4 h-4 text-red-500" />
                <span>VIDEO LEARNING HUB</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                Video Tutorials on how to use Comfort Business Hub
              </h3>
            </div>
            <div className="text-xs font-mono text-slate-400">
              4 Step-by-Step Guides
            </div>
          </div>

          {/* 4 Square Proportional Video Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tutorialVideos.map((video, idx) => (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 shadow-2xl flex flex-col justify-between group"
              >
                {/* Square Proportional Embed Container */}
                <div className="relative w-full aspect-square bg-slate-950 overflow-hidden rounded-t-3xl border-b border-slate-800">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&autoplay=0`}
                    title={video.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                {/* Title and YouTube Redirect */}
                <div className="p-4 bg-slate-900 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <div className="w-7 h-7 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
                      <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400/20" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-200 truncate">
                      {video.title}
                    </span>
                  </div>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open on YouTube"
                    className="text-slate-400 hover:text-red-400 transition shrink-0 p-1"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

