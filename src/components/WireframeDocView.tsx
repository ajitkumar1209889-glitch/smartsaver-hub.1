import React from 'react';
import { 
  FileText, 
  X, 
  Layers, 
  CheckCircle2, 
  Compass, 
  ArrowRight, 
  Layout, 
  ShieldCheck, 
  Terminal,
  Tag,
  Calculator,
  Bot
} from 'lucide-react';

interface WireframeDocViewProps {
  onClose: () => void;
}

export const WireframeDocView: React.FC<WireframeDocViewProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 sticky top-0 bg-white z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Site Architecture & Strategy Package
              </h2>
              <p className="text-xs text-slate-500">
                Product Blueprint, User Flow, Section Wireframe & Microcopy Strategy
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section 1: Site Architecture & User Flow */}
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <Compass className="w-5 h-5 text-emerald-600" />
            1. Site Architecture & User Flow Blueprint
          </h3>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-3 font-sans text-slate-700">
            <div className="font-bold text-slate-900 text-sm">
              🚀 Dual Core Pillar Navigation Flow:
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                <span className="font-extrabold text-emerald-700 block">Pillar 1: Calculators & Planners</span>
                <p className="text-[11px] text-slate-600">
                  User enters via Hero or Navbar → Selects tool (SIP / EMI / Tax / Freelance) → Adjusts real-time sliders → Views live Recharts graph + metric cards → Receives AI power insight → Clicks direct deal link to claim recommended tool savings.
                </p>
              </div>

              <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                <span className="font-extrabold text-amber-700 block">Pillar 2: Verified Deals Aggregator</span>
                <p className="text-[11px] text-slate-600">
                  User switches to Deals tab → Filters by Category / Search → Views verified discount cards → One-click copies promo code with instant confetti → Inspects success rate & upvotes/downvotes → Option to submit a new deal.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Section-by-Section Wireframe & Content Strategy */}
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
            <Layout className="w-5 h-5 text-sky-600" />
            2. Section-by-Section Wireframe & Content Copy Matrix
          </h3>

          <div className="space-y-4 text-xs">
            {/* Homepage Hero */}
            <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-2">
              <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] bg-slate-100 px-2 py-0.5 rounded">
                Section 1: Homepage Hero Banner
              </span>
              <p><strong>Heading:</strong> "Smart Financial Math Meets Real Verified Savings"</p>
              <p><strong>Subheading:</strong> "Calculate your wealth growth, optimize loan interest, master taxes, price freelance work, and claim 100% human-verified discount codes."</p>
              <p><strong>Microcopy & CTAs:</strong> "100% Free & Transparent" • "No Hidden Fees" • Quick Jump Pill Buttons [SIP], [EMI], [Tax], [Freelance], [Verified Coupons].</p>
            </div>

            {/* Smart SIP Calculator */}
            <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-2">
              <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] bg-slate-100 px-2 py-0.5 rounded">
                Section 2: Smart SIP Calculator Wireframe
              </span>
              <p><strong>Layout:</strong> 5-column slider control panel on left, 7-column Recharts Area Chart & summary metrics on right.</p>
              <p><strong>Inputs:</strong> Monthly Investment, Expected Annual Return %, Duration (Years), Annual Step-Up % toggle, Inflation Rate % slider.</p>
              <p><strong>Outputs:</strong> Total Capital Invested, Estimated Wealth Gains, Future Portfolio Value, Inflation-Adjusted Purchasing Power.</p>
            </div>

            {/* Loan EMI Calculator */}
            <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-2">
              <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] bg-slate-100 px-2 py-0.5 rounded">
                Section 3: Loan EMI & Prepayment Simulator Wireframe
              </span>
              <p><strong>Layout:</strong> Loan details input card + Extra Monthly Prepayment slider + Recharts Donut Chart principal/interest split + Year-by-Year Amortization Schedule table toggle.</p>
              <p><strong>Value Prop:</strong> "See how an extra $100/mo prepayment slashes $12,400+ in interest and cuts 4 years off loan tenure!"</p>
            </div>

            {/* Verified Deals Aggregator */}
            <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-2">
              <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] bg-slate-100 px-2 py-0.5 rounded">
                Section 4: Deal & Discount Aggregator Wireframe
              </span>
              <p><strong>Layout:</strong> Real-time Search Bar + Category Chips [Electronics, Software, Finance, Hosting, Fashion] + 3-Column Responsive Deal Card Grid.</p>
              <p><strong>Card Components:</strong> Store Brand, Discount Badge ("85% OFF"), Verification Timestamp ("Verified 10 mins ago"), Working Success Rate %, Copy Code Button with Confetti, Upvote/Downvote feedback, Submit Deal Trigger.</p>
            </div>
          </div>
        </div>

        {/* Close Modal Button */}
        <div className="pt-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs cursor-pointer hover:bg-slate-800"
          >
            Close Strategy Package
          </button>
        </div>
      </div>
    </div>
  );
};
