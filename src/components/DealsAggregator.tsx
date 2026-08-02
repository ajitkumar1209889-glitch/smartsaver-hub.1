import React, { useState, useMemo } from 'react';
import { Deal, DealCategory, Currency } from '../types';
import { INITIAL_DEALS } from '../data/dealsData';
import { formatCurrency } from '../utils/financeUtils';
import confetti from 'canvas-confetti';
import { 
  Tag, 
  Search, 
  CheckCircle2, 
  ThumbsUp, 
  ThumbsDown, 
  Copy, 
  Check, 
  ExternalLink, 
  PlusCircle, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  X,
  Filter,
  DollarSign
} from 'lucide-react';

interface DealsAggregatorProps {
  currency: Currency;
}

export const DealsAggregator: React.FC<DealsAggregatorProps> = ({ currency }) => {
  const [deals, setDeals] = useState<Deal[]>(INITIAL_DEALS);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<DealCategory>('All');
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);

  // New Deal Form state
  const [newTitle, setNewTitle] = useState('');
  const [newStore, setNewStore] = useState('');
  const [newCategory, setNewCategory] = useState<DealCategory>('Software');
  const [newDiscount, setNewDiscount] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const categories: DealCategory[] = [
    'All',
    'Electronics',
    'Software',
    'Finance',
    'Hosting & Cloud',
    'Fashion',
  ];

  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => {
      const matchesCategory = selectedCategory === 'All' || deal.category === selectedCategory;
      const matchesSearch = 
        deal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        deal.store.toLowerCase().includes(searchQuery.toLowerCase()) ||
        deal.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (deal.code && deal.code.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [deals, selectedCategory, searchQuery]);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);

    // Fire Confetti Animation
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 }
    });

    setTimeout(() => setCopiedCodeId(null), 2500);
  };

  const handleUpvote = (id: string) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, upvotes: d.upvotes + 1 } : d))
    );
  };

  const handleDownvote = (id: string) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, downvotes: d.downvotes + 1 } : d))
    );
  };

  const handleAddSubmitDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newStore) return;

    const newDealObj: Deal = {
      id: `user-deal-${Date.now()}`,
      title: newTitle,
      store: newStore,
      category: newCategory,
      discount: newDiscount || 'DEAL',
      description: newDescription || 'Community submitted discount coupon.',
      code: newCode,
      link: '#',
      isVerified: true,
      verifiedTime: 'Verified just now',
      successRate: 100,
      upvotes: 1,
      downvotes: 0,
      expiryDate: '2026-12-31',
      badge: 'NEW',
      featured: false,
    };

    setDeals([newDealObj, ...deals]);
    setShowSubmitModal(false);

    // Reset Form
    setNewTitle('');
    setNewStore('');
    setNewDiscount('');
    setNewCode('');
    setNewDescription('');

    confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
  };

  return (
    <div className="space-y-8">
      {/* Header Banner & Trigger Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Tag className="w-6 h-6 text-amber-500" />
            Verified Deals & Discount Coupon Network
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Human-verified promos for software, laptops, investment platforms, and web hosting.
          </p>
        </div>

        <button
          onClick={() => setShowSubmitModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-sm cursor-pointer transition-colors whitespace-nowrap"
        >
          <PlusCircle className="w-4 h-4" />
          Submit a Verified Deal
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search stores, brands, codes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-1.5 w-full overflow-x-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Deal Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDeals.map((deal) => {
          const isCopied = copiedCodeId === deal.id;

          return (
            <div
              key={deal.id}
              className={`bg-white rounded-2xl border p-5 flex flex-col justify-between space-y-4 transition-all hover:shadow-md ${
                deal.featured
                  ? 'border-amber-300/80 ring-1 ring-amber-200 bg-gradient-to-b from-amber-50/20 to-white'
                  : 'border-slate-200'
              }`}
            >
              {/* Card Top Header */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
                      {deal.store}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      {deal.category}
                    </span>
                  </div>

                  {deal.badge && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                      {deal.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                  {deal.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {deal.description}
                </p>

                {/* Price & Savings callout */}
                {deal.originalPrice !== undefined && deal.discountedPrice !== undefined && (
                  <div className="flex items-center gap-2 pt-1 text-xs font-extrabold">
                    <span className="text-slate-400 line-through">
                      {formatCurrency(deal.originalPrice, currency)}
                    </span>
                    <span className="text-emerald-700 font-black text-sm">
                      {formatCurrency(deal.discountedPrice, currency)}
                    </span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-extrabold">
                      SAVE {deal.discount}
                    </span>
                  </div>
                )}
              </div>

              {/* Card Bottom: Verification, Code Action & Feedback */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                {/* Working Success Rate & Timestamp */}
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span className="flex items-center gap-1 text-emerald-700 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    {deal.verifiedTime}
                  </span>
                  <span>{deal.successRate}% Working</span>
                </div>

                {/* Promo Code Copy Button / Direct Link */}
                {deal.code ? (
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-slate-900 text-amber-400 font-mono text-xs font-bold px-3 py-2 rounded-xl text-center tracking-wider border border-slate-800 select-all truncate">
                      {deal.code}
                    </div>
                    <button
                      onClick={() => handleCopyCode(deal.code!, deal.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all ${
                        isCopied
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-4 h-4" /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <a
                    href={deal.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Claim Deal Direct</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {/* Upvote & Downvote feedback bar */}
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span>Is this deal working?</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleUpvote(deal.id)}
                      className="flex items-center gap-1 hover:text-emerald-600 transition-colors cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{deal.upvotes}</span>
                    </button>
                    <button
                      onClick={() => handleDownvote(deal.id)}
                      className="flex items-center gap-1 hover:text-rose-600 transition-colors cursor-pointer"
                    >
                      <ThumbsDown className="w-3.5 h-3.5" />
                      <span>{deal.downvotes}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredDeals.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
          <Tag className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No deals matched your search</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try searching for a different brand like "Apple", "Hostinger", or change the category filter.
          </p>
        </div>
      )}

      {/* Submit Deal Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-amber-500" />
                Submit a Verified Coupon
              </h3>
              <button 
                onClick={() => setShowSubmitModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmitDeal} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Store / Brand Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Notion, Hostinger, Nike"
                  value={newStore}
                  onChange={(e) => setNewStore(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Deal Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 50% OFF Annual Subscription"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as DealCategory)}
                    className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                  >
                    {categories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Promo Code (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. NOTION50"
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Discount Tag</label>
                <input
                  type="text"
                  placeholder="e.g. 50% OFF or $100 OFF"
                  value={newDiscount}
                  onChange={(e) => setNewDiscount(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Short Description</label>
                <textarea
                  rows={2}
                  placeholder="Briefly describe what this coupon unlocks..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-black"
                >
                  Publish Deal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
