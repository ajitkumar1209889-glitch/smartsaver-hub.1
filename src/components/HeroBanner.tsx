import React from 'react';
import { 
  Calculator, 
  Tag, 
  Sparkles, 
  ShieldCheck, 
  Percent, 
  Briefcase, 
  Receipt, 
  ArrowRight,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';

interface HeroBannerProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeCalculator: string;
  setActiveCalculator: (calc: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  activeTab,
  setActiveTab,
  activeCalculator,
  setActiveCalculator,
}) => {
  return (
    <div className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pt-8 pb-10 px-4 sm:px-6 lg:px-8 border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Interactive Financial Calculators & Verified Deal Network</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-slate-50">
            Smart Financial Math Meets <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">
              Real Verified Savings
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg font-normal max-w-2xl mx-auto leading-relaxed">
            Calculate your wealth growth, optimize loan interest, master taxes, price your freelance work, and discover 100% human-verified discount codes.
          </p>

          {/* Quick Pillar Jump Chips */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => {
                setActiveTab('calculators');
                setActiveCalculator('sip');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'calculators' && activeCalculator === 'sip'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 ring-2 ring-emerald-400'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Smart SIP</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('calculators');
                setActiveCalculator('emi');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'calculators' && activeCalculator === 'emi'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 ring-2 ring-emerald-400'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              <Percent className="w-3.5 h-3.5" />
              <span>Loan EMI</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('calculators');
                setActiveCalculator('tax');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'calculators' && activeCalculator === 'tax'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 ring-2 ring-emerald-400'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              <Receipt className="w-3.5 h-3.5" />
              <span>Tax Planner</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('calculators');
                setActiveCalculator('freelance');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'calculators' && activeCalculator === 'freelance'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 ring-2 ring-emerald-400'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Freelance Rate</span>
            </button>

            <button
              onClick={() => setActiveTab('deals')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'deals'
                  ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/25 ring-2 ring-amber-300'
                  : 'bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 border border-amber-500/30'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Verified Coupons (85% OFF)</span>
            </button>
          </div>
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="flex flex-col items-center justify-center p-2">
            <span className="text-xl font-extrabold text-emerald-400">$14.2M+</span>
            <span className="text-xs text-slate-400 font-medium">Wealth Projections Calculated</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2">
            <span className="text-xl font-extrabold text-sky-400">1,240+</span>
            <span className="text-xs text-slate-400 font-medium">Verified Active Deals</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2">
            <span className="text-xl font-extrabold text-amber-400">98.4%</span>
            <span className="text-xs text-slate-400 font-medium">Coupon Working Success Rate</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2">
            <span className="text-xl font-extrabold text-indigo-400">100% Free</span>
            <span className="text-xs text-slate-400 font-medium">Transparent & No Hidden Fees</span>
          </div>
        </div>
      </div>
    </div>
  );
};
