/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BusinessIdentity {
  name: string;
  logo: string; // Base64 data url
  mission: string;
  vision: string;
  values: string;
  objectives: string;
  targetPublic: string;
  differentiators: string;
  location: string;
  area: number;
  employeeCount: number;
}

export interface Competitor {
  id: string;
  name: string;
  type: string; // 'Swift' | 'Oba' | 'Boutique' | 'Supermercado'
  strengths: string;
  weaknesses: string;
  priceLevel: 'Baixo' | 'Médio' | 'Alto';
}

export interface SWOT {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface BCGItem {
  id: string;
  productName: string;
  classification: 'Estrela' | 'Vaca Leiteira' | 'Ponto de Interrogação' | 'Abacaxi';
  revenueShare: number;
  marketGrowth: number;
}

export interface BusinessCanvas {
  partners: string;
  activities: string;
  resources: string;
  valueProp: string;
  relationships: string;
  channels: string;
  segments: string;
  costStructure: string;
  revenueStreams: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  provider: string;
  purchasePrice: number;
  lossPercent: number; // perda %
  weight: number;      // peso em kg
  salePrice: number;
  margin: number;      // margem calculada %
  markup: number;      // markup calculado
  unitProfit: number;  // lucro unitário em R$
}

export interface PricingCalculator {
  purchasePrice: number;
  desossaPercent: number;
  cleaningLossPercent: number;
  packaging: number;
  label: number;
  taxesPercent: number;
  shipping: number;
  cardFeePercent: number;
  commissionPercent: number;
  fixedExpensesPercent: number;
  desiredMarginPercent: number;
}

export interface SalesSimulator {
  ticketMean: number;
  transactionsPerMonth: number;
  scenario: 'pessimista' | 'moderado' | 'otimista';
}

export interface InvestmentItem {
  id: string;
  name: string;
  category: 'Obras' | 'Equipamentos' | 'Móveis e Utensílios' | 'Capital de Giro' | 'Abertura e Licenças';
  quantity: number;
  value: number;
}

export interface FixedCostItem {
  id: string;
  name: string;
  value: number;
}

export interface Financing {
  value: number;
  annualInterestPercent: number;
  termMonths: number;
  type: 'SAC' | 'PRICE';
}

export interface AmortizationRow {
  month: number;
  payment: number;
  interest: number;
  amortization: number;
  balance: number;
}

export interface GanttTask {
  id: string;
  name: string;
  startDay: number;
  durationDays: number;
  progress: number; // 0-100
  responsible: string;
}

export interface LegalItem {
  id: string;
  step: string;
  description: string;
  legalBase: string;
  responsible: string;
  frequency: string;
  docsRequired: string;
  status: 'Pendente' | 'Em Andamento' | 'Concluído';
}

export interface POPItem {
  id: string;
  title: string;
  content: string;
  lastUpdated: string;
}

export interface RHEmployee {
  id: string;
  role: string;
  salary: number;
  count: number;
  chargesPercent: number; // e.g. 70% para INSS + FGTS + encargos
  total: number;
}

export interface MarketingGoal {
  id: string;
  channel: string;
  budget: number;
  campaignType: string;
  monthlyExpectedLeads: number;
  funnelLeads: number;
  funnelQualified: number;
  funnelPurchased: number;
}

export interface PlanAction5W2H {
  id: string;
  what: string;   // O que
  why: string;    // Por que
  who: string;    // Quem
  where: string;  // Onde
  when: string;   // Quando
  how: string;     // Como
  howMuch: string; // Quanto custa
  status: 'A Fazer' | 'Em Progresso' | 'Concluido';
  priority: 'Baixa' | 'Média' | 'Alta';
}

export interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
  data: string; // base64 or link
}

export interface DashboardMetrics {
  totalInvestment: number;
  workingCapital: number;
  monthlyRevenue: number;
  netProfit: number;
  marginPercent: number;
  paybackMonths: number;
  roiPercent: number;
  breakEvenPoint: number;
  averageMarkup: number;
  averageTicket: number;
}

export interface AIAnalysisResult {
  evaluation: 'Excelente' | 'Boa' | 'Atenção' | 'Inviável';
  score: number; // 0 - 100
  strengths: string[];
  risks: string[];
  recommendations: string[];
  insightsJundiai: string[];
  text: string;
}
