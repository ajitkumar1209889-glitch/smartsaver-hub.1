import { Currency, CurrencyConfig, EmiResult, FreelanceRateResult, SipResult, TaxRegimeComparison } from '../types';
import { CURRENCY_MAP } from '../data/dealsData';

export function formatCurrency(amount: number, currency: Currency = 'USD', compact: boolean = false): string {
  const config = CURRENCY_MAP[currency] || CURRENCY_MAP.USD;
  const converted = amount * (currency === 'USD' ? 1 : config.rateToUSD / CURRENCY_MAP.USD.rateToUSD);

  if (compact && Math.abs(converted) >= 1000000) {
    return `${config.symbol}${(converted / 1000000).toFixed(2)}M`;
  }
  if (compact && Math.abs(converted) >= 10000) {
    return `${config.symbol}${(converted / 1000).toFixed(1)}K`;
  }

  return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency: config.code,
    maximumFractionDigits: 0,
  }).format(converted);
}

export function calculateSip(
  monthlyInvestment: number,
  annualReturnRate: number,
  timePeriodYears: number,
  annualStepUpPercent: number = 0,
  inflationRate: number = 6
): SipResult {
  const i = annualReturnRate / 12 / 100;
  const totalMonths = timePeriodYears * 12;

  let currentMonthlyInvest = monthlyInvestment;
  let totalInvested = 0;
  let currentPortfolioValue = 0;

  const yearlyBreakdown: { year: number; invested: number; returns: number; total: number }[] = [];

  for (let m = 1; m <= totalMonths; m++) {
    // End of year step up
    if (m > 1 && (m - 1) % 12 === 0 && annualStepUpPercent > 0) {
      currentMonthlyInvest += currentMonthlyInvest * (annualStepUpPercent / 100);
    }

    totalInvested += currentMonthlyInvest;
    currentPortfolioValue = (currentPortfolioValue + currentMonthlyInvest) * (1 + i);

    if (m % 12 === 0) {
      const year = m / 12;
      yearlyBreakdown.push({
        year,
        invested: Math.round(totalInvested),
        returns: Math.round(Math.max(0, currentPortfolioValue - totalInvested)),
        total: Math.round(currentPortfolioValue),
      });
    }
  }

  const estReturns = Math.round(Math.max(0, currentPortfolioValue - totalInvested));
  const totalValue = Math.round(currentPortfolioValue);

  // Inflation adjusted formula: Future Value / (1 + r)^n
  const inflationFactor = Math.pow(1 + inflationRate / 100, timePeriodYears);
  const inflationAdjustedValue = Math.round(totalValue / inflationFactor);

  return {
    investedAmount: Math.round(totalInvested),
    estReturns,
    totalValue,
    inflationAdjustedValue,
    yearlyBreakdown,
  };
}

