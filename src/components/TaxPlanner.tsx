import React, { useState, useMemo } from 'react';
import { Currency } from '../types';
import { calculateTaxComparison, formatCurrency } from '../utils/financeUtils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { 
  Receipt, 
  Sliders, 
  CheckCircle2, 
  Sparkles, 
  HelpCircle, 
  Copy, 
  Check, 
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';

interface TaxPlannerProps {
  currency: Currency;
  onNavigateToDeals: () => void;
}

export const TaxPlanner: React.FC<TaxPlannerProps> = ({
  currency,
  onNavigateToDeals,
}) => {
  const [grossIncome, setGrossIncome] = useState<number>(120000);
  const [deduction80C, setDeduction80C] = useState<number>(15000); // e.g. 401k / EPF / ELSS
  const [deduction80D, setDeduction80D] = useState<number>(3000);  // Health Insurance
  const [hraInterest, setHraInterest] = useState<number>(12000);   // HRA / Mortgage Interest
  const [standardDeduction, setStandardDeduction] = useState<number>(5000);
  const [copied, setCopied] = useState<boolean>(false);

  const taxComparison = useMemo(() => {
    return calculateTaxComparison(
      grossIncome,
      deduction80C,
      deduction80D,
      hraInterest,
      standardDeduction
    );
  }, [grossIncome, deduction80C, deduction80D, hraInterest, standardDeduction]);

  const barData = [
    {
      regime: 'Old Regime (With Deductions)',
      Tax: taxComparison.taxOld,
      TakeHome: Math.max(0, grossIncome - taxComparison.taxOld),
    },
    {
      regime: 'New Regime (Simplified)',
      Tax: taxComparison.taxNew,
      TakeHome: Math.max(0, grossIncome - taxComparison.taxNew),
    },
  ];

  const handleCopySummary = () => {
    const text = `Tax Savings Comparison Summary (${currency}):
- Annual Gross Income: ${formatCurrency(grossIncome, currency)}
- Total Deductions Claimed: ${formatCurrency(taxComparison.totalDeductions, currency)}
- Old Tax Regime Payable: ${formatCurrency(taxComparison.taxOld, currency)}
- New Tax Regime Payable: ${formatCurrency(taxComparison.taxNew, currency)}
- Optimal Regime: ${taxComparison.recommended} Regime (Saves ${formatCurrency(taxComparison.savingsAmount, currency)}/yr)
Calculated on SmartSaver Hub!`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Receipt className="w-6 h-6 text-indigo-600" />
            Smart Tax Saving Planner & Regime Optimizer
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Compare Old vs New Tax Regimes side-by-side to find your maximum take-home salary.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy Tax Plan'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Sliders for Deductions */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <Sliders className="w-4 h-4 text-indigo-600" />
            Income & Investment Inputs
          </h3>

          {/* Annual Gross Income */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Annual Gross Income
              </label>
              <div className="flex items-center border border-slate-300 rounded-lg px-2 py-1 bg-slate-50">
                <span className="text-xs font-extrabold text-slate-500 mr-1">
                  {formatCurrency(0, currency).charAt(0)}
                </span>
                <input
                  type="number"
                  value={grossIncome}
                  onChange={(e) => setGrossIncome(Math.max(1000, Number(e.target.value)))}
                  className="w-28 text-right text-sm font-black text-slate-900 bg-transparent focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              min="20000"
              max="300000"
              step="5000"
              value={grossIncome}
              onChange={(e) => setGrossIncome(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          {/* 80C Investment Deductions */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                80C / 401(k) / ELSS Investments
              </label>
              <span className="text-xs font-extrabold text-indigo-700">
                {formatCurrency(deduction80C, currency)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="25000"
              step="500"
              value={deduction80C}
              onChange={(e) => setDeduction80C(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <p className="text-[11px] text-slate-500">
              EPF, Provident Funds, Tax-saving Mutual Funds, Life Insurance.
            </p>
          </div>

          {/* Health Insurance 80D */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Health Insurance & Medical Deductions
              </label>
              <span className="text-xs font-extrabold text-indigo-700">
                {formatCurrency(deduction80D, currency)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="10000"
              step="250"
              value={deduction80D}
              onChange={(e) => setDeduction80D(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          {/* HRA / Mortgage Interest */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                House Rent (HRA) / Home Loan Interest
              </label>
              <span className="text-xs font-extrabold text-indigo-700">
                {formatCurrency(hraInterest, currency)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="30000"
              step="500"
              value={hraInterest}
              onChange={(e) => setHraInterest(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Right Column: Comparative Results & Recommendation */}
        <div className="lg:col-span-7 space-y-6">
          {/* Optimal Recommendation Callout */}
          <div className={`p-6 rounded-2xl border shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
            taxComparison.recommended === 'NEW' 
              ? 'bg-emerald-900 text-white border-emerald-700'
              : taxComparison.recommended === 'OLD'
              ? 'bg-indigo-900 text-white border-indigo-700'
              : 'bg-slate-900 text-white border-slate-700'
          }`}>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                <Zap className="w-4 h-4 text-amber-400" /> Recommended Choice
              </div>
              <h3 className="text-xl font-black">
                {taxComparison.recommended === 'NEW' && 'New Tax Regime is Better'}
                {taxComparison.recommended === 'OLD' && 'Old Tax Regime Saves More'}
                {taxComparison.recommended === 'EQUAL' && 'Both Tax Regimes give Equal Tax'}
              </h3>
              <p className="text-xs text-slate-200">
                {taxComparison.savingsAmount > 0 ? (
                  <>You save <strong className="text-amber-300 text-sm font-black">{formatCurrency(taxComparison.savingsAmount, currency)}</strong> per year by opting for the <strong>{taxComparison.recommended}</strong> regime!</>
                ) : (
                  'Both regimes yield identical tax liability for your income bracket.'
                )}
              </p>
            </div>
            <button
              onClick={onNavigateToDeals}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs inline-flex items-center gap-1.5 whitespace-nowrap shadow-md cursor-pointer transition-colors"
            >
              <span>Get Free Tax Audit Deal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Bar Chart Comparison */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h4 className="text-sm font-extrabold text-slate-900">
              Tax Liability vs Take-Home Salary Breakdown
            </h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="regime" stroke="#64748b" fontSize={11} />
                  <YAxis tickFormatter={(v) => formatCurrency(v, currency, true)} stroke="#64748b" fontSize={11} />
                  <Tooltip formatter={(val: any) => [formatCurrency(Number(val), currency), 'Amount']} />
                  <Legend />
                  <Bar dataKey="Tax" name="Tax Payable" fill="#ef4444" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="TakeHome" name="Net Take-Home" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Metric Comparison Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Old Regime Tax
              </span>
              <span className="text-xl font-black text-slate-900">
                {formatCurrency(taxComparison.taxOld, currency)}
              </span>
              <span className="text-[11px] text-slate-500 block">
                Taxable Income: {formatCurrency(taxComparison.taxableIncomeOld, currency)}
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                New Regime Tax
              </span>
              <span className="text-xl font-black text-slate-900">
                {formatCurrency(taxComparison.taxNew, currency)}
              </span>
              <span className="text-[11px] text-slate-500 block">
                Taxable Income: {formatCurrency(taxComparison.taxableIncomeNew, currency)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
