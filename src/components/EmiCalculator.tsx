import React, { useState, useMemo } from 'react';
import { Currency } from '../types';
import { calculateEmi, formatCurrency } from '../utils/financeUtils';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  Legend 
} from 'recharts';
import { 
  Percent, 
  Sliders, 
  Table, 
  Check, 
  Copy, 
  ArrowRight, 
  Zap, 
  HelpCircle,
  TrendingDown,
  Layers
} from 'lucide-react';

interface EmiCalculatorProps {
  currency: Currency;
  onNavigateToDeals: () => void;
}

export const EmiCalculator: React.FC<EmiCalculatorProps> = ({
  currency,
  onNavigateToDeals,
}) => {
  const [loanAmount, setLoanAmount] = useState<number>(250000);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [extraMonthlyPayment, setExtraMonthlyPayment] = useState<number>(100);
  const [showTable, setShowTable] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const emiResult = useMemo(() => {
    return calculateEmi(loanAmount, interestRate, tenureYears);
  }, [loanAmount, interestRate, tenureYears]);

  // Prepayment simulation impact calculation
  const prepaymentImpact = useMemo(() => {
    if (extraMonthlyPayment <= 0) return null;
    const r = interestRate / 12 / 100;
    const originalEmi = emiResult.monthlyEmi;
    const newMonthlyPayment = originalEmi + extraMonthlyPayment;

    let balance = loanAmount;
    let monthsCount = 0;
    let totalInterestPaid = 0;

    while (balance > 0 && monthsCount < tenureYears * 12 * 2) {
      monthsCount++;
      const interestForMonth = balance * r;
      totalInterestPaid += interestForMonth;
      const principalForMonth = newMonthlyPayment - interestForMonth;
      balance = Math.max(0, balance - principalForMonth);
    }

    const savedMonths = Math.max(0, tenureYears * 12 - monthsCount);
    const savedYears = (savedMonths / 12).toFixed(1);
    const savedInterest = Math.max(0, emiResult.totalInterest - totalInterestPaid);

    return {
      newTenureMonths: monthsCount,
      savedMonths,
      savedYears,
      savedInterest: Math.round(savedInterest),
    };
  }, [loanAmount, interestRate, tenureYears, extraMonthlyPayment, emiResult]);

  const pieData = [
    { name: 'Principal Amount', value: emiResult.principalAmount, color: '#0f172a' },
    { name: 'Total Interest', value: emiResult.totalInterest, color: '#f59e0b' },
  ];

  const handleCopySummary = () => {
    const text = `Loan EMI Calculation Summary (${currency}):
- Loan Principal: ${formatCurrency(loanAmount, currency)}
- Annual Interest Rate: ${interestRate}%
- Loan Tenure: ${tenureYears} Years
- Monthly EMI: ${formatCurrency(emiResult.monthlyEmi, currency)}
- Total Interest Payable: ${formatCurrency(emiResult.totalInterest, currency)}
- Total Payment (Principal + Interest): ${formatCurrency(emiResult.totalAmount, currency)}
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
            <Percent className="w-6 h-6 text-amber-500" />
            Smart Loan EMI & Prepayment Optimizer
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Calculate exact monthly repayments and simulate how small extra prepayments slash years of interest.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy Summary'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Sliders & Controls */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <Sliders className="w-4 h-4 text-amber-500" />
            Loan Details
          </h3>

          {/* Loan Amount */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Loan Amount
              </label>
              <div className="flex items-center border border-slate-300 rounded-lg px-2 py-1 bg-slate-50">
                <span className="text-xs font-extrabold text-slate-500 mr-1">
                  {formatCurrency(0, currency).charAt(0)}
                </span>
                <input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Math.max(1000, Number(e.target.value)))}
                  className="w-28 text-right text-sm font-black text-slate-900 bg-transparent focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              min="10000"
              max="1000000"
              step="5000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-semibold text-slate-400">
              <span>{formatCurrency(10000, currency)}</span>
              <span>{formatCurrency(500000, currency)}</span>
              <span>{formatCurrency(1000000, currency)}</span>
            </div>
          </div>

          {/* Interest Rate % */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Annual Interest Rate (%)
              </label>
              <div className="flex items-center border border-slate-300 rounded-lg px-2.5 py-1 bg-slate-50">
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="25"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-16 text-right text-sm font-black text-slate-900 bg-transparent focus:outline-none"
                />
                <span className="text-xs font-bold text-slate-600 ml-1">%</span>
              </div>
            </div>
            <input
              type="range"
              min="3"
              max="18"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-semibold text-slate-400">
              <span>3% (Low)</span>
              <span>8.5% (Standard)</span>
              <span>18% (Personal Loan)</span>
            </div>
          </div>

          {/* Tenure Years */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Loan Tenure (Years)
              </label>
              <div className="flex items-center border border-slate-300 rounded-lg px-2.5 py-1 bg-slate-50">
                <input
                  type="number"
                  min="1"
                  max="30"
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
              max="30"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-semibold text-slate-400">
              <span>1 Year</span>
              <span>15 Years</span>
              <span>30 Years</span>
            </div>
          </div>

          {/* Prepayment Simulator */}
          <div className="pt-4 border-t border-slate-100 space-y-3 bg-amber-50/50 p-4 rounded-xl border border-amber-200/60">
            <div className="flex items-center justify-between">
              <label className="text-xs font-extrabold text-amber-950 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-600" />
                Extra Monthly Prepayment
              </label>
              <span className="text-xs font-black text-amber-800">
                +{formatCurrency(extraMonthlyPayment, currency)} / mo
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              step="25"
              value={extraMonthlyPayment}
              onChange={(e) => setExtraMonthlyPayment(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
            {prepaymentImpact && (
              <div className="text-xs text-amber-900 space-y-1 font-medium bg-white p-3 rounded-lg border border-amber-200">
                <p>
                  🎉 Paying <strong>+{formatCurrency(extraMonthlyPayment, currency)}/mo</strong> extra saves you{' '}
                  <strong className="text-emerald-700 font-extrabold">{formatCurrency(prepaymentImpact.savedInterest, currency)}</strong> in total interest!
                </p>
                <p className="text-[11px] text-amber-800">
                  Cut your loan duration by <strong>{prepaymentImpact.savedYears} Years</strong> earlier!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Key Metrics & Pie Breakout */}
        <div className="lg:col-span-7 space-y-6">
          {/* EMI Output Card */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-md grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-1">
              <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider block">
                Monthly EMI
              </span>
              <span className="text-2xl sm:text-3xl font-black text-white">
                {formatCurrency(emiResult.monthlyEmi, currency)}
              </span>
              <span className="text-[11px] text-slate-400 block">Due per month</span>
            </div>

            <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-6">
              <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider block">
                Total Interest Payable
              </span>
              <span className="text-lg sm:text-xl font-black text-amber-300">
                {formatCurrency(emiResult.totalInterest, currency)}
              </span>
              <span className="text-[11px] text-slate-400 block">
                {((emiResult.totalInterest / emiResult.totalAmount) * 100).toFixed(1)}% of total payout
              </span>
            </div>

            <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-6">
              <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">
                Total Amount Payable
              </span>
              <span className="text-lg sm:text-xl font-black text-slate-100">
                {formatCurrency(emiResult.totalAmount, currency)}
              </span>
              <span className="text-[11px] text-slate-400 block">Principal + Interest</span>
            </div>
          </div>

          {/* Recharts Pie Chart Breakout */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-7 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val: any) => [formatCurrency(Number(val), currency), 'Amount']} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="sm:col-span-5 space-y-3 text-xs font-medium">
              <h4 className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">
                Breakdown Share
              </h4>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200">
                <span className="flex items-center gap-2 font-bold text-slate-900">
                  <span className="w-3 h-3 rounded-full bg-slate-900"></span> Principal
                </span>
                <span className="font-black text-slate-900">
                  {formatCurrency(emiResult.principalAmount, currency, true)}
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-amber-50 border border-amber-200">
                <span className="flex items-center gap-2 font-bold text-amber-900">
                  <span className="w-3 h-3 rounded-full bg-amber-500"></span> Interest
                </span>
                <span className="font-black text-amber-800">
                  {formatCurrency(emiResult.totalInterest, currency, true)}
                </span>
              </div>

              <button
                onClick={() => setShowTable(!showTable)}
                className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Table className="w-3.5 h-3.5" />
                {showTable ? 'Hide Schedule' : 'View Year-by-Year Schedule'}
              </button>
            </div>
          </div>

          {/* Amortization Schedule Table */}
          {showTable && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 overflow-x-auto">
              <h4 className="text-sm font-extrabold text-slate-900">
                Yearly Amortization Schedule
              </h4>
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase font-bold text-[10px]">
                    <th className="py-2 px-3">Year</th>
                    <th className="py-2 px-3">Principal Paid</th>
                    <th className="py-2 px-3">Interest Paid</th>
                    <th className="py-2 px-3">Remaining Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {emiResult.yearlyBreakdown.map((row) => (
                    <tr key={row.year} className="hover:bg-slate-50/80">
                      <td className="py-2.5 px-3 font-bold text-slate-900">Year {row.year}</td>
                      <td className="py-2.5 px-3 text-emerald-700 font-semibold">{formatCurrency(row.principalPaid, currency)}</td>
                      <td className="py-2.5 px-3 text-amber-700 font-semibold">{formatCurrency(row.interestPaid, currency)}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{formatCurrency(row.balance, currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