export function calculateEmi(
  principalAmount: number,
  annualInterestRate: number,
  tenureYears: number
): EmiResult {
  const r = annualInterestRate / 12 / 100;
  const n = tenureYears * 12;

  let monthlyEmi = 0;
  if (r === 0) {
    monthlyEmi = principalAmount / n;
  } else {
    monthlyEmi = (principalAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }

  const totalAmount = monthlyEmi * n;
  const totalInterest = Math.max(0, totalAmount - principalAmount);

  let balance = principalAmount;
  const yearlyBreakdown: { year: number; principalPaid: number; interestPaid: number; balance: number }[] = [];

  let cumPrincipal = 0;
  let cumInterest = 0;

  for (let m = 1; m <= n; m++) {
    const interestForMonth = balance * r;
    const principalForMonth = monthlyEmi - interestForMonth;

    balance = Math.max(0, balance - principalForMonth);
    cumPrincipal += principalForMonth;
    cumInterest += interestForMonth;

    if (m % 12 === 0 || m === n) {
      const year = Math.ceil(m / 12);
      yearlyBreakdown.push({
        year,
        principalPaid: Math.round(cumPrincipal),
        interestPaid: Math.round(cumInterest),
        balance: Math.round(balance),
      });
    }
  }

  return {
    monthlyEmi: Math.round(monthlyEmi),
    totalInterest: Math.round(totalInterest),
    totalAmount: Math.round(totalAmount),
    principalAmount: Math.round(principalAmount),
    yearlyBreakdown,
  };
}

export function calculateTaxComparison(
  grossIncome: number,
  deductions80C: number = 150000,
  deductions80D: number = 25000,
  hraHomeLoan: number = 100000,
  standardDeduction: number = 50000
): TaxRegimeComparison {
  const totalOldDeductions = deductions80C + deductions80D + hraHomeLoan + standardDeduction;
  const taxableIncomeOld = Math.max(0, grossIncome - totalOldDeductions);
  const taxableIncomeNew = Math.max(0, grossIncome - standardDeduction);

  // Progressive Tax Calculation (Standard model)
  const calcOldTax = (taxable: number): number => {
    if (taxable <= 250000) return 0;
    let tax = 0;
    if (taxable > 250000) tax += Math.min(taxable - 250000, 250000) * 0.05;
    if (taxable > 500000) tax += Math.min(taxable - 500000, 500000) * 0.20;
    if (taxable > 1000000) tax += (taxable - 1000000) * 0.30;
    if (taxable <= 500000) tax = 0; // Rebate under old
    return Math.round(tax * 1.04); // 4% cess
  };

  const calcNewTax = (taxable: number): number => {
    if (taxable <= 300000) return 0;
    let tax = 0;
    if (taxable > 300000) tax += Math.min(taxable - 300000, 300000) * 0.05;
    if (taxable > 600000) tax += Math.min(taxable - 600000, 300000) * 0.10;
    if (taxable > 900000) tax += Math.min(taxable - 900000, 300000) * 0.15;
    if (taxable > 1200000) tax += Math.min(taxable - 1200000, 300000) * 0.20;
    if (taxable > 1500000) tax += (taxable - 1500000) * 0.30;
    if (taxable <= 700000) tax = 0; // Rebate u/s 87A under new
    return Math.round(tax * 1.04);
  };

  const taxOld = calcOldTax(taxableIncomeOld);
  const taxNew = calcNewTax(taxableIncomeNew);

  let recommended: 'OLD' | 'NEW' | 'EQUAL' = 'EQUAL';
  if (taxOld < taxNew) recommended = 'OLD';
  else if (taxNew < taxOld) recommended = 'NEW';

  const savingsAmount = Math.abs(taxOld - taxNew);

  return {
    grossIncome,
    totalDeductions: totalOldDeductions,
    taxableIncomeOld,
    taxableIncomeNew,
    taxOld,
    taxNew,
    recommended,
    savingsAmount,
  };
}

export function calculateFreelanceRate(
  desiredIncome: number,
  overheadExpenses: number,
  vacationDays: number = 20,
  holidays: number = 10,
  sickDays: number = 10,
  unbillablePercent: number = 25, // 25% admin/sales/proposals
  taxRatePercent: number = 25
): FreelanceRateResult {
  // Total money needed before taxes
  const totalTargetNet = desiredIncome + overheadExpenses;
  const totalRequiredRevenue = totalTargetNet / (1 - taxRatePercent / 100);

  // Time calculations
  const totalDaysInYear = 365;
  const weekendsInYear = 104;
  const totalOffDays = weekendsInYear + vacationDays + holidays + sickDays;
  const workingDaysPerYear = Math.max(1, totalDaysInYear - totalOffDays);

  const totalPossibleHours = workingDaysPerYear * 8; // 8 hr workday
  const billableRatio = (100 - unbillablePercent) / 100;
  const billableHoursPerYear = Math.round(totalPossibleHours * billableRatio);

  const hourlyRate = Math.ceil(totalRequiredRevenue / Math.max(1, billableHoursPerYear));
  const dailyRate = hourlyRate * 8;
  const monthlyRetainer = Math.ceil(totalRequiredRevenue / 12);

  return {
    desiredIncome,
    businessExpenses: overheadExpenses,
    totalRequiredRevenue: Math.round(totalRequiredRevenue),
    workingDaysPerYear,
    billableHoursPerYear,
    hourlyRate,
    dailyRate,
    monthlyRetainer,
    effectiveTaxRate: taxRatePercent,
  };
}
