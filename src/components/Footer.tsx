import React from 'react';
import { TrendingUp, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenDocView: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenDocView }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold">
                <TrendingUp className="w-4 h-4" />
              </div>
              <span className="text-lg font-black text-white">SmartSaver<span className="text-emerald-400">Hub</span></span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Empowering digitally aware users with transparent financial math calculators and human-verified discount codes.
            </p>
          </div>

          {/* Calculators Quick Links */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200 block">
              Financial Calculators
            </span>
            <ul className="space-y-1.5 font-medium">
              <li>
                <button onClick={() => setActiveTab('calculators')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Smart SIP Calculator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('calculators')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Loan EMI & Prepayment Simulator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('calculators')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Tax Saving Regime Planner
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('calculators')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Freelance Hourly Rate Calculator
                </button>
              </li>
            </ul>
          </div>

          {/* Deals & Tools */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200 block">
              Verified Deals
            </span>
            <ul className="space-y-1.5 font-medium">
              <li>
                <button onClick={() => setActiveTab('deals')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Electronics & Apple Deals
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('deals')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Software & AI Subscriptions
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('deals')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Cloud Hosting & Web Dev
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('deals')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Zero-Fee Demat & Investment Perks
                </button>
              </li>
            </ul>
          </div>

          {/* Documentation & Transparency */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200 block">
              Platform & Strategy
            </span>
            <ul className="space-y-1.5 font-medium">
              <li>
                <button onClick={onOpenDocView} className="text-sky-400 hover:text-sky-300 font-bold underline cursor-pointer">
                  Architecture & Wireframe Doc
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-advisor')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Ask SmartSaver AI Advisor
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('comparison')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Financial Decision Matrix
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="pt-6 border-t border-slate-800/80 text-[11px] text-slate-500 space-y-2">
          <p className="flex items-center gap-1 font-semibold text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Financial & Coupon Verification Disclaimer:
          </p>
          <p>
            SmartSaver Hub provides financial tools and calculators for educational and illustrative purposes only. Projected returns, tax estimations, and loan calculations are based on user inputs and simplified mathematical models. Coupons and promo codes are tested regularly, but availability and terms are subject to change by respective third-party merchants.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between pt-2 text-slate-400 font-medium gap-2">
            <span>© {new Date().getFullYear()} SmartSaver Hub. Built for smart digital consumers.</span>
            <span>100% Free • No Affiliate Markup Guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
