/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProductItem, InvestmentItem, FixedCostItem, Financing, AmortizationRow } from "../types";

/**
 * Calculates SAC Amortization Schedule
 */
export function calculateSAC(financing: Financing): AmortizationRow[] {
  const { value, termMonths, annualInterestPercent } = financing;
  const r = (annualInterestPercent / 100) / 12; // monthly interest rate
  const amortization = value / termMonths;
  let balance = value;
  const schedule: AmortizationRow[] = [];

  for (let i = 1; i <= termMonths; i++) {
    const interest = balance * r;
    const payment = amortization + interest;
    balance -= amortization;
    schedule.push({
      month: i,
      payment: Math.max(0, payment),
      interest: Math.max(0, interest),
      amortization: Math.max(0, amortization),
      balance: Math.max(0, balance),
    });
  }
  return schedule;
}

/**
 * Calculates PRICE Amortization Schedule (French Amortization)
 */
export function calculatePRICE(financing: Financing): AmortizationRow[] {
  const { value, termMonths, annualInterestPercent } = financing;
  const r = (annualInterestPercent / 100) / 12; // monthly interest rate
  let balance = value;
  const schedule: AmortizationRow[] = [];

  // Formula for Price payment: PMT = PV * (r * (1 + r)^n) / ((1 + r)^n - 1)
  const payment = r > 0 
    ? value * (r * Math.pow(1 + r, termMonths)) / (Math.pow(1 + r, termMonths) - 1)
    : value / termMonths;

  for (let i = 1; i <= termMonths; i++) {
    const interest = balance * r;
    const amortization = payment - interest;
    balance -= amortization;
    schedule.push({
      month: i,
      payment: Math.max(0, payment),
      interest: Math.max(0, interest),
      amortization: Math.max(0, amortization),
      balance: Math.max(0, balance),
    });
  }
  return schedule;
}

/**
 * Project 60 months of Cash Flow
 */
export interface CashFlowProjected {
  month: number;
  revenue: number;
  variableCosts: number;
  fixedCosts: number;
  netProfit: number;
  cumulativeCash: number;
}

export function projectCashFlow(
  initialCapital: number,
  monthlyRevenue: number,
  products: ProductItem[],
  fixedCostsTotal: number,
  financing: Financing,
  scenario: "pessimista" | "moderado" | "otimista"
): CashFlowProjected[] {
  let multiplier = 1.0;
  if (scenario === "pessimista") multiplier = 0.75;
  if (scenario === "otimista") multiplier = 1.25;

  const currentRevenue = monthlyRevenue * multiplier;

  // Estimate a weighted Variable Cost (CPV + cards + loss)
  // Let's assume an average contribution margin. If products are defined, we check their purchase price / sell price ratios.
  let averageCPVPercent = 0.60; // default 60% variable cost (or 40% margin)
  if (products.length > 0) {
    const totalPurchase = products.reduce((sum, p) => sum + p.purchasePrice * p.weight * (1 + p.lossPercent / 100), 0);
    const totalSale = products.reduce((sum, p) => sum + p.salePrice * p.weight, 0);
    if (totalSale > 0) {
      averageCPVPercent = totalPurchase / totalSale;
    }
  }

  // Ensure CPV remains in a reasonable 55% - 72% pocket unless specified
  if (averageCPVPercent < 0.3) averageCPVPercent = 0.35;
  if (averageCPVPercent > 0.8) averageCPVPercent = 0.75;

  const variableCosts = currentRevenue * averageCPVPercent;

  // Let's compute financing payments dynamically per month
  const amortizationSchedule = financing.type === "SAC" ? calculateSAC(financing) : calculatePRICE(financing);

  const projection: CashFlowProjected[] = [];
  let cumulativeCash = -initialCapital; // Starts at negative of investment

  // Infuse inflation/growth over the 60 months (e.g., 0.3% growth per month or 3.6% yearly)
  for (let m = 1; m <= 60; m++) {
    const growthFactor = 1 + (m * 0.003); // conservative demand development
    const monthRevenue = currentRevenue * growthFactor;
    const monthVariable = variableCosts * growthFactor;

    // Get financing payment for this month if any
    const financingPayment = m <= financing.termMonths ? (amortizationSchedule[m - 1]?.payment || 0) : 0;
    
    // Total outlays
    const monthFixed = fixedCostsTotal + financingPayment;
    const netProfit = monthRevenue - monthVariable - monthFixed;
    
    cumulativeCash += netProfit;

    projection.push({
      month: m,
      revenue: monthRevenue,
      variableCosts: monthVariable,
      fixedCosts: monthFixed,
      netProfit: netProfit,
      cumulativeCash: cumulativeCash
    });
  }

  return projection;
}

/**
 * Calculates VPL (Net Present Value - Valor Presente Líquido)
 * Rate is annual discount rate (e.g., 12.0)
 */
export function calculateVPL(initialInvestment: number, cashFlows: number[], annualRate: number): number {
  const monthlyRate = Math.pow(1 + annualRate / 100, 1 / 12) - 1;
  let vpl = -initialInvestment;

  for (let t = 0; t < cashFlows.length; t++) {
    vpl += cashFlows[t] / Math.pow(1 + monthlyRate, t + 1);
  }

  return vpl;
}

/**
 * Calculates TIR (Internal Rate of Return - Taxa Interna de Retorno)
 * Returns value as annual rate percentage (e.g. 18.4%)
 */
export function calculateTIR(initialInvestment: number, cashFlows: number[]): number {
  // Use a numerical bisection solver for IRR
  let lowRate = -0.99;
  let highRate = 2.0; // max 200% per month
  let precision = 1e-6;
  let maxIteration = 100;

  const calcNetValue = (rate: number) => {
    let npv = -initialInvestment;
    for (let t = 0; t < cashFlows.length; t++) {
      npv += cashFlows[t] / Math.pow(1 + rate, t + 1);
    }
    return npv;
  };

  let rate = 0.1; // initial guess (10% monthly)
  let npv = calcNetValue(rate);

  for (let i = 0; i < maxIteration; i++) {
    const mid = (lowRate + highRate) / 2;
    const npvMid = calcNetValue(mid);

    if (Math.abs(npvMid) < precision) {
      rate = mid;
      break;
    }

    if (npvMid > 0) {
      lowRate = mid;
    } else {
      highRate = mid;
    }
    rate = mid;
  }

  // Convert monthly IRR to annual rate
  const annualIRR = Math.pow(1 + rate, 12) - 1;
  // Fallback to average profit ratios if calculations are mathematically unbounded or negative
  if (isNaN(annualIRR) || !isFinite(annualIRR)) return 0;
  return annualIRR * 100;
}

/**
 * Calculates Payback in Months based on cumulative entries
 */
export function calculatePayback(initialInvestment: number, monthlyProfits: number[]): number {
  let accumulated = 0;
  for (let i = 0; i < monthlyProfits.length; i++) {
    accumulated += monthlyProfits[i];
    if (accumulated >= initialInvestment) {
      // Linear interpolation inside the month
      const overDebt = accumulated - initialInvestment;
      const profitThisMonth = monthlyProfits[i];
      const fraction = 1 - (overDebt / (profitThisMonth || 1));
      return i + fraction;
    }
  }
  // If not paid back in 60 months, return a theoretical payback ratio or 60+
  return 60;
}
