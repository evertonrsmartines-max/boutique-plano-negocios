/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MarketingGoal } from '../../types';
import { Sparkles, Plus, Trash, Megaphone, Target, ArrowDownRight, Award } from 'lucide-react';

interface MarketingTabProps {
  goals: MarketingGoal[];
  onChange: (updated: MarketingGoal[]) => void;
}

export default function MarketingTab({ goals, onChange }: MarketingTabProps) {
  const [newGoal, setNewGoal] = useState<Partial<MarketingGoal>>({
    channel: '',
    budget: 1000,
    campaignType: 'Tráfego local condominial',
    funnelLeads: 500,
    funnelQualified: 250,
    funnelPurchased: 100
  });

  const handleFieldChange = (id: string, field: keyof MarketingGoal, value: any) => {
    const updated = goals.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    onChange(updated);
  };

  const handleAddGoal = () => {
    if (!newGoal.channel?.trim()) return;
    const goal: MarketingGoal = {
      id: 'mkt_' + Date.now(),
      channel: newGoal.channel,
      budget: newGoal.budget || 0,
      campaignType: newGoal.campaignType || '',
      monthlyExpectedLeads: newGoal.funnelLeads || 0,
      funnelLeads: newGoal.funnelLeads || 0,
      funnelQualified: newGoal.funnelQualified || 0,
      funnelPurchased: newGoal.funnelPurchased || 0
    };
    onChange([...goals, goal]);
    setNewGoal({ channel: '', budget: 1000, campaignType: 'Tráfego local condominial', funnelLeads: 500, funnelQualified: 250, funnelPurchased: 100 });
  };

  const handleDeleteGoal = (id: string) => {
    onChange(goals.filter(item => item.id !== id));
  };

  const totalMarketingBudget = goals.reduce((sum, g) => sum + g.budget, 0);
  const totalPurchases = goals.reduce((sum, g) => sum + g.funnelPurchased, 0);
  const averageCAC = totalPurchases > 0 ? totalMarketingBudget / totalPurchases : 0;

  return (
    <div className="space-y-6" id="marketing-tab-container">
      {/* KPIs Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Total budget */}
        <div className="bg-white dark:bg-stone-900 p-5 rounded-xl border border-stone-150 dark:border-stone-850 shadow-sm flex justify-between items-center">
          <div>
            <span className="text-[9px] text-stone-400 uppercase tracking-widest block font-bold mb-1">Verba de Marketing Mensal</span>
            <span className="text-xl font-bold font-mono text-stone-900 dark:text-amber-500">
              R$ {totalMarketingBudget.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
            <span className="block text-[10px] text-stone-400 mt-1">Investido em frentistas, Instagram e jornais locais</span>
          </div>
          <Megaphone className="w-8 h-8 text-amber-500/15" />
        </div>

        {/* Expected Purchases */}
        <div className="bg-white dark:bg-stone-900 p-5 rounded-xl border border-stone-150 dark:border-stone-850 shadow-sm flex justify-between items-center">
          <div>
            <span className="text-[9px] text-stone-400 uppercase tracking-widest block font-bold mb-1">Novos Compradores / Mês</span>
            <span className="text-xl font-bold font-mono text-stone-900 dark:text-amber-500">
              {totalPurchases} clientes
            </span>
            <span className="block text-[10px] text-stone-400 mt-1">Estimados com o funil ativo</span>
          </div>
          <Target className="w-8 h-8 text-stone-450/15" />
        </div>

        {/* Calculated average CAC */}
        <div className="bg-stone-900 text-white p-5 rounded-xl border border-stone-800 flex justify-between items-center shadow-md">
          <div>
            <span className="text-[9px] text-stone-400 uppercase tracking-widest block font-bold mb-1">Custo de Aquisição de Cliente (CAC)</span>
            <span className="text-xl font-bold font-mono text-amber-400">
              R$ {averageCAC.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="block text-[10px] text-stone-350 mt-1">Custo de mídia rateado por comprador</span>
          </div>
          <Award className="w-8 h-8 text-amber-550/20" />
        </div>

      </div>

      {/* Adding Form & Campaign list block */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <h3 className="text-sm font-bold uppercase text-stone-900 dark:text-white mb-4">Orçamento de Canais e Funil de Vendas</h3>

        {/* Fast Adder */}
        <div className="bg-stone-50/60 dark:bg-stone-950/40 p-4 rounded-xl border border-stone-150 dark:border-stone-800 grid grid-cols-1 md:grid-cols-4 gap-3 items-end mb-6 text-xs">
          <div>
            <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Canal de Atração</label>
            <input
              type="text"
              value={newGoal.channel}
              onChange={e => setNewGoal({ ...newGoal, channel: e.target.value })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5"
              placeholder="Ex: Parcerias de Condomínio"
            />
          </div>
          <div>
            <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Budget Mensal (R$)</label>
            <input
              type="number"
              value={newGoal.budget}
              onChange={e => setNewGoal({ ...newGoal, budget: parseInt(e.target.value) || 0 })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Tipo de Campanha / Post</label>
            <input
              type="text"
              value={newGoal.campaignType}
              onChange={e => setNewGoal({ ...newGoal, campaignType: e.target.value })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5"
            />
          </div>
          <div>
            <button
              onClick={handleAddGoal}
              className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4" /> Registrar Canal
            </button>
          </div>
        </div>

        {/* Campaign Funnels Lists */}
        <div className="space-y-6">
          {goals.map((g) => {
            const qualifiedPct = g.funnelLeads > 0 ? Math.round((g.funnelQualified / g.funnelLeads) * 100) : 0;
            const purchasedPct = g.funnelLeads > 0 ? Math.round((g.funnelPurchased / g.funnelLeads) * 100) : 0;
            const itemCAC = g.funnelPurchased > 0 ? g.budget / g.funnelPurchased : 0;

            return (
              <div key={g.id} className="p-4 bg-stone-50/50 dark:bg-stone-950/20 border border-stone-100 dark:border-stone-850 rounded-xl space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-stone-100 dark:border-stone-800 flex-wrap gap-2">
                  <div>
                    <span className="font-bold text-stone-900 dark:text-white text-xs block">{g.channel}</span>
                    <span className="text-[10px] text-stone-400 font-serif">{g.campaignType}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono">
                    <div>
                      <span className="text-stone-400 text-[10px] block text-right">Mídia:</span>
                      <span className="text-stone-850 dark:text-white font-bold">R$ {g.budget}</span>
                    </div>
                    <div>
                      <span className="text-stone-400 text-[10px] block text-right">CAC Especial:</span>
                      <span className="text-amber-500 font-bold">R$ {itemCAC.toFixed(1)}</span>
                    </div>
                    <button onClick={() => handleDeleteGoal(g.id)} className="text-stone-400 hover:text-red-500 ml-2">
                      <Trash className="w-4 h-4 cursor-pointer" />
                    </button>
                  </div>
                </div>

                {/* Visual Funnel progression slips */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  {/* Leads input */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] text-stone-400 font-bold uppercase">
                      <span>1. Visualizações / Cliques</span>
                      <span className="font-mono text-stone-900 dark:text-white">{g.funnelLeads}</span>
                    </div>
                    <input
                      type="number"
                      value={g.funnelLeads}
                      onChange={e => handleFieldChange(g.id, 'funnelLeads', parseInt(e.target.value) || 0)}
                      className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1 font-mono text-xs"
                    />
                  </div>

                  {/* Qualified Leads input */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] text-stone-400 font-bold uppercase">
                      <span>2. Contatos no Whats</span>
                      <span className="font-mono text-stone-900 dark:text-white">{g.funnelQualified} ({qualifiedPct}%)</span>
                    </div>
                    <input
                      type="number"
                      value={g.funnelQualified}
                      onChange={e => handleFieldChange(g.id, 'funnelQualified', parseInt(e.target.value) || 0)}
                      className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1 font-mono text-xs"
                    />
                  </div>

                  {/* Purchased input */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] text-stone-400 font-bold uppercase">
                      <span>3. Conversão de Compras</span>
                      <span className="font-mono text-emerald-500 font-bold">{g.funnelPurchased} ({purchasedPct}%)</span>
                    </div>
                    <input
                      type="number"
                      value={g.funnelPurchased}
                      onChange={e => handleFieldChange(g.id, 'funnelPurchased', parseInt(e.target.value) || 0)}
                      className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1 font-mono text-xs"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
