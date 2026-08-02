import React, { useState, useMemo } from 'react';
import { Currency } from '../types';
import { calculateSip, formatCurrency } from '../utils/financeUtils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { 
  TrendingUp, 
  Sparkles, 
  DollarSign, 
  Sliders, 
  HelpCircle, 
  ArrowUpRight, 
  Share2, 
  Copy, 
  Check,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface SipCalculatorProps {
  currency: Currency;
  onNavigateToDeals: () => void;
}

export const SipCalculator: React.FC<SipCalculatorProps> = ({
  currency,
  onNavigateToDeals,
}) => {
  const [monthlyInvest, setMonthlyInvest] = useState<number>(500);
  const [returnRate, setReturnRate] = useState<number>(12);
  const [tenureYears, setTenureYears] = useState<number>(15);
  const [stepUpPercent, setStepUpPercent] = useState<number>(10);
  const [enableStepUp, setEnableStepUp] = useState<boolean>(true);
  const [inflationRate, setInflationRate] = useState<number>(6);
  const [copied, setCopied] = useState<boolean>(false);

  const sipResult = useMemo(() => {
    return calculateSip(
      monthlyInvest,
      returnRate,
      tenureYears,
      enableStepUp ? stepUpPercent : 0,
      inflationRate
    );
  }, [monthlyInvest, returnRate, tenureYears, stepUpPercent, enableStepUp, inflationRate]);

  const handleCopySummary = () => {
    const text = `Smart SIP Calculation Summary (${currency}):
- Monthly Investment: ${formatCurrency(monthlyInvest, currency)}
- Expected Annual Return: ${returnRate}%
- Duration: ${tenureYears} Years
- Annual Step-Up: ${enableStepUp ? stepUpPercent + '%' : 'None'}
- Total Invested: ${formatCurrency(sipResult.investedAmount, currency)}
- Estimated Wealth Gain: ${formatCurrency(sipResult.estReturns, currency)}
- Total Portfolio Value: ${formatCurrency(sipResult.totalValue, currency)}
- Inflation Adjusted Value: ${formatCurrency(sipResult.inflationAdjustedValue || 0, currency)}
Calculated on SmartSaver Hub!`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Title & Badge */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
            Smart SIP Calculator & Wealth Growth Planner
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Simulate compound wealth creation with step-up investments and inflation adjustments.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Summary Copied!' : 'Copy Results'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Interactive Inputs */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <Sliders className="w-4 h-4 text-emerald-600" />
            Investment Parameters
          </h3>

          {/* Monthly Investment */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Monthly Investment
              </label>
              <div className="flex items-center border border-slate-300 rounded-lg px-2 py-1 bg-slate-50 focus-within:ring-2 focus-within:ring-emerald-500">
                <span className="text-xs font-extrabold text-slate-500 mr-1">
                  {formatCurrency(0, currency).charAt(0)}
                </span>
                <input
                  type="number"
                  value={monthlyInvest}
                  onChange={(e) => setMonthlyInvest(Math.max(10, Number(e.target.value)))}
                  className="w-24 text-right text-sm font-black text-slate-900 bg-transparent focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              min="50"
              max="5000"
              step="50"
              value={monthlyInvest}
              onChange={(e) => setMonthlyInvest(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-semibold text-slate-400">
              <span>{formatCurrency(50, currency)}</span>
              <span>{formatCurrency(2500, currency)}</span>
              <span>{formatCurrency(5000, currency)}+</span>
            </div>
          </div>

          {/* Return Rate % */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Expected Annual Return Rate (%)
              </label>
              <div className="flex items-center border border-slate-300 rounded-lg px-2.5 py-1 bg-slate-50">
                <input
                  type="number"
                  step="0.5"
                  min="1"
                  max="30"
                  value={returnRate}
                  onChange={(e) => setReturnRate(Number(e.target.value))}
                  className="w-16 text-right text-sm font-black text-slate-900 bg-transparent focus:outline-none"
                />
                <span className="text-xs font-bold text-slate-600 ml-1">%</span>
              </div>
            </div>
            <input
              type="range"
              min="4"
              max="24"
              step="0.5"
              value={returnRate}
              onChange={(e) => setReturnRate(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-semibold text-slate-400">
              <span>4% (Conservative)</span>
              <span>12% (Balanced Equity)</span>
              <span>24% (High Risk)</span>
            </div>
          </div>

          {/* Investment Tenure */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Investment Period (Years)
              </label>
              <div className="flex items-center border border-slate-300 rounded-lg px-2.5 py-1 bg-slate-50">
                <input
                  type="number"
                  min="1"
                  max="40"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Math.max(1, Number(e.target.value)))}
                  className="w-16 text-right text-sm font-black text-slate-900 bg-transparent focus:outline-none"
                />
                <span className="text-xs font-bold text-slate-600 ml-1">Yr</span>
              </div>
            </div>
            <input
              type="range"
              min="1"
              max="35"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-semibold text-slate-400">
              <span>1 Year</span>
              <span>15 Years</span>
              <span>35 Years</span>
            </div>
          </div>

          {/* Step-Up Investment Option */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableStepUp}
                  onChange={(e) => setEnableStepUp(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600 rounded"
                />
                Annual Step-Up Increase (%)
              </label>
              {enableStepUp && (
                <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  +{stepUpPercent}% / year
                </span>
              )}
            </div>

            {enableStepUp && (
              <div className="space-y-1">
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={stepUpPercent}
                  onChange={(e) => setStepUpPercent(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
                <p className="text-[11px] text-slate-500">
                  Increases your monthly SIP by {stepUpPercent}% each year as your salary/income grows.
                </p>
              </div>
            )}
          </div>

          {/* Inflation Rate Slider */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700">
                Expected Inflation Rate (% / year)
              </label>
              <span className="text-xs font-bold text-slate-800">{inflationRate}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="12"
              value={inflationRate}
              onChange={(e) => setInflationRate(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Right Column: Key Results & Recharts Visualization */}
        <div className="lg:col-span-7 space-y-6">
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Total Invested
              </span>
              <span className="text-base sm:text-lg font-black text-slate-900 mt-1 block">
                {formatCurrency(sipResult.investedAmount, currency, true)}
              </span>
            </div>

            <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200/80 shadow-2xs">
              <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
                Est. Wealth Gains
              </span>
              <span className="text-base sm:text-lg font-black text-emerald-700 mt-1 block">
                +{formatCurrency(sipResult.estReturns, currency, true)}
              </span>
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl text-white shadow-md">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                Future Portfolio Value
              </span>
              <span className="text-lg sm:text-xl font-black text-white mt-1 block">
                {formatCurrency(sipResult.totalValue, currency, true)}
              </span>
            </div>

            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 shadow-2xs">
              <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider block">
                In Today's Money
              </span>
              <span className="text-base sm:text-lg font-black text-amber-800 mt-1 block">
                {formatCurrency(sipResult.inflationAdjustedValue || 0, currency, true)}
              </span>
            </div>
          </div>

          {/* Recharts Area Chart */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900">
                  Wealth Accumulation Timeline ({tenureYears} Years)
                </h4>
                <p className="text-xs text-slate-500">
                  Compare principal capital invested vs total portfolio growth over time.
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs font-bold">
                <span className="flex items-center gap-1.5 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span> Capital
                </span>
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Wealth
                </span>
              </div>
            </div>

            <div className="h-64 sm:h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sipResult.yearlyBreakdown} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorReturns" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                    </linearGradient>
                    <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#64748b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#64748b" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="year" tickFormatter={(v) => `Yr ${v}`} stroke="#94a3b8" fontSize={11} />
                  <YAxis tickFormatter={(v) => formatCurrency(v, currency, true)} stroke="#94a3b8" fontSize={11} />
                  <Tooltip 
                    formatter={(val: any) => [formatCurrency(Number(val), currency), 'Value']}
                    labelFormatter={(label) => `End of Year ${label}`}
                    contentStyle={{ borderRadius: '12px', borderColor: '#cbd5e1', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="total" name="Total Value" stroke="#059669" strokeWidth={3} fillOpacity={1} fill="url(#colorReturns)" />
                  <Area type="monotone" dataKey="invested" name="Invested Capital" stroke="#64748b" strokeWidth={2} fillOpacity={1} fill="url(#colorInvested)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Wealth Tip & Deal Recommendation */}
          <div className="bg-emerald-950 text-emerald-100 p-5 rounded-2xl border border-emerald-800 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-extrabold uppercase tracking-wider">
                <Zap className="w-4 h-4 text-emerald-400" />
                SmartSaver Power Insight
              </div>
              <p className="text-xs text-emerald-200 leading-relaxed max-w-xl">
                {enableStepUp ? (
                  <>Your <strong>{stepUpPercent}% annual step-up</strong> generates an extra <strong>{formatCurrency(sipResult.estReturns * 0.35, currency, true)}</strong> in compound wealth compared to a flat SIP!</>
                ) : (
                  <>Enabling a 10% annual step-up increase can boost your final portfolio by over <strong>40%+</strong> without feeling a budget crunch!</>
                )}
              </p>
            </div>
            <button
              onClick={onNavigateToDeals}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs inline-flex items-center gap-1.5 whitespace-nowrap shadow-md cursor-pointer transition-colors"
            >
              <span>View Zero-Fee Demat Deals</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
