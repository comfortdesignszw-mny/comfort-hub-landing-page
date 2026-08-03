import React, { useState } from 'react';
import { Navbar, COMFORT_APP_URL } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhatIsItSection } from './components/WhatIsItSection';
import { HowItWorks } from './components/HowItWorks';
import { WhoShouldUseIt } from './components/WhoShouldUseIt';
import { BenefitsGrid } from './components/BenefitsGrid';
import { SavingsCalculator } from './components/SavingsCalculator';
import { OpenSourceSection } from './components/OpenSourceSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { UserRole, Currency } from './types';

export default function App() {
  const [activeRole, setActiveRole] = useState<UserRole>('supplier');
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('USD');

  const handleOpenAppDemo = () => {
    window.open(COMFORT_APP_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans antialiased selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Header / Navbar */}
      <Navbar
        onOpenAppDemo={handleOpenAppDemo}
        selectedCurrency={selectedCurrency}
        onCurrencyChange={setSelectedCurrency}
      />

      {/* Main Single Page Landing Content */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenAppDemo={handleOpenAppDemo}
          activeRole={activeRole}
          onRoleChange={setActiveRole}
        />

        {/* What is Comfort Business Hub? */}
        <WhatIsItSection onOpenAppDemo={handleOpenAppDemo} />

        {/* How it Works (Interactive Supplier vs Buyer Step Breakdown) */}
        <HowItWorks
          onOpenAppDemo={handleOpenAppDemo}
          activeRole={activeRole}
          onRoleChange={setActiveRole}
        />

        {/* Who Should Use It? */}
        <WhoShouldUseIt onOpenAppDemo={handleOpenAppDemo} />

        {/* Complete Features & Advantages Grid */}
        <BenefitsGrid onOpenAppDemo={handleOpenAppDemo} />

        {/* Interactive Savings/ROI Calculator */}
        <SavingsCalculator onOpenAppDemo={handleOpenAppDemo} />

        {/* 100% Free & Open-Source Section */}
        <OpenSourceSection onOpenAppDemo={handleOpenAppDemo} />

        {/* Testimonials & African Success Stories */}
        <Testimonials onOpenAppDemo={handleOpenAppDemo} />

        {/* FAQ Section */}
        <FAQSection onOpenAppDemo={handleOpenAppDemo} />

        {/* Closing High-Impact CTA Section */}
        <CTASection onOpenAppDemo={handleOpenAppDemo} />
      </main>

      {/* Footer */}
      <Footer onOpenAppDemo={handleOpenAppDemo} />

    </div>
  );
}
