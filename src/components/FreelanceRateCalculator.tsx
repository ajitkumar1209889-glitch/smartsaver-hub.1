import React, { useState, useMemo } from 'react';
import { Currency } from '../types';
import { calculateFreelanceRate, formatCurrency } from '../utils/financeUtils';
import { 
  Briefcase, 
  Sliders, 
  Clock, 
  DollarSign, 
  Zap, 
  Check, 
  Copy, 
  ArrowUpRight,
  TrendingUp,
  Calendar,
  Layers
} from 'lucide-react';

interface FreelanceRateCalculatorProps {
  currency: Currency;
  onNavigateToDeals: () => void;
}

export const FreelanceRateCalculator: React.FC<FreelanceRateCalculatorProps> = ({
  currency,
  onNavigateToDeals,
}) => {
  const [desiredIncome, setDesiredIncome] = useState<number>(85000);
  const [overhead, setOverhead] = useState<number>(12000);
  const [vacationDays, setVacationDays] = useState<number>(20);
  const [holidays, setHolidays] = useState<number>(10);
  const [sickDays, setSickDays] = useState<number>(10);
  const [unbillablePercent, setUnbillablePercent] = useState<number>(25);
  const [taxRate, setTaxRate] = useState<number>(25);
  const [copied, setCopied] = useState<boolean>(false);

  const rateResult = useMemo(() => {
    return calculateFreelanceRate(
      desiredIncome,
      overhead,
      vacationDays,
      holidays,
      sickDays,
      unbillablePercent,
      taxRate
    );
  }, [desiredIncome, overhead, vacationDays, holidays, sickDays, unbillablePercent, taxRate]);

  const handleCopyRateCard = () => {
    const text = `Freelancer Pricing Summary (${currency}):
- Target Take-Home Income: ${formatCurrency(desiredIncome, currency)}/yr
- Recommended Hourly Rate: ${formatCurrency(rateResult.hourlyRate, currency)}/hr
- Day Rate (8 hrs): ${formatCurrency(rateResult.dailyRate, currency)}/day
- Monthly Retainer: ${formatCurrency(rateResult.monthlyRetainer, currency)}/mo
- Required Annual Gross Revenue: ${formatCurrency(rateResult.totalRequiredRevenue, currency)}
- Total Billable Hours: ${rateResult.billableHoursPerYear} hrs/yr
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
            <Briefcase className="w-6 h-6 text-teal-600" />
            Freelancer & Creator Hourly Rate Calculator
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Determine your exact minimum hourly and project rates based on expenses, vacation, taxes, and unbillable admin time.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyRateCard}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Rate Card Copied!' : 'Copy Rate Card'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Sliders & Expense Inputs */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <Sliders className="w-4 h-4 text-teal-600" />
            Financial Targets & Operating Overhead
          </h3>

          {/* Desired Take Home */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Target Net Annual Take-Home Income
              </label>
              <div className="flex items-center border border-slate-300 rounded-lg px-2 py-1 bg-slate-50">
                <span className="text-xs font-extrabold text-slate-500 mr-1">
                  {formatCurrency(0, currency).charAt(0)}
                </span>
                <input
                  type="number"
                  value={desiredIncome}
                  onChange={(e) => setDesiredIncome(Math.max(1000, Number(e.target.value)))}
                  className="w-28 text-right text-sm font-black text-slate-900 bg-transparent focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              min="20000"
              max="250000"
              step="5000"
              value={desiredIncome}
              onChange={(e) => setDesiredIncome(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />
          </div>

          {/* Annual Operating Expenses */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Annual Business Overhead & Software
              </label>
              <span className="text-xs font-extrabold text-teal-700">
                {formatCurrency(overhead, currency)}
              </span>
            </div>
            <input
              type="range"
              min="1000"
              max="50000"
              step="500"
              value={overhead}
              onChange={(e) => setOverhead(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <p className="text-[11px] text-slate-500">
              Laptop amort, Adobe/Figma/GitHub subs, web hosting, accounting, health insurance.
            </p>
          </div>

          {/* Days Off Sliders */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-teal-600" /> Time Off Allowance
            </h4>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-bold block">Vacation Days</span>
                <input
                  type="number"
                  value={vacationDays}
                  onChange={(e) => setVacationDays(Number(e.target.value))}
                  className="w-full text-center font-extrabold text-slate-900 bg-transparent"
                />
              </div>

              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-bold block">Holidays</span>
                <input
                  type="number"
                  value={holidays}
                  onChange={(e) => setHolidays(Number(e.target.value))}
                  className="w-full text-center font-extrabold text-slate-900 bg-transparent"
                />
              </div>

              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-bold block">Sick Days</span>
                <input
                  type="number"
                  value={sickDays}
                  onChange={(e) => setSickDays(Number(e.target.value))}
                  className="w-full text-center font-extrabold text-slate-900 bg-transparent"
                />
              </div>
            </div>
          </div>

          {/* Unbillable Ratio & Tax Rate */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Unbillable Time (Sales, Proposals, Admin):</span>
                <span className="text-teal-700 font-black">{unbillablePercent}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                value={unbillablePercent}
                onChange={(e) => setUnbillablePercent(Number(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Self-Employment Tax Rate (%):</span>
                <span className="text-teal-700 font-black">{taxRate}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="40"
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Key Rate Cards & Pricing Breakdown */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Rate Hero Cards */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-md grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-1">
              <span className="text-xs font-extrabold text-teal-400 uppercase tracking-wider block">
                Minimum Hourly Rate
              </span>
              <span className="text-3xl font-black text-white">
                {formatCurrency(rateResult.hourlyRate, currency)}
                <span className="text-sm font-semibold text-slate-400">/hr</span>
              </span>
              <span className="text-[11px] text-slate-400 block">Covers income + overhead + tax</span>
            </div>

            <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-6">
              <span className="text-xs font-extrabold text-teal-400 uppercase tracking-wider block">
                Daily Rate (8 hrs)
              </span>
              <span className="text-2xl font-black text-teal-300">
                {formatCurrency(rateResult.dailyRate, currency)}
                <span className="text-xs font-semibold text-slate-400">/day</span>
              </span>
              <span className="text-[11px] text-slate-400 block">Day rate standard</span>
            </div>

            <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-6">
              <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">
                Monthly Retainer
              </span>
              <span className="text-2xl font-black text-slate-100">
                {formatCurrency(rateResult.monthlyRetainer, currency)}
                <span className="text-xs font-semibold text-slate-400">/mo</span>
              </span>
              <span className="text-[11px] text-slate-400 block">Predictable recurring bill</span>
            </div>
          </div>

          {/* Breakdown Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Required Revenue
              </span>
              <span className="text-lg font-black text-slate-900">
                {formatCurrency(rateResult.totalRequiredRevenue, currency, true)}
              </span>
              <span className="text-[10px] text-slate-500 block">Gross before tax</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Billable Hours
              </span>
              <span className="text-lg font-black text-slate-900">
                {rateResult.billableHoursPerYear} <span className="text-xs font-normal">hrs/yr</span>
              </span>
              <span className="text-[10px] text-slate-500 block">~{Math.round(rateResult.billableHoursPerYear / 52)} hrs/week</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Working Days
              </span>
              <span className="text-lg font-black text-slate-900">
                {rateResult.workingDaysPerYear} <span className="text-xs font-normal">days</span>
              </span>
              <span className="text-[10px] text-slate-500 block">Excluding holidays</span>
            </div>
          </div>

          {/* Deal Callout for Freelancers */}
          <div className="bg-teal-950 text-teal-100 p-5 rounded-2xl border border-teal-800 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-teal-400 text-xs font-extrabold uppercase tracking-wider">
                <Zap className="w-4 h-4 text-teal-400" />
                Cut Your Business Overhead
              </div>
              <p className="text-xs text-teal-200 max-w-xl">
                Lower your $ {overhead} annual operating costs by grabbing verified freelancer software deals on Figma, Adobe, VPNs, and Cloud Hosting!
              </p>
            </div>
            <button
              onClick={onNavigateToDeals}
              className="px-4 py-2.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-black text-xs inline-flex items-center gap-1.5 whitespace-nowrap shadow-md cursor-pointer transition-colors"
            >
              <span>Explore Software Coupons</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
