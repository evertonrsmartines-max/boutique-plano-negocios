/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Competitor, SWOT, BCGItem, BusinessCanvas } from '../types';
import { HelpCircle, Plus, Trash, Search, ArrowUpRight, TrendingUp, Compass, Award } from 'lucide-react';

interface MarketTabProps {
  competitors: Competitor[];
  swot: SWOT;
  bcg: BCGItem[];
  canvas: BusinessCanvas;
  onCompetitorsChange: (updated: Competitor[]) => void;
  onSwotChange: (updated: SWOT) => void;
  onBcgChange: (updated: BCGItem[]) => void;
  onCanvasChange: (updated: Partial<BusinessCanvas>) => void;
}

export default function MarketTab({
  competitors,
  swot,
  bcg,
  canvas,
  onCompetitorsChange,
  onSwotChange,
  onBcgChange,
  onCanvasChange
}: MarketTabProps) {
  const [newForce, setNewForce] = useState('');
  const [newWeakness, setNewWeakness] = useState('');
  const [newOpportunity, setNewOpportunity] = useState('');
  const [newThreat, setNewThreat] = useState('');

  const [newComp, setNewComp] = useState<Partial<Competitor>>({
    name: '',
    type: 'Boutiques locais',
    strengths: '',
    weaknesses: '',
    priceLevel: 'Médio'
  });

  // SWOT Actions
  const handleAddSwot = (type: 'strengths' | 'weaknesses' | 'opportunities' | 'threats', value: string, setter: React.Dispatch<React.SetStateAction<string>>) => {
    if (!value.trim()) return;
    const list = [...swot[type], value.trim()];
    onSwotChange({ ...swot, [type]: list });
    setter('');
  };

  const handleRemoveSwot = (type: 'strengths' | 'weaknesses' | 'opportunities' | 'threats', index: number) => {
    const list = swot[type].filter((_, i) => i !== index);
    onSwotChange({ ...swot, [type]: list });
  };

  // Competitor Actions
  const handleAddCompetitor = () => {
    if (!newComp.name?.trim()) return;
    const competitor: Competitor = {
      id: 'comp_' + Date.now(),
      name: newComp.name,
      type: newComp.type || 'Boutiques locais',
      strengths: newComp.strengths || '',
      weaknesses: newComp.weaknesses || '',
      priceLevel: newComp.priceLevel || 'Médio'
    };
    onCompetitorsChange([...competitors, competitor]);
    setNewComp({ name: '', type: 'Boutiques locais', strengths: '', weaknesses: '', priceLevel: 'Médio' });
  };

  const handleRemoveCompetitor = (id: string) => {
    onCompetitorsChange(competitors.filter(c => c.id !== id));
  };

  // BCG Change Helper
  const handleBcgShareChange = (id: string, value: number) => {
    const list = bcg.map(item => item.id === id ? { ...item, revenueShare: value } : item);
    onBcgChange(list);
  };

  const handleBcgClassChange = (id: string, classification: 'Estrela' | 'Vaca Leiteira' | 'Ponto de Interrogação' | 'Abacaxi') => {
    const list = bcg.map(item => item.id === id ? { ...item, classification } : item);
    onBcgChange(list);
  };

  return (
    <div className="space-y-8" id="market-tab-container">
      {/* 1. Jundiai Local Competitor Benchmark */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <div className="flex items-center gap-2 mb-4">
          <Search className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-bold text-stone-900 dark:text-white">Benchmarking: Mercado de Carnes de Jundiaí-SP</h3>
        </div>
        <p className="text-xs text-stone-500 mb-6">
          Mapeie o posicionamento de concorrência local de redes estruturadas (como Swift, mercados e Oba) para direcionar a estratégia de precificação e atendimento da Boutique.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Competitors List Table */}
          <div className="lg:col-span-2 overflow-x-auto">
            <table className="w-full text-left text-xs text-stone-600 dark:text-stone-400">
              <thead>
                <tr className="border-b border-stone-100 dark:border-stone-850 text-stone-400 font-semibold uppercase tracking-wider">
                  <th className="py-2.5">Nome / Tipo</th>
                  <th className="py-2.5">Preço</th>
                  <th className="py-2.5">Forças</th>
                  <th className="py-2.5">Fraquezas</th>
                  <th className="py-2.5 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-850">
                {competitors.map((c) => (
                  <tr key={c.id} className="hover:bg-stone-50/50 dark:hover:bg-stone-950/40">
                    <td className="py-3">
                      <span className="font-bold text-stone-900 dark:text-white">{c.name}</span>
                      <span className="block text-[10px] text-stone-400 font-mono mt-0.5">{c.type}</span>
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        c.priceLevel === 'Alto' ? 'bg-red-50 text-red-650 dark:bg-red-950/40 dark:text-red-400' :
                        c.priceLevel === 'Médio' ? 'bg-amber-50 text-amber-650 dark:bg-amber-950/40 dark:text-amber-400' :
                        'bg-green-50 text-green-650 dark:bg-green-950/40 dark:text-green-400'
                      }`}>{c.priceLevel}</span>
                    </td>
                    <td className="py-3 pr-2 font-serif italic text-[11px] text-stone-500 dark:text-stone-400 max-w-xs">{c.strengths}</td>
                    <td className="py-3 pr-2 font-serif italic text-[11px] text-stone-550 dark:text-stone-400 max-w-xs">{c.weaknesses}</td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => handleRemoveCompetitor(c.id)}
                        className="p-1 hover:text-red-500 transition-colors"
                        title="Excluir Concorrente"
                      >
                        <Trash className="w-4 h-4 cursor-pointer" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* New Competitor mini form */}
          <div className="bg-stone-50 dark:bg-stone-950/50 p-4 rounded-xl border border-stone-150 dark:border-stone-800 space-y-4">
            <h4 className="text-xs font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wide">Adicionar Competidor</h4>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-400 mb-1">Nome do Concorrente</label>
                <input
                  type="text"
                  value={newComp.name}
                  onChange={e => setNewComp({ ...newComp, name: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded py-1.5 px-2.5 text-stone-950 dark:text-white"
                  placeholder="Ex: Boutique Jd. Samambaia"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">Tipo de Operação</label>
                <select
                  value={newComp.type}
                  onChange={e => setNewComp({ ...newComp, type: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded py-1.5 px-2.0 text-stone-950 dark:text-white font-serif"
                >
                  <option value="Swift">Swift</option>
                  <option value="Oba Hortifruti">Oba Hortifruti</option>
                  <option value="Boutiques locais">Boutiques locais</option>
                  <option value="Supermercados">Supermercados</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-stone-400 mb-1">Nível de Preço</label>
                  <select
                    value={newComp.priceLevel}
                    onChange={e => setNewComp({ ...newComp, priceLevel: e.target.value as 'Baixo' | 'Médio' | 'Alto' })}
                    className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded py-1.5 px-1.5 text-stone-950 dark:text-white"
                  >
                    <option value="Baixo">Baixo</option>
                    <option value="Médio">Médio</option>
                    <option value="Alto">Alto</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-stone-400 mb-1">Destaque Forte</label>
                <input
                  type="text"
                  value={newComp.strengths}
                  onChange={e => setNewComp({ ...newComp, strengths: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded py-1.5 px-2 text-stone-950 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">Ponto Fraco / Omissão</label>
                <input
                  type="text"
                  value={newComp.weaknesses}
                  onChange={e => setNewComp({ ...newComp, weaknesses: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded py-1.5 px-2 text-stone-950 dark:text-white"
                />
              </div>
              <button
                onClick={handleAddCompetitor}
                className="w-full flex items-center justify-center gap-1 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold py-2 rounded transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Cadastrar Concorrente
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SWOT MATRIX */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-4">Análise SWOT (Matriz F.O.F.A)</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Forças (Internal, Positive) */}
          <div className="p-4 bg-green-50/40 dark:bg-green-950/10 rounded-xl border border-green-150 dark:border-green-900/30">
            <h4 className="text-xs font-bold text-green-700 dark:text-green-400 uppercase tracking-widest flex items-center gap-1.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-green-500"></span> Forças (Interno - Positivo)
            </h4>
            <ul className="space-y-2 mb-3 text-xs text-stone-700 dark:text-stone-300">
              {swot.strengths.map((s, idx) => (
                <li key={idx} className="flex items-start justify-between gap-2 pl-2 border-l border-green-300">
                  <span>{s}</span>
                  <button onClick={() => handleRemoveSwot('strengths', idx)} className="text-stone-400 hover:text-red-500 shrink-0">
                    <Trash className="w-3 h-3 cursor-pointer" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input
                type="text"
                value={newForce}
                onChange={e => setNewForce(e.target.value)}
                placeholder="Adicionar força..."
                className="flex-1 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs rounded p-1"
              />
              <button onClick={() => handleAddSwot('strengths', newForce, setNewForce)} className="p-1 bg-green-650 hover:bg-green-700 text-white rounded text-xs px-2 cursor-pointer">
                +
              </button>
            </div>
          </div>

          {/* Fraquezas (Internal, Negative) */}
          <div className="p-4 bg-red-50/40 dark:bg-red-950/10 rounded-xl border border-red-150 dark:border-red-900/30">
            <h4 className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-widest flex items-center gap-1.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-red-500"></span> Fraquezas (Interno - Negativo)
            </h4>
            <ul className="space-y-2 mb-3 text-xs text-stone-700 dark:text-stone-300">
              {swot.weaknesses.map((s, idx) => (
                <li key={idx} className="flex items-start justify-between gap-2 pl-2 border-l border-red-300">
                  <span>{s}</span>
                  <button onClick={() => handleRemoveSwot('weaknesses', idx)} className="text-stone-400 hover:text-red-500 shrink-0">
                    <Trash className="w-3 h-3 cursor-pointer" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input
                type="text"
                value={newWeakness}
                onChange={e => setNewWeakness(e.target.value)}
                placeholder="Adicionar fraqueza..."
                className="flex-1 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs rounded p-1"
              />
              <button onClick={() => handleAddSwot('weaknesses', newWeakness, setNewWeakness)} className="p-1 bg-red-650 hover:bg-red-700 text-white rounded text-xs px-2 cursor-pointer">
                +
              </button>
            </div>
          </div>

          {/* Oportunidades (External, Positive) */}
          <div className="p-4 bg-blue-50/40 dark:bg-blue-950/10 rounded-xl border border-blue-150 dark:border-blue-900/30">
            <h4 className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span> Oportunidades (Externo - Positivo)
            </h4>
            <ul className="space-y-2 mb-3 text-xs text-stone-700 dark:text-stone-300">
              {swot.opportunities.map((s, idx) => (
                <li key={idx} className="flex items-start justify-between gap-2 pl-2 border-l border-blue-300">
                  <span>{s}</span>
                  <button onClick={() => handleRemoveSwot('opportunities', idx)} className="text-stone-400 hover:text-red-500 shrink-0">
                    <Trash className="w-3 h-3 cursor-pointer" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input
                type="text"
                value={newOpportunity}
                onChange={e => setNewOpportunity(e.target.value)}
                placeholder="Adicionar oportunidade..."
                className="flex-1 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs rounded p-1"
              />
              <button onClick={() => handleAddSwot('opportunities', newOpportunity, setNewOpportunity)} className="p-1 bg-blue-650 hover:bg-blue-700 text-white rounded text-xs px-2 cursor-pointer">
                +
              </button>
            </div>
          </div>

          {/* Ameaças (External, Negative) */}
          <div className="p-4 bg-orange-50/40 dark:bg-orange-950/10 rounded-xl border border-orange-150 dark:border-orange-900/30">
            <h4 className="text-xs font-bold text-orange-700 dark:text-orange-400 uppercase tracking-widest flex items-center gap-1.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span> Ameaças (Externo - Negativo)
            </h4>
            <ul className="space-y-2 mb-3 text-xs text-stone-700 dark:text-stone-300">
              {swot.threats.map((s, idx) => (
                <li key={idx} className="flex items-start justify-between gap-2 pl-2 border-l border-orange-300">
                  <span>{s}</span>
                  <button onClick={() => handleRemoveSwot('threats', idx)} className="text-stone-400 hover:text-red-500 shrink-0">
                    <Trash className="w-3 h-3 cursor-pointer" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input
                type="text"
                value={newThreat}
                onChange={e => setNewThreat(e.target.value)}
                placeholder="Adicionar ameaça..."
                className="flex-1 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs rounded p-1"
              />
              <button onClick={() => handleAddSwot('threats', newThreat, setNewThreat)} className="p-1 bg-orange-650 hover:bg-orange-700 text-white rounded text-xs px-2 cursor-pointer">
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. BCG Matrix Interactivity */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <div className="flex items-center gap-1.5 mb-4">
          <TrendingUp className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-bold text-stone-900 dark:text-white">Matriz BCG de Categoria</h3>
        </div>
        <p className="text-xs text-stone-400 mb-6">
          Distribua e ajuste as fatias de participação ou reclassifique o papel de cada agrupamento de carne para equilibrar o fluxo de receitas.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {bcg.map((item) => (
            <div key={item.id} className="p-4 bg-stone-50 dark:bg-stone-950 border border-stone-150 dark:border-stone-800 rounded-xl space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-stone-800 dark:text-white truncate max-w-[150px]">{item.productName}</h4>
                <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                  item.classification === 'Estrela' ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300' :
                  item.classification === 'Vaca Leiteira' ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300' :
                  item.classification === 'Ponto de Interrogação' ? 'bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-300' :
                  'bg-stone-200 text-stone-800 dark:bg-stone-800 dark:text-stone-450'
                }`}>{item.classification}</span>
              </div>

              <div className="space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-stone-400">Fatia de Receita esperada:</span>
                  <span className="font-mono text-stone-900 dark:text-white">{item.revenueShare}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={item.revenueShare}
                  onChange={e => handleBcgShareChange(item.id, parseInt(e.target.value) || 0)}
                  className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              <div>
                <label className="block text-[10px] text-stone-400 mb-1">Mudar Classificação:</label>
                <select
                  value={item.classification}
                  onChange={e => handleBcgClassChange(item.id, e.target.value as any)}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded py-1 px-1.5 text-xs text-stone-950 dark:text-white"
                >
                  <option value="Estrela">Estrela ★</option>
                  <option value="Vaca Leiteira">Vaca Leiteira 🐮</option>
                  <option value="Ponto de Interrogação">Ponto de Interrogação ❓</option>
                  <option value="Abacaxi">Abacaxi 🍍</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Complete Business CANVAS block */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-1.5">
            <Compass className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-bold text-stone-900 dark:text-white">Business Model Canvas (Quadro de Modelo de Negócio)</h3>
          </div>
          <span className="text-[10px] uppercase font-mono tracking-wider text-stone-400">Formato Standard Sebrae</span>
        </div>

        {/* Canvas visual board */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          
          {/* Col 1 */}
          <div className="space-y-4 md:col-span-1">
            <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-150 dark:border-stone-850">
              <label className="block text-[10px] font-bold text-amber-500 uppercase tracking-wide mb-1.5">Parcerias Chave</label>
              <textarea
                value={canvas.partners}
                onChange={e => onCanvasChange({ partners: e.target.value })}
                rows={4}
                className="w-full bg-white dark:bg-stone-900 text-[11px] p-2 rounded text-stone-950 dark:text-white border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-serif"
              />
            </div>
            <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-150 dark:border-stone-850">
              <label className="block text-[10px] font-bold text-amber-500 uppercase tracking-wide mb-1.5">Recursos Chave</label>
              <textarea
                value={canvas.resources}
                onChange={e => onCanvasChange({ resources: e.target.value })}
                rows={4}
                className="w-full bg-white dark:bg-stone-900 text-[11px] p-2 rounded text-stone-950 dark:text-white border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-serif"
              />
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-4 md:col-span-1">
            <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-150 dark:border-stone-850">
              <label className="block text-[10px] font-bold text-amber-500 uppercase tracking-wide mb-1.5">Atividades Chave</label>
              <textarea
                value={canvas.activities}
                onChange={e => onCanvasChange({ activities: e.target.value })}
                rows={4}
                className="w-full bg-white dark:bg-stone-900 text-[11px] p-2 rounded text-stone-950 dark:text-white border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-serif"
              />
            </div>
            <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-150 dark:border-stone-850">
              <label className="block text-[10px] font-bold text-amber-500 uppercase tracking-wide mb-1.5">Canais de Contato</label>
              <textarea
                value={canvas.channels}
                onChange={e => onCanvasChange({ channels: e.target.value })}
                rows={4}
                className="w-full bg-white dark:bg-stone-900 text-[11px] p-2 rounded text-stone-950 dark:text-white border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-serif"
              />
            </div>
          </div>

          {/* Col 3 */}
          <div className="md:col-span-1">
            <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-150 dark:border-stone-850 h-full flex flex-col">
              <label className="block text-[10px] font-bold text-amber-500 uppercase tracking-wide mb-1.5">Proposta de Valor</label>
              <textarea
                value={canvas.valueProp}
                onChange={e => onCanvasChange({ valueProp: e.target.value })}
                rows={11}
                className="w-full flex-1 bg-white dark:bg-stone-900 text-[11px] p-2 rounded text-stone-950 dark:text-white border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-serif"
              />
            </div>
          </div>

          {/* Col 4 */}
          <div className="space-y-4 md:col-span-1">
            <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-150 dark:border-stone-850">
              <label className="block text-[10px] font-bold text-amber-500 uppercase tracking-wide mb-1.5">Relacionamento</label>
              <textarea
                value={canvas.relationships}
                onChange={e => onCanvasChange({ relationships: e.target.value })}
                rows={4}
                className="w-full bg-white dark:bg-stone-900 text-[11px] p-2 rounded text-stone-950 dark:text-white border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-serif"
              />
            </div>
            <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-150 dark:border-stone-850">
              <label className="block text-[10px] font-bold text-amber-500 uppercase tracking-wide mb-1.5">Custos da Operação</label>
              <textarea
                value={canvas.costStructure}
                onChange={e => onCanvasChange({ costStructure: e.target.value })}
                rows={4}
                className="w-full bg-white dark:bg-stone-900 text-[11px] p-2 rounded text-stone-950 dark:text-white border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-serif"
              />
            </div>
          </div>

          {/* Col 5 */}
          <div className="space-y-4 md:col-span-1">
            <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-150 dark:border-stone-850">
              <label className="block text-[10px] font-bold text-amber-500 uppercase tracking-wide mb-1.5">Segmento de Clientes</label>
              <textarea
                value={canvas.segments}
                onChange={e => onCanvasChange({ segments: e.target.value })}
                rows={4}
                className="w-full bg-white dark:bg-stone-900 text-[11px] p-2 rounded text-stone-950 dark:text-white border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-serif"
              />
            </div>
            <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-150 dark:border-stone-850">
              <label className="block text-[10px] font-bold text-amber-500 uppercase tracking-wide mb-1.5">Fontes de Receita</label>
              <textarea
                value={canvas.revenueStreams}
                onChange={e => onCanvasChange({ revenueStreams: e.target.value })}
                rows={4}
                className="w-full bg-white dark:bg-stone-900 text-[11px] p-2 rounded text-stone-950 dark:text-white border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 font-serif"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
