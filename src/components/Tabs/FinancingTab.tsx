/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Financing } from '../../types';
import { calculateSAC, calculatePRICE } from '../FinancialMath';
import { Landmark, TrendingDown, DollarSign, Calculator, HelpCircle } from 'lucide-react';

interface FinancingTabProps {
  financing: Financing;
  onChange: (updated: Partial<Financing>) => void;
}

export default function FinancingTab({ financing, onChange }: FinancingTabProps) {
  const schedule = financing.type === "SAC" ? calculateSAC(financing) : calculatePRICE(financing);

  const totalPaid = schedule.reduce((sum, row) => sum + row.payment, 0);
  const totalInterest = schedule.reduce((sum, row) => sum + row.interest, 0);

  const handleNumChange = (field: keyof Financing, value: number) => {
    onChange({ [field]: value });
  };

  const handleTypeChange = (type: 'SAC' | 'PRICE') => {
    onChange({ type });
  };

  return (
    <div className="space-y-6" id="financing-tab-container">
      {/* Parameters Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Controls block */}
        <div className="lg:col-span-2 bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100 dark:border-stone-850">
            <Landmark className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900 dark:text-white">Linhas de Financiamento de Fomento</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-stone-400 mb-1 font-bold">VALOR FINANCIADO (R$)</label>
              <input
                type="number"
                value={financing.value}
                onChange={e => handleNumChange('value', parseFloat(e.target.value) || 0)}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded p-2 font-mono text-stone-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-stone-400 mb-1 font-bold">PRAZO DE PAGAMENTO (MESES)</label>
              <input
                type="number"
                value={financing.termMonths}
                onChange={e => handleNumChange('termMonths', parseInt(e.target.value) || 12)}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded p-2 font-mono text-stone-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-stone-400 mb-1 font-bold">JUROS ANUAIS NOMINAIS (%)</label>
              <input
                type="number"
                step="0.1"
                value={financing.annualInterestPercent}
                onChange={e => handleNumChange('annualInterestPercent', parseFloat(e.target.value) || 0)}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded p-2 font-mono text-stone-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-stone-400 mb-1 font-bold">SISTEMA DE AMORTIZAÇÃO</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleTypeChange('SAC')}
                  className={`py-2 text-xs font-bold rounded border cursor-pointer ${
                    financing.type === 'SAC'
                      ? 'bg-amber-500 border-amber-500 text-stone-950'
                      : 'bg-stone-100 dark:bg-stone-950 text-stone-500 dark:text-stone-400 border-stone-200 dark:border-stone-800'
                  }`}
                >
                  SAC (Decrescente)
                </button>
                <button
                  onClick={() => handleTypeChange('PRICE')}
                  className={`py-2 text-xs font-bold rounded border cursor-pointer ${
                    financing.type === 'PRICE'
                      ? 'bg-amber-500 border-amber-500 text-stone-950'
                      : 'bg-stone-100 dark:bg-stone-950 text-stone-500 dark:text-stone-400 border-stone-200 dark:border-stone-800'
                  }`}
                >
                  PRICE (Fixas)
                </button>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-stone-100 dark:border-stone-850">
            <span className="text-[10px] text-stone-400 font-serif">
              * Linhas recomendadas de fomento de Jundiaí: Desenvolve SP (linha de fomento estadual de 7% a 9.5% a.a.) ou Proger do Banco do Brasil.
            </span>
          </div>
        </div>

        {/* Financial outcome card */}
        <div className="bg-gradient-to-br from-stone-900 to-stone-950 text-white p-6 rounded-2xl border border-stone-800 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-bold text-amber-500 tracking-wider">Parecer de Financiamento</span>
            <div className="space-y-1">
              <span className="text-[10px] text-stone-400 block uppercase">Primeira Parcela Estipulada:</span>
              <span className="text-3xl font-black font-mono text-amber-400">
                R$ {(schedule[0]?.payment || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-800 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-400">Soma de Juros Pagos:</span>
              <span className="font-mono text-red-400">R$ {totalInterest.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Montante Geral Final:</span>
              <span className="font-mono text-stone-300">R$ {totalPaid.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Juros de Carência Embutida:</span>
              <span className="font-mono text-stone-300">0.00% (Subvencionado)</span>
            </div>
          </div>
        </div>

      </div>

      {/* Visual Amortization Ledger List */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 dark:text-white mb-4 pb-2 border-b border-stone-100 dark:border-stone-850">Lançamento por Mês das Parcelas</h3>

        <div className="overflow-y-auto max-h-72">
          <table className="w-full text-left text-xs text-stone-600 dark:text-stone-400">
            <thead>
              <tr className="border-b border-stone-100 dark:border-stone-800 text-stone-400 font-semibold sticky top-0 bg-white dark:bg-stone-900">
                <th className="py-2.5">Código Mês</th>
                <th className="py-2.5">Parcela / Prestação</th>
                <th className="py-2.5">Juros Pagos</th>
                <th className="py-2.5">Amortização de Saldo</th>
                <th className="py-2.5 text-right">Saldo Devedor Restante</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50 dark:divide-stone-950">
              {schedule.map((row) => (
                <tr key={row.month} className="hover:bg-stone-50/40 dark:hover:bg-stone-950/40">
                  <td className="py-2 font-mono font-medium text-stone-400">Mês {row.month.toString().padStart(2, '0')}</td>
                  <td className="py-2 font-mono font-bold text-stone-900 dark:text-white">R$ {row.payment.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className="py-2 font-mono text-red-500/80">R$ {row.interest.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className="py-2 font-mono text-emerald-600">R$ {row.amortization.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className="py-2 text-right font-mono font-medium">R$ {row.balance.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
