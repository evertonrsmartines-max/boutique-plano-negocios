/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FixedCostItem } from '../../types';
import { Plus, Trash, DollarSign, Wallet, ShieldAlert } from 'lucide-react';

interface CostsTabProps {
  fixedCosts: FixedCostItem[];
  onChange: (updated: FixedCostItem[]) => void;
}

export default function CostsTab({ fixedCosts, onChange }: CostsTabProps) {
  const [newItem, setNewItem] = useState<Partial<FixedCostItem>>({
    name: '',
    value: 1000
  });

  const handleValueChange = (id: string, value: number) => {
    const updated = fixedCosts.map(item => {
      if (item.id === id) {
        return { ...item, value };
      }
      return item;
    });
    onChange(updated);
  };

  const handleAddItem = () => {
    if (!newItem.name?.trim()) return;
    const item: FixedCostItem = {
      id: 'fc_' + Date.now(),
      name: newItem.name,
      value: newItem.value || 0
    };
    onChange([...fixedCosts, item]);
    setNewItem({ name: '', value: 1000 });
  };

  const handleDeleteItem = (id: string) => {
    onChange(fixedCosts.filter(fc => fc.id !== id));
  };

  const totalFixedCosts = fixedCosts.reduce((acc, fc) => acc + fc.value, 0);

  return (
    <div className="space-y-6" id="costs-tab-container">
      {/* Top Ledger stats summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 flex justify-between items-center">
          <div>
            <span className="text-xs text-stone-500 uppercase tracking-widest block font-semibold mb-1">Custo Fixo Total Mensal</span>
            <span className="text-2xl font-black font-mono text-stone-900 dark:text-amber-500">R$ {totalFixedCosts.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            <span className="block text-[10px] text-stone-400 mt-1">Custo inerente contínuo, independente do volume de vendas</span>
          </div>
          <Wallet className="w-10 h-10 text-amber-500/25" />
        </div>

        <div className="bg-stone-900 text-white rounded-2xl p-6 shadow-md border border-stone-800 flex flex-col justify-between">
          <span className="text-xs text-stone-400 uppercase tracking-widest block font-semibold mb-1">Impacto de Carga Diária</span>
          <div>
            <span className="text-lg font-bold font-mono text-amber-400">R$ {(totalFixedCosts / 30).toLocaleString('pt-BR', { minimumFractionDigits: 2 })} / dia</span>
            <p className="text-[10px] text-stone-400 mt-1">O faturamento bruto diário deve ser rigorosamente planejado para superar as despesas.</p>
          </div>
        </div>

      </div>

      {/* Main costs table */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-4 pb-2 border-b border-stone-100 dark:border-stone-850">Cadastro e Orçamento de Despesas Fixas</h3>

        {/* Form to insert quick item */}
        <div className="bg-stone-50/60 dark:bg-stone-950/40 p-4 rounded-xl border border-stone-150 dark:border-stone-800 flex flex-col md:flex-row gap-3 items-end mb-6 text-xs">
          <div className="flex-1">
            <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Nome da Despesa / Contrato</label>
            <input
              type="text"
              value={newItem.name}
              onChange={e => setNewItem({ ...newItem, name: e.target.value })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white"
              placeholder="Ex: IPTU Comercial ou Segurança Monitorada"
            />
          </div>
          <div className="w-full md:w-64">
            <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Valor Mensal (R$)</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={newItem.value}
                onChange={e => setNewItem({ ...newItem, value: parseFloat(e.target.value) || 0 })}
                className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono text-stone-950 dark:text-white"
              />
              <button
                onClick={handleAddItem}
                className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" /> Cadastrar
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable list of costs */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-stone-600 dark:text-stone-400">
            <thead>
              <tr className="border-b border-stone-150 dark:border-stone-800 text-stone-400 font-semibold uppercase tracking-wider">
                <th className="py-2.5">Descrição da Despesa</th>
                <th className="py-2.5 w-64 text-right">Valor Mensal Ajustado (R$)</th>
                <th className="py-2.5 text-center w-16">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-850">
              {fixedCosts.map((fc) => (
                <tr key={fc.id} className="hover:bg-stone-50/50 dark:hover:bg-stone-950/40">
                  <td className="py-3 font-semibold text-stone-850 dark:text-white">{fc.name}</td>
                  <td className="py-3 text-right font-mono">
                    <span className="text-stone-400 mr-2">R$</span>
                    <input
                      type="number"
                      value={fc.value}
                      onChange={e => handleValueChange(fc.id, parseFloat(e.target.value) || 0)}
                      className="bg-transparent border-b border-transparent hover:border-stone-300 focus:border-amber-500 font-mono font-bold text-stone-950 dark:text-white text-right focus:outline-none focus:ring-0 w-36"
                    />
                  </td>
                  <td className="py-3 text-center">
                    <button
                      onClick={() => handleDeleteItem(fc.id)}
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
