import React, { useState } from 'react';
import { Currency } from '../types';
import { formatCurrency } from '../utils/financeUtils';
import { 
  Layers, 
  Home, 
  CreditCard, 
  TrendingUp, 
  Briefcase, 
  CheckCircle2, 
  XCircle, 
  HelpCircle,
  ArrowRight
} from 'lucide-react';

interface ComparisonToolProps {
  currency: Currency;
  onNavigateToTab: (tab: string, sub?: string) => void;
}

export const ComparisonTool: React.FC<ComparisonToolProps> = ({ currency, onNavigateToTab }) => {
  const [activeMatrix, setActiveMatrix] = useState<'rent-buy' | 'debt' | 'fd-sip' | 'employment'>('rent-buy');

  return (
    <div className="space-y-8">
      {/* Title Header */}
      <div className="pb-4 border-b border-slate-200">
        <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
          <Layers className="w-6 h-6 text-sky-600" />
          Financial Comparison Matrix & Decision Hub
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Evaluate key financial trade-offs with side-by-side data models and clear verdict takeaways.
        </p>
      </div>

      {/* Switch Matrix Chips */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setActiveMatrix('rent-buy')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-all ${
            activeMatrix === 'rent-buy'
              ? 'bg-sky-600 text-white shadow-md'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Home className="w-4 h-4" /> Rent vs. Buy Home
        </button>

        <button
          onClick={() => setActiveMatrix('debt')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-all ${
            activeMatrix === 'debt'
              ? 'bg-sky-600 text-white shadow-md'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <CreditCard className="w-4 h-4" /> Debt Avalanche vs. Snowball
        </button>

        <button
          onClick={() => setActiveMatrix('fd-sip')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-all ${
            activeMatrix === 'fd-sip'
              ? 'bg-sky-600 text-white shadow-md'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <TrendingUp className="w-4 h-4" /> Fixed Deposit vs. SIP Equity
        </button>

        <button
          onClick={() => setActiveMatrix('employment')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-all ${
            activeMatrix === 'employment'
              ? 'bg-sky-600 text-white shadow-md'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Briefcase className="w-4 h-4" /> Salaried vs. Freelancer Tax
        </button>
      </div>

      {/* Comparison Details View */}
      {activeMatrix === 'rent-buy' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <Home className="w-5 h-5 text-emerald-600" /> Option A: Rent & Invest Surplus
                </h3>
                <span className="text-xs font-black bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded">
                  Flexibility First
                </span>
              </div>
              <ul className="text-xs text-slate-600 space-y-2.5">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Lower upfront liquidity requirement (no 20% down payment required).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Surplus capital can be channeled into 12%+ SIP equity compounding.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Zero maintenance overhead, property tax, or HOA surprises.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <Home className="w-5 h-5 text-amber-600" /> Option B: Buy Home with Mortgage
                </h3>
                <span className="text-xs font-black bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded">
                  Equity Asset
                </span>
              </div>
              <ul className="text-xs text-slate-600 space-y-2.5">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>Builds forced equity over 15-20 years as mortgage balance drops.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>Mortgage interest tax deduction savings under Old Regime.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>Emotional security and stable fixed housing cost without landlord hikes.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-sky-950 text-sky-100 p-5 rounded-2xl border border-sky-800 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold text-sky-400 uppercase tracking-wider block">
                Rule of Thumb Verdict
              </span>
              <p className="text-xs text-sky-200 mt-1">
                If rental yield is below 3.5% of property value, renting and investing the difference in SIP yields higher long-term net worth.
              </p>
            </div>
            <button
              onClick={() => onNavigateToTab('calculators', 'sip')}
              className="px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-black text-xs inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              Test SIP Calculator <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {activeMatrix === 'debt' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-lg font-extrabold text-slate-900">
                ⚡ Debt Avalanche (Highest Interest First)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pay off debts strictly sorted by interest rate %. Mathematically optimal: saves the maximum amount of interest cash.
              </p>
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs font-bold text-emerald-900">
                Best for: Logically disciplined borrowers focused on pure interest savings.
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-lg font-extrabold text-slate-900">
                ☃️ Debt Snowball (Smallest Balance First)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pay off smallest loan balance first to gain quick psychological wins.
              </p>
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs font-bold text-amber-900">
                Best for: Borrowers seeking momentum and emotional motivation.
              </div>
            </div>
          </div>
        </div>
      )}

      {activeMatrix === 'fd-sip' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 text-xs">
          <h3 className="text-base font-extrabold text-slate-900">
            Fixed Deposit (FD) vs. Equity SIP Mutual Fund
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-medium">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="font-bold text-slate-900 block">Metric</span>
              <p className="text-slate-500">Expected Annual Returns</p>
              <p className="text-slate-500">Volatility & Capital Risk</p>
              <p className="text-slate-500">Tax Efficiency</p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2">
              <span className="font-bold text-amber-900 block">Fixed Deposit (FD)</span>
              <p className="font-bold text-slate-800">6.0% - 7.5% Guaranteed</p>
              <p className="font-bold text-emerald-700">Zero Principal Risk</p>
              <p className="font-bold text-slate-800">Taxed at Income Slab Rate</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2">
              <span className="font-bold text-emerald-900 block">Equity SIP</span>
              <p className="font-bold text-emerald-700">12.0% - 15.0% Historical</p>
              <p className="font-bold text-amber-700">Market Volatility (Long-term smooth)</p>
              <p className="font-bold text-emerald-700">LTCG Tax Benefits</p>
            </div>
          </div>
        </div>
      )}

      {activeMatrix === 'employment' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 text-xs">
          <h3 className="text-base font-extrabold text-slate-900">
            Salaried W-2 / Form 16 vs. Solopreneur 1099 Tax Benefits
          </h3>
          <p className="text-slate-600 leading-relaxed">
            Solopreneurs and freelancers can write off legitimate operating expenses (laptop, software, home office, health insurance) before calculating net taxable income, whereas salaried employees rely on standard deduction & HRA exemptions.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigateToTab('calculators', 'freelance')}
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              Calculate Freelance Rate & Taxes <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
