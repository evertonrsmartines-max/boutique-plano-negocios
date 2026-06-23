/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SalesSimulator, ProductItem, FixedCostItem } from '../../types';
import { TrendingDown, TrendingUp, Shuffle, DollarSign, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';

interface SalesTabProps {
  simulator: SalesSimulator;
  products: ProductItem[];
  fixedCosts: FixedCostItem[];
  onChange: (updated: Partial<SalesSimulator>) => void;
}

export default function SalesTab({ simulator, products, fixedCosts, onChange }: SalesTabProps) {
  
  // Calculate average CPV from products list (or fallback)
  let averageCPVPercent = 0.60;
  if (products.length > 0) {
    const totalPurchase = products.reduce((sum, p) => sum + p.purchasePrice * p.weight * (1 + p.lossPercent / 100), 0);
    const totalSale = products.reduce((sum, p) => sum + p.salePrice * p.weight, 0);
    if (totalSale > 0) {
      averageCPVPercent = totalPurchase / totalSale;
    }
  }
  // Clamp boundaries
  if (averageCPVPercent < 0.35) averageCPVPercent = 0.35;
  if (averageCPVPercent > 0.75) averageCPVPercent = 0.73;

  const baseFixedCosts = fixedCosts.reduce((acc, fc) => acc + fc.value, 0);

  // Compute metrics per scenario
  const getScenarioData = (scen: 'pessimista' | 'moderado' | 'otimista') => {
    let multiplier = 1.0;
    let label = "Moderado";
    let color = "text-amber-500 bg-amber-500/10 border-amber-200";

    if (scen === "pessimista") {
      multiplier = 0.75;
      label = "Pessimista (-25%)";
      color = "text-red-500 bg-red-500/10 border-red-200";
    }
    if (scen === "otimista") {
      multiplier = 1.25;
      label = "Otimista (+25%)";
      color = "text-emerald-500 bg-emerald-500/10 border-emerald-200";
    }

    const revenue = simulator.transactionsPerMonth * simulator.ticketMean * multiplier;
    const variableCosts = revenue * averageCPVPercent;
    const netProfit = revenue - variableCosts - baseFixedCosts;
    const margin = revenue > 0 ? (netProfit / revenue) * 100 : 0;

    return { label, color, multiplier, revenue, variableCosts, fixedCosts: baseFixedCosts, netProfit, margin };
  };

  const currentScen = getScenarioData(simulator.scenario);
  const pessimistScen = getScenarioData('pessimista');
  const moderateScen = getScenarioData('moderado');
  const optimistScen = getScenarioData('otimista');

  return (
    <div className="space-y-6" id="sales-tab-container">
      {/* Selector and configuration card */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-4">Simulador Dinâmico de Cenários de Venda</h3>
        <p className="text-xs text-stone-400 mb-6 font-serif">
          Ajuste as estimativas de ticket médio e o número de clientes mensais pretendidos para simular instantaneamente os reflexos no lucro final das 3 atmosferas.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          
          {/* Input Ticket */}
          <div>
            <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase mb-2">Ticket Médio Estimado por Cliente</label>
            <div className="relative">
              <input
                type="number"
                value={simulator.ticketMean}
                onChange={e => onChange({ ticketMean: parseFloat(e.target.value) || 0 })}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg py-2 pl-8 pr-3 text-stone-900 dark:text-white text-sm font-mono focus:ring-1 focus:ring-amber-500"
                id="input-sales-ticket"
              />
              <span className="absolute left-3 top-2.5 text-stone-400 text-xs">R$</span>
            </div>
            <p className="text-[10px] text-stone-400 mt-1">Ref. São Paulo/Jundiaí: R$ 120.00 de ticket médio.</p>
          </div>

          {/* Input Transactions Count */}
          <div>
            <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase mb-2">Transações de Venda / Mês</label>
            <div className="relative">
              <input
                type="number"
                value={simulator.transactionsPerMonth}
                onChange={e => onChange({ transactionsPerMonth: parseInt(e.target.value) || 0 })}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg py-2 pl-3 pr-8 text-stone-900 dark:text-white text-sm font-mono focus:ring-1 focus:ring-amber-500"
                id="input-sales-transactions"
              />
              <Shuffle className="absolute right-3 top-2.5 w-4 h-4 text-stone-400" />
            </div>
            <p className="text-[10px] text-stone-400 mt-1">Média de caixas atendidos: {Math.round(simulator.transactionsPerMonth / 30)} por dia.</p>
          </div>

          {/* Scenario active selector */}
          <div>
            <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase mb-2">Cenário Ativo de Avaliação</label>
            <div className="grid grid-cols-3 gap-2">
              {(['pessimista', 'moderado', 'otimista'] as const).map((scen) => (
                <button
                  key={scen}
                  onClick={() => onChange({ scenario: scen })}
                  className={`py-2 text-xs font-bold rounded-lg border transition-all capitalize cursor-pointer ${
                    simulator.scenario === scen
                      ? 'bg-amber-500 text-stone-950 border-amber-500 shadow-sm shadow-amber-550/20'
                      : 'bg-stone-50 dark:bg-stone-950 text-stone-600 dark:text-stone-400 border-stone-200 dark:border-stone-805 hover:bg-stone-100'
                  }`}
                >
                  {scen}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Comparisons and Stacked Simulation visual chart view */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Scenario 1: Pessimist Column */}
        <div className={`p-6 rounded-2xl border bg-white dark:bg-stone-900 shadow-sm ${simulator.scenario === 'pessimista' ? 'ring-2 ring-red-500 border-transparent' : 'border-stone-100 dark:border-stone-800'}`}>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-red-500 bg-red-500/10 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" /> Pessimista
            </span>
            <span className="text-[11px] text-stone-400 font-mono">Fat: -25%</span>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] text-stone-400 uppercase tracking-wider block font-bold">Faturamento Estimado</span>
              <span className="text-xl font-bold font-mono text-stone-900 dark:text-white">R$ {pessimistScen.revenue.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
            </div>
            
            <div className="space-y-2 text-xs pt-3 border-t border-stone-100 dark:border-stone-850">
              <div className="flex justify-between">
                <span className="text-stone-400">Custos Variáveis:</span>
                <span className="font-mono text-stone-700 dark:text-stone-300">R$ {pessimistScen.variableCosts.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Custos Fixos:</span>
                <span className="font-mono text-stone-700 dark:text-stone-300">R$ {pessimistScen.fixedCosts.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className={`p-3 rounded-lg text-center font-bold ${pessimistScen.netProfit >= 0 ? 'bg-emerald-500/5 text-emerald-600' : 'bg-red-500/5 text-red-650'}`}>
              <span className="text-[9px] text-stone-450 block uppercase tracking-wide">Previsão Lucro Líquido:</span>
              <span className="font-mono text-base font-bold">R$ {pessimistScen.netProfit.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
              <span className="block text-[10px] font-medium opacity-80 mt-0.5">Margem: {pessimistScen.margin.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* Scenario 2: Moderate Column */}
        <div className={`p-6 rounded-2xl border bg-white dark:bg-stone-900 shadow-sm ${simulator.scenario === 'moderado' ? 'ring-2 ring-amber-500 border-transparent' : 'border-stone-100 dark:border-stone-800'}`}>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Shuffle className="w-3.5 h-3.5" /> Moderado
            </span>
            <span className="text-[11px] text-stone-400 font-mono">Referência</span>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] text-stone-400 uppercase tracking-wider block font-bold">Faturamento Estimado</span>
              <span className="text-xl font-bold font-mono text-stone-900 dark:text-white">R$ {moderateScen.revenue.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
            </div>
            
            <div className="space-y-2 text-xs pt-3 border-t border-stone-100 dark:border-stone-850">
              <div className="flex justify-between">
                <span className="text-stone-400">Custos Variáveis:</span>
                <span className="font-mono text-stone-700 dark:text-stone-300">R$ {moderateScen.variableCosts.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Custos Fixos:</span>
                <span className="font-mono text-stone-700 dark:text-stone-300">R$ {moderateScen.fixedCosts.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className={`p-3 rounded-lg text-center font-bold ${moderateScen.netProfit >= 0 ? 'bg-emerald-500/5 text-emerald-600' : 'bg-red-500/5 text-red-650'}`}>
              <span className="text-[9px] text-stone-450 block uppercase tracking-wide">Previsão Lucro Líquido:</span>
              <span className="font-mono text-base font-bold">R$ {moderateScen.netProfit.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
              <span className="block text-[10px] font-medium opacity-80 mt-0.5">Margem: {moderateScen.margin.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* Scenario 3: Optimist Column */}
        <div className={`p-6 rounded-2xl border bg-white dark:bg-stone-900 shadow-sm ${simulator.scenario === 'otimista' ? 'ring-2 ring-emerald-500 border-transparent' : 'border-stone-100 dark:border-stone-800'}`}>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> Otimista
            </span>
            <span className="text-[11px] text-stone-400 font-mono">Fat: +25%</span>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] text-stone-400 uppercase tracking-wider block font-bold">Faturamento Estimado</span>
              <span className="text-xl font-bold font-mono text-stone-900 dark:text-white">R$ {optimistScen.revenue.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
            </div>
            
            <div className="space-y-2 text-xs pt-3 border-t border-stone-100 dark:border-stone-850">
              <div className="flex justify-between">
                <span className="text-stone-400">Custos Variáveis:</span>
                <span className="font-mono text-stone-700 dark:text-stone-300">R$ {optimistScen.variableCosts.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Custos Fixos:</span>
                <span className="font-mono text-stone-700 dark:text-stone-300">R$ {optimistScen.fixedCosts.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className={`p-3 rounded-lg text-center font-bold ${optimistScen.netProfit >= 0 ? 'bg-emerald-500/5 text-emerald-600' : 'bg-red-500/5 text-red-650'}`}>
              <span className="text-[9px] text-stone-450 block uppercase tracking-wide">Previsão Lucro Líquido:</span>
              <span className="font-mono text-base font-bold">R$ {optimistScen.netProfit.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
              <span className="block text-[10px] font-medium opacity-80 mt-0.5">Margem: {optimistScen.margin.toFixed(1)}%</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
