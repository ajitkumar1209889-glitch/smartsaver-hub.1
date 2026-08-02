import React, { useState } from 'react';
import { Currency } from './types';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { SipCalculator } from './components/SipCalculator';
import { EmiCalculator } from './components/EmiCalculator';
import { TaxPlanner } from './components/TaxPlanner';
import { FreelanceRateCalculator } from './components/FreelanceRateCalculator';
import { DealsAggregator } from './components/DealsAggregator';
import { AiFinancialAdvisor } from './components/AiFinancialAdvisor';
import { ComparisonTool } from './components/ComparisonTool';
import { WireframeDocView } from './components/WireframeDocView';
import { Footer } from './components/Footer';
import { TrendingUp, Percent, Receipt, Briefcase } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('calculators');
  const [activeCalculator, setActiveCalculator] = useState<string>('sip');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [showDocModal, setShowDocModal] = useState<boolean>(false);

  const handleNavigateToDeals = () => {
    setActiveTab('deals');
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleNavigateToTab = (tab: string, sub?: string) => {
    setActiveTab(tab);
    if (sub) setActiveCalculator(sub);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col selection:bg-emerald-200 selection:text-emerald-900">
      {/* Top Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currency={currency}
        setCurrency={setCurrency}
        onOpenDocView={() => setShowDocModal(true)}
      />

      {/* Hero Banner with Quick Jump Actions */}
      <HeroBanner
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeCalculator={activeCalculator}
        setActiveCalculator={setActiveCalculator}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pillar 1: Financial Calculators Tab */}
        {activeTab === 'calculators' && (
          <div className="space-y-8">
            {/* Calculator Sub-navigation Pills */}
            <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-2xs">
              <button
                onClick={() => setActiveCalculator('sip')}
                className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeCalculator === 'sip'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>Smart SIP Calculator</span>
              </button>

              <button
                onClick={() => setActiveCalculator('emi')}
                className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeCalculator === 'emi'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Percent className="w-4 h-4" />
                <span>Loan EMI Calculator</span>
              </button>

              <button
                onClick={() => setActiveCalculator('tax')}
                className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeCalculator === 'tax'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Receipt className="w-4 h-4" />
                <span>Tax Saving Planner</span>
              </button>

              <button
                onClick={() => setActiveCalculator('freelance')}
                className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeCalculator === 'freelance'
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>Freelance Rate Calc</span>
              </button>
            </div>

            {/* Active Calculator Component */}
            {activeCalculator === 'sip' && (
              <SipCalculator
                currency={currency}
                onNavigateToDeals={handleNavigateToDeals}
              />
            )}

            {activeCalculator === 'emi' && (
              <EmiCalculator
                currency={currency}
                onNavigateToDeals={handleNavigateToDeals}
              />
            )}

            {activeCalculator === 'tax' && (
              <TaxPlanner
                currency={currency}
                onNavigateToDeals={handleNavigateToDeals}
              />
            )}

            {activeCalculator === 'freelance' && (
              <FreelanceRateCalculator
                currency={currency}
                onNavigateToDeals={handleNavigateToDeals}
              />
            )}
          </div>
        )}

        {/* Pillar 2: Verified Deals & Discount Aggregator */}
        {activeTab === 'deals' && (
          <DealsAggregator currency={currency} />
        )}

        {/* Comparison Hub */}
        {activeTab === 'comparison' && (
          <ComparisonTool
            currency={currency}
            onNavigateToTab={handleNavigateToTab}
          />
        )}

        {/* AI Financial Advisor Chat */}
        {activeTab === 'ai-advisor' && (
          <AiFinancialAdvisor currency={currency} />
        )}
      </main>

      {/* Interactive Architecture & Strategy Package Modal View */}
      {showDocModal && (
        <WireframeDocView onClose={() => setShowDocModal(false)} />
      )}

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenDocView={() => setShowDocModal(true)}
      />
    </div>
  );
}
