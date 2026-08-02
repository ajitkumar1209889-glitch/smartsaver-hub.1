export type Currency = 'USD' | 'INR' | 'EUR' | 'GBP';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  rateToUSD: number; // For basic conversion preview
  label: string;
}

export interface SipResult {
  investedAmount: number;
  estReturns: number;
  totalValue: number;
  inflationAdjustedValue?: number;
  yearlyBreakdown: {
    year: number;
    invested: number;
    returns: number;
    total: number;
  }[];
}

export interface EmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalAmount: number;
  principalAmount: number;
  yearlyBreakdown: {
    year: number;
    principalPaid: number;
    interestPaid: number;
    balance: number;
  }[];
}

export interface TaxRegimeComparison {
  grossIncome: number;
  totalDeductions: number;
  taxableIncomeOld: number;
  taxableIncomeNew: number;
  taxOld: number;
  taxNew: number;
  recommended: 'OLD' | 'NEW' | 'EQUAL';
  savingsAmount: number;
}

export interface FreelanceRateResult {
  desiredIncome: number;
  businessExpenses: number;
  totalRequiredRevenue: number;
  workingDaysPerYear: number;
  billableHoursPerYear: number;
  hourlyRate: number;
  dailyRate: number;
  monthlyRetainer: number;
  effectiveTaxRate: number;
}

export type DealCategory = 
  | 'All' 
  | 'Electronics' 
  | 'Software' 
  | 'Finance' 
  | 'Fashion' 
  | 'Hosting & Cloud';

export interface Deal {
  id: string;
  title: string;
  store: string;
  category: DealCategory;
  discount: string;
  description: string;
  code?: string;
  link: string;
  isVerified: boolean;
  verifiedTime: string;
  successRate: number; // e.g., 98 for 98%
  upvotes: number;
  downvotes: number;
  expiryDate: string;
  badge?: string; // 'HOT', 'EXCLUSIVE', 'EXPIRING SOON'
  originalPrice?: number;
  discountedPrice?: number;
  featured?: boolean;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedActions?: string[];
}
