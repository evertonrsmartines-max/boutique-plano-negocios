/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { InvestmentItem } from '../../types';
import { Plus, Trash, AlertTriangle, ShieldCheck, PieChart, Coins } from 'lucide-react';

interface InvestmentsTabProps {
  investments: InvestmentItem[];
  onChange: (updated: InvestmentItem[]) => void;
}

export default function InvestmentsTab({ investments, onChange }: InvestmentsTabProps) {
  const [newItem, setNewItem] = useState<Partial<InvestmentItem>>({
    name: '',
    category: 'Equipamentos',
    quantity: 1,
    value: 5000
  });

  const handleFieldChange = (id: string, field: keyof InvestmentItem, value: any) => {
    const updated = investments.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    onChange(updated);
  };

  const handleAddItem = () => {
    if (!newItem.name?.trim()) return;
    const item: InvestmentItem = {
      id: 'inv_' + Date.now(),
      name: newItem.name,
      category: newItem.category || 'Equipamentos',
      quantity: newItem.quantity || 1,
      value: newItem.value || 0
    };
    onChange([...investments, item]);
    setNewItem({ name: '', category: newItem.category, quantity: 1, value: 5000 });
  };

  const handleDeleteItem = (id: string) => {
    onChange(investments.filter(i => i.id !== id));
  };

  const grandTotal = investments.reduce((acc, i) => acc + (i.quantity * i.value), 0);
  const categories = Array.from(new Set(investments.map(i => i.category)));

  return (
    <div className="space-y-6" id="investments-tab-container">
      {/* Top Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Total card */}
        <div className="bg-stone-900 text-white rounded-2xl p-6 shadow-md flex justify-between items-center border border-stone-800">
          <div>
            <span className="text-xs text-stone-400 uppercase tracking-widest block font-semibold mb-1">Investimento Total Estimado</span>
            <span className="text-2xl font-black font-mono text-amber-400">R$ {grandTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            <span className="block text-[10px] text-stone-400 mt-1">Soma de obras, equipamentos e caixas iniciais</span>
          </div>
          <Coins className="w-10 h-10 text-amber-500/20" />
        </div>

        {/* Reference ranges card */}
        <div className="bg-white dark:bg-stone-900 rounded-2xl p-6 shadow-sm border border-stone-100 dark:border-stone-800 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-xs text-stone-500 font-semibold uppercase mb-1">
            <PieChart className="w-4 h-4 text-amber-500" />
            <span>Referência de Mercado (SP)</span>
          </div>
          <div>
            <p className="text-sm font-bold text-stone-850 dark:text-white">R$ 250 mil a R$ 1,2 milhão</p>
            <p className="text-[10px] text-stone-400 mt-1">O seu plano atual totaliza <span className="font-bold text-amber-500 font-mono">R$ {(grandTotal/1000).toFixed(0)} mil</span>.</p>
          </div>
        </div>

        {/* Status indicator context card */}
        <div className="bg-white dark:bg-stone-930 rounded-2xl p-6 shadow-sm border border-stone-100 dark:border-stone-800 flex items-center gap-4">
          {grandTotal <= 1200000 && grandTotal >= 250000 ? (
            <>
              <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-stone-850 dark:text-white">Escopo Consistente</h4>
                <p className="text-stone-400 mt-0.5">O orçamento total está dentro de uma escala realista de implantação.</p>
              </div>
            </>
          ) : (
            <>
              <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-stone-850 dark:text-white">Escala Atípica</h4>
                <p className="text-stone-400 mt-0.5">O total está fora da faixa padrão comercial do Sebrae para lojas premium.</p>
              </div>
            </>
          )}
        </div>

      </div>

      {/* Main investments registry */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-4 pb-2 border-b border-stone-100 dark:border-stone-850">Quadro Analítico de Investimentos</h3>

        {/* Inner row adder */}
        <div className="bg-stone-50/60 dark:bg-stone-950/40 p-4 rounded-xl border border-stone-150 dark:border-stone-800 grid grid-cols-1 md:grid-cols-5 gap-3 items-end mb-6 text-xs">
          <div className="md:col-span-2">
            <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Item de Capital / Ativo</label>
            <input
              type="text"
              value={newItem.name}
              onChange={e => setNewItem({ ...newItem, name: e.target.value })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white"
              placeholder="Ex: Serra Fita Industrial Inox"
            />
          </div>
          <div>
            <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Categoria de Ativo</label>
            <select
              value={newItem.category}
              onChange={e => setNewItem({ ...newItem, category: e.target.value as any })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white"
            >
              <option value="Equipamentos">Equipamentos</option>
              <option value="Obras">Obras</option>
              <option value="Móveis e Utensílios">Móveis e Utensílios</option>
              <option value="Capital de Giro">Capital de Giro</option>
              <option value="Abertura e Licenças">Abertura e Licenças</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Qtd</label>
            <input
              type="number"
              value={newItem.quantity}
              onChange={e => setNewItem({ ...newItem, quantity: parseInt(e.target.value) || 1 })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Valor Unitário (R$)</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={newItem.value}
                onChange={e => setNewItem({ ...newItem, value: parseFloat(e.target.value) || 0 })}
                className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white font-mono"
              />
              <button
                onClick={handleAddItem}
                className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded flex items-center gap-0.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Investments list Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-stone-600 dark:text-stone-400">
            <thead>
              <tr className="border-b border-stone-150 dark:border-stone-800 text-stone-400 font-semibold uppercase tracking-wider">
                <th className="py-2.5">Nome do Ativo</th>
                <th className="py-2.5">Categoria</th>
                <th className="py-2.5 w-20">Quantidade</th>
                <th className="py-2.5 w-32">Valor Unitário (R$)</th>
                <th className="py-2.5 w-36 text-right">Subtotal</th>
                <th className="py-2.5 text-center w-12">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-850">
              {investments.map((i) => (
                <tr key={i.id} className="hover:bg-stone-50/50 dark:hover:bg-stone-950/40">
                  <td className="py-3 font-semibold text-stone-900 dark:text-white">{i.name}</td>
                  <td className="py-3 text-stone-500 dark:text-stone-400">
                    <span className="px-2 py-0.5 text-[10px] font-semibold bg-stone-100 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-450 rounded">
                      {i.category}
                    </span>
                  </td>
                  <td className="py-3">
                    <input
                      type="number"
                      value={i.quantity}
                      onChange={e => handleFieldChange(i.id, 'quantity', parseInt(e.target.value) || 1)}
                      className="bg-transparent border-b border-transparent hover:border-stone-300 font-mono text-stone-900 dark:text-white focus:outline-none focus:ring-0 w-12 focus:border-amber-500"
                    />
                  </td>
                  <td className="py-3">
                    <input
                      type="number"
                      value={i.value}
                      onChange={e => handleFieldChange(i.id, 'value', parseFloat(e.target.value) || 0)}
                      className="bg-transparent border-b border-transparent hover:border-stone-300 font-mono text-stone-900 dark:text-white focus:outline-none focus:ring-0 w-24 focus:border-amber-500"
                    />
                  </td>
                  <td className="py-3 text-right font-mono font-bold text-stone-950 dark:text-white">
                    R$ {(i.quantity * i.value).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 text-center">
                    <button
                      onClick={() => handleDeleteItem(i.id)}
                      className="p-1 hover:text-red-500 transition-colors"
                    >
                      <Trash className="w-4 h-4 cursor-pointer" />
                    </button>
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
