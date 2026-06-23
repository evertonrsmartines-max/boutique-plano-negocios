/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProductItem, FixedCostItem, Financing } from '../../types';
import { projectCashFlow, calculateVPL, calculateTIR, calculatePayback } from '../FinancialMath';
import { Activity, DollarSign, RefreshCw, BarChart, Percent } from 'lucide-react';

interface FinancialTabProps {
  products: ProductItem[];
  fixedCosts: FixedCostItem[];
  financing: Financing;
  totalInvestment: number;
  monthlyRevenue: number;
  scenario: "pessimista" | "moderado" | "otimista";
}

export default function FinancialTab({
  products,
  fixedCosts,
  financing,
  totalInvestment,
  monthlyRevenue,
  scenario
}: FinancialTabProps) {
  const [discountRate, setDiscountRate] = useState<number>(12); // Annual Discount Rate (TMA %)

  const totalFixedCosts = fixedCosts.reduce((acc, fc) => acc + fc.value, 0);

  // Recalculate 60 months of cash flows
  const projection = projectCashFlow(
    totalInvestment,
    monthlyRevenue,
    products,
    totalFixedCosts,
    financing,
    scenario
  );

  const profits = projection.map(r => r.netProfit);
  const revenues = projection.map(r => r.revenue);
  const variables = projection.map(r => r.variableCosts);

  // EBITDA Calculation: Revenue - VarCosts - Operating FixedCosts
  const averageMonthlyRevenue = revenues.reduce((acc, v) => acc + v, 0) / 60;
  const averageMonthlyVar = variables.reduce((acc, v) => acc + v, 0) / 60;
  const monthlyEBITDA = averageMonthlyRevenue - averageMonthlyVar - totalFixedCosts;
  const annualEBITDA = monthlyEBITDA * 12;

  // Contribution Margin ratio
  const contributionRatio = averageMonthlyRevenue > 0 
    ? (averageMonthlyRevenue - averageMonthlyVar) / averageMonthlyRevenue 
    : 0.35;

  // Break-even point (R$) = FixedCosts / CM_Ratio
  const breakEven = contributionRatio > 0 ? totalFixedCosts / contributionRatio : 0;

  // NPV (VPL) and IRR (TIR)
  const vpl = calculateVPL(totalInvestment, profits, discountRate);
  const tir = calculateTIR(totalInvestment, profits);
  const payback = calculatePayback(totalInvestment, profits);
  
  // ROI: Average yearly profit / Total Investment
  const totalProfits = profits.reduce((acc, p) => acc + p, 0);
  const averageYearlyProfit = totalProfits / 5;
  const roi = totalInvestment > 0 ? (averageYearlyProfit / totalInvestment) * 100 : 0;

  return (
    <div className="space-y-6" id="financial-simulator-tab">
      
      {/* Simulation variables controller & KPIs */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* EBITDA */}
        <div className="bg-white dark:bg-stone-900 p-5 rounded-xl border border-stone-150 dark:border-stone-800 flex justify-between items-center shadow-sm">
          <div>
            <span className="text-[9px] text-stone-400 uppercase tracking-widest block font-bold mb-1">EBITDA Anual Médio</span>
            <span className="text-xl font-bold font-mono text-stone-900 dark:text-amber-500">
              R$ {annualEBITDA.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
            </span>
            <span className="block text-[10px] text-stone-400 mt-1">Margem: {((monthlyEBITDA / (averageMonthlyRevenue || 1)) * 100).toFixed(1)}%</span>
          </div>
          <Activity className="w-8 h-8 text-amber-500/15" />
        </div>

        {/* Break Even Point */}
        <div className="bg-white dark:bg-stone-900 p-5 rounded-xl border border-stone-150 dark:border-stone-800 flex justify-between items-center shadow-sm">
          <div>
            <span className="text-[9px] text-stone-400 uppercase tracking-widest block font-bold mb-1">Ponto de Equilíbrio Mensal</span>
            <span className="text-xl font-bold font-mono text-stone-900 dark:text-amber-500">
              R$ {breakEven.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
            </span>
            <span className="block text-[10px] text-stone-400 mt-1">Vendas necessárias por mês para empatar</span>
          </div>
          <DollarSign className="w-8 h-8 text-amber-500/15" />
        </div>

        {/* VPL */}
        <div className="bg-white dark:bg-stone-900 p-5 rounded-xl border border-stone-150 dark:border-stone-800 flex justify-between items-center shadow-sm">
          <div>
            <span className="text-[9px] text-stone-400 uppercase tracking-widest block font-bold mb-1">Valor Presente Líquido (VPL)</span>
            <span className={`text-xl font-bold font-mono ${vpl >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
              R$ {vpl.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
            </span>
            <span className="block text-[10px] text-stone-400 mt-1">Descontado a {discountRate}% a.a.</span>
          </div>
          <Percent className="w-8 h-8 text-emerald-500/15" />
        </div>

        {/* TIR / IRR */}
        <div className="bg-white dark:bg-stone-900 p-5 rounded-xl border border-stone-150 dark:border-stone-800 flex justify-between items-center shadow-sm">
          <div>
            <span className="text-[9px] text-stone-400 uppercase tracking-widest block font-bold mb-1">Taxa Interna de Retorno (TIR)</span>
            <span className="text-xl font-bold font-mono text-stone-900 dark:text-amber-500">
              {tir.toFixed(1)}% a.a.
            </span>
            <span className="block text-[10px] text-stone-400 mt-1">Custo máximo sustentável da dívida</span>
          </div>
          <BarChart className="w-8 h-8 text-indigo-500/15" />
        </div>

      </div>

      {/* Calculator sandbox controls and explanations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dynamic adjust slider */}
        <div className="lg:col-span-1 bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 space-y-4">
          <h4 className="text-xs font-bold text-stone-600 dark:text-stone-300 uppercase tracking-widest pb-1 border-b border-stone-100 dark:border-stone-800">Taxa Mínima de Atratividade (TMA)</h4>
          
          <div className="space-y-4 text-xs">
            <p className="text-stone-400 leading-relaxed font-serif">
              Ajuste a taxa de desconto anual que pretende usar de referência comparada à renda fixa (ex: taxa Selic ou fundos de investimento).
            </p>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-stone-500">Taxa Desconto Anual:</span>
                <span className="font-mono font-bold text-amber-500">{discountRate}% a.a.</span>
              </div>
              <input
                type="range"
                min="4"
                max="30"
                value={discountRate}
                onChange={e => setDiscountRate(parseInt(e.target.value) || 12)}
                className="w-full h-1 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Professional summary results ledger */}
        <div className="lg:col-span-2 bg-gradient-to-r from-stone-900 to-stone-800 text-white p-6 rounded-2xl shadow-md border border-stone-800 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Metodologia Sebrae e Parâmetros de Retorno</span>
            <h4 className="text-lg font-black mt-2">Relatório Sintético de Viabilidade</h4>
            
            <div className="grid grid-cols-2 gap-4 mt-6 text-xs text-stone-350">
              <div className="p-3 bg-white/5 rounded border border-white/5">
                <span className="text-[9px] uppercase tracking-wider block text-stone-400 mb-0.5">Retorno do Investimento (ROI)</span>
                <span className="text-base font-bold text-white font-mono">{roi.toFixed(1)}% / ano</span>
                <p className="text-[9px] text-stone-400 mt-1">Lucro proporcional anual comparado ao investimento de entrada.</p>
              </div>
              <div className="p-3 bg-white/5 rounded border border-white/5">
                <span className="text-[9px] uppercase tracking-wider block text-stone-400 mb-0.5">Prazo de Retorno (Payback)</span>
                <span className="text-base font-bold text-white font-mono">{payback === 60 ? 'Superior a 5 anos' : `${payback.toFixed(1)} meses`}</span>
                <p className="text-[9px] text-stone-400 mt-1">Período exato até recuperar o capital aplicado na boutique.</p>
              </div>
            </div>
          </div>
          
          <p className="text-[10px] text-stone-400 mt-4 leading-normal italic">
            * Notas Importantes: O VPL superior a R$ 0,00 e a TIR maior do que a taxa mínima de atração (TMA) demonstram de forma mecânica e matemática que a boutique premium é viável, sob as condições vigentes.
          </p>
        </div>

      </div>

    </div>
  );
}
