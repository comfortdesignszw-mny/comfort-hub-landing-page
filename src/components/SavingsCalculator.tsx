import React, { useState } from 'react';
import { Calculator, ArrowRight } from 'lucide-react';
import { COMFORT_APP_URL } from './Navbar';

interface SavingsCalculatorProps {
  onOpenAppDemo?: () => void;
}

export const SavingsCalculator: React.FC<SavingsCalculatorProps> = () => {
  const [monthlyRevenue, setMonthlyRevenue] = useState<number>(5000);
  const [brokerCommissionRate, setBrokerCommissionRate] = useState<number>(18); // 18% average

  // Monthly fees lost to brokers
  const monthlyBrokerFee = (monthlyRevenue * brokerCommissionRate) / 100;
  const annualBrokerFee = monthlyBrokerFee * 12;

  // Comfort Business Hub fee = 0
  const annualSavings = annualBrokerFee;

  return (
    <section id="calculator" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" /> Interactive ROI Tool
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Calculate Your Annual Broker Fee Savings
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            See how much extra profit your business keeps by switching from traditional 15-25% commission platforms to Comfort Business Hub.
          </p>
        </div>

        {/* Interactive Calculator Card */}
        <div className="max-w-4xl mx-auto bg-slate-950 p-8 sm:p-10 rounded-3xl border-2 border-cyan-500/30 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            {/* Sliders Input */}
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold text-slate-200">
                    Estimated Monthly Sales Volume (USD):
                  </label>
                  <span className="text-lg font-black text-cyan-400 font-mono">
                    ${monthlyRevenue.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="50000"
                  step="500"
                  value={monthlyRevenue}
                  onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                  className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1 font-mono">
                  <span>$500/mo</span>
                  <span>$25,000/mo</span>
                  <span>$50,000/mo</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold text-slate-200">
                    Typical Broker / Middleman Cut (%):
                  </label>
                  <span className="text-lg font-black text-amber-400 font-mono">
                    {brokerCommissionRate}%
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="30"
                  step="1"
                  value={brokerCommissionRate}
                  onChange={(e) => setBrokerCommissionRate(Number(e.target.value))}
                  className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1 font-mono">
                  <span>5% (Low Cut)</span>
                  <span>18% (Avg Platform)</span>
                  <span>30% (High Fee)</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
                💡 <strong className="text-white">Note:</strong> Comfort Business Hub charges <span className="text-cyan-300 font-bold">0% commission</span>. Every dollar calculated above is direct money back into your business capital.
              </div>
            </div>

            {/* Live Calculation Output Card */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-cyan-950/80 via-slate-900 to-teal-950 border border-cyan-500/40 text-center flex flex-col justify-between shadow-xl">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 font-mono">
                  Your Estimated Annual Savings
                </div>
                
                <div className="text-4xl sm:text-5xl font-black text-white tracking-tight my-4 bg-gradient-to-r from-cyan-300 via-teal-200 to-amber-300 bg-clip-text text-transparent font-mono">
                  ${annualSavings.toLocaleString()}
                </div>

                <div className="text-sm text-slate-300 space-y-2">
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Monthly Broker Loss:</span>
                    <span className="text-red-400 font-mono font-bold">-${monthlyBrokerFee.toLocaleString()}/mo</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Comfort Hub Platform Fee:</span>
                    <span className="text-cyan-400 font-mono font-bold">$0.00 (0%)</span>
                  </div>
                  <div className="flex justify-between pt-1 font-bold">
                    <span className="text-white">Net Retained Profit:</span>
                    <span className="text-cyan-300 font-mono">100% of Sales</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href={COMFORT_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-950 bg-cyan-500 hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/30 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Use the Software for Free & Keep Your Profit</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

