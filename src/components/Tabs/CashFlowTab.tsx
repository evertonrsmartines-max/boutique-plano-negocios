/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProductItem, FixedCostItem, Financing } from '../../types';
import { projectCashFlow } from '../FinancialMath';
import { TrendingUp, Coins, Calendar, ChevronLeft, ChevronRight, Activity } from 'lucide-react';

interface CashFlowTabProps {
  products: ProductItem[];
  fixedCosts: FixedCostItem[];
  financing: Financing;
  totalInvestment: number;
  monthlyRevenue: number;
  scenario: "pessimista" | "moderado" | "otimista";
}

export default function CashFlowTab({
  products,
  fixedCosts,
  financing,
  totalInvestment,
  monthlyRevenue,
  scenario
}: CashFlowTabProps) {
  const [selectedYear, setSelectedYear] = useState<number>(1);
  const totalFixedCosts = fixedCosts.reduce((acc, fc) => acc + fc.value, 0);

  // Run the 60-month simulation
  const projection = projectCashFlow(
    totalInvestment,
    monthlyRevenue,
    products,
    totalFixedCosts,
    financing,
    scenario
  );

  // Group by year (12 months per year)
  const getYearlyData = (yearNum: number) => {
    const startIdx = (yearNum - 1) * 12;
    return projection.slice(startIdx, startIdx + 12);
  };

  const currentYearData = getYearlyData(selectedYear);

  // Totalized indicators for year
  const yearlyRevenue = currentYearData.reduce((sum, r) => sum + r.revenue, 0);
  const yearlyProfit = currentYearData.reduce((sum, r) => sum + r.netProfit, 0);

  return (
    <div className="space-y-6" id="cashflow-tab-container">
      
      {/* Year Selection and Quick KPIs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        
        {/* Toggle buttons */}
        <div className="bg-white dark:bg-stone-900 p-4 rounded-xl border border-stone-150 dark:border-stone-800 flex justify-between items-center">
          <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Período de Análise</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`w-9 h-8 text-xs font-bold rounded cursor-pointer transition-colors ${
                  selectedYear === year
                    ? 'bg-amber-500 text-stone-950 font-black'
                    : 'bg-stone-100 dark:bg-stone-950 text-stone-600 dark:text-stone-400 hover:bg-stone-200'
                }`}
              >
                Ano {year}
              </button>
            ))}
          </div>
        </div>

        {/* Aggregate Year Revenue */}
        <div className="bg-white dark:bg-stone-900 p-4 rounded-xl border border-stone-150 dark:border-stone-800 flex justify-between items-center">
          <div>
            <span className="text-[10px] text-stone-400 uppercase tracking-widest block font-semibold">Faturamento Total do Ano {selectedYear}</span>
            <span className="text-xl font-black font-mono text-stone-900 dark:text-amber-500">
              R$ {yearlyRevenue.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
            </span>
          </div>
          <Calendar className="w-8 h-8 text-amber-500/15" />
        </div>

        {/* Aggregate Year Profit */}
        <div className="bg-white dark:bg-stone-900 p-4 rounded-xl border border-stone-150 dark:border-stone-800 flex justify-between items-center">
          <div>
            <span className="text-[10px] text-stone-400 uppercase tracking-widest block font-semibold">Lucro Acumulado do Ano {selectedYear}</span>
            <span className={`text-xl font-black font-mono ${yearlyProfit >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
              R$ {yearlyProfit.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
            </span>
          </div>
          <Activity className="w-8 h-8 text-emerald-500/15" />
        </div>

      </div>

      {/* Visual Chart Bars representation */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 dark:text-white mb-4 pb-2 border-b border-stone-100 dark:border-stone-850">Representação Visual do Fluxo (Ano {selectedYear})</h3>
        
        <div className="grid grid-cols-12 gap-2 h-40 items-end pt-4 font-mono text-center">
          {currentYearData.map((row) => {
            // Find max revenue in current dataset for relative scaling
            const maxVal = Math.max(...currentYearData.map(r => r.revenue)) || 1;
            const revenueHeight = (row.revenue / maxVal) * 100;
            const profitHeight = Math.max(5, (Math.abs(row.netProfit) / maxVal) * 100);
            
            return (
              <div key={row.month} className="col-span-1 flex flex-col items-center gap-1.5 h-full justify-end group relative">
                {/* Tooltip on hover */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block bg-stone-900 text-white text-[9px] p-2 rounded shadow-lg whitespace-nowrap z-10 space-y-0.5 pointer-events-none">
                  <p className="font-bold border-b border-stone-800 pb-0.5">Mês {row.month.toString().padStart(2, '0')}</p>
                  <p>Venda: R$ {Math.round(row.revenue).toLocaleString()}</p>
                  <p className="text-emerald-400">Lucro: R$ {Math.round(row.netProfit).toLocaleString()}</p>
                </div>

                <div className="w-full flex justify-center gap-0.5 items-end h-full">
                  {/* Revenue Bar */}
                  <div style={{ height: `${revenueHeight}%` }} className="w-2.5 bg-amber-500/45 dark:bg-amber-500/20 group-hover:bg-amber-500 rounded-t-sm transition-all" />
                  {/* Profit Bar */}
                  <div style={{ height: `${profitHeight}%` }} className={`w-1.5 rounded-t-sm transition-all ${row.netProfit >= 0 ? 'bg-emerald-500/45 dark:bg-emerald-500/20 group-hover:bg-emerald-500' : 'bg-red-500/50'}`} />
                </div>
                <span className="text-[9px] text-stone-400 mt-1">M{row.month.toString().padStart(2, '0')}</span>
              </div>
            );
          })}
        </div>
        <div className="flex justify-center gap-6 mt-4 text-[10px] text-stone-400">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-amber-500 rounded"></span> Faturamento Bruto</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-emerald-500 rounded"></span> Lucro Líquido do Mês</span>
        </div>
      </div>

      {/* Structured Ledger Lists */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 dark:text-white mb-4">Planilha de Demonstração de Caixa (Ano {selectedYear})</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-stone-600 dark:text-stone-400">
            <thead>
              <tr className="border-b border-stone-150 dark:border-stone-800 text-stone-400 font-semibold uppercase tracking-wider">
                <th className="py-2.5">Código Mês</th>
                <th className="py-2.5 text-right">Faturamento (R$)</th>
                <th className="py-2.5 text-right">Custos Variáveis (R$)</th>
                <th className="py-2.5 text-right">Custos Fixos (R$)</th>
                <th className="py-2.5 text-right">Lucro Líquido (R$)</th>
                <th className="py-2.5 text-right">Reserva Acumulada (R$)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-850">
              {currentYearData.map((row) => (
                <tr key={row.month} className="hover:bg-stone-50/50 dark:hover:bg-stone-950/40">
                  <td className="py-2.5 font-mono font-bold text-stone-400">Ano {selectedYear} / Mês {row.month.toString().padStart(2, '0')}</td>
                  <td className="py-2.5 text-right font-mono text-stone-900 dark:text-white">R$ {row.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className="py-2.5 text-right font-mono text-red-500/80">R$ {row.variableCosts.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className="py-2.5 text-right font-mono text-stone-500">R$ {row.fixedCosts.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className={`py-2.5 text-right font-mono font-bold ${row.netProfit >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
                    R$ {row.netProfit.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className={`py-2.5 text-right font-mono font-bold ${row.cumulativeCash >= 0 ? 'text-amber-500' : 'text-stone-400'}`}>
                    R$ {row.cumulativeCash.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
