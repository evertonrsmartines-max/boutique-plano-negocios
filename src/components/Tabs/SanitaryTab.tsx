/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LegalItem, POPItem } from '../../types';
import { ShieldCheck, FileText, Trash, Plus, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

interface SanitaryTabProps {
  legals: LegalItem[];
  pops: POPItem[];
  onLegalsChange: (updated: LegalItem[]) => void;
  onPopsChange: (updated: POPItem[]) => void;
}

export default function SanitaryTab({
  legals,
  pops,
  onLegalsChange,
  onPopsChange
}: SanitaryTabProps) {
  const [activeSub, setActiveSub] = useState<'legislation' | 'pops'>('legislation');

  // Add customized step state
  const [newStep, setNewStep] = useState<Partial<LegalItem>>({
    step: '',
    description: '',
    legalBase: 'ANVISA / COVISA Jundiaí',
    responsible: 'Diretoria',
    frequency: 'Anual',
    docsRequired: '',
    status: 'Pendente'
  });

  const handleStatusChange = (id: string, status: 'Concluído' | 'Em Andamento' | 'Pendente') => {
    onLegalsChange(legals.map(l => l.id === id ? { ...l, status } : l));
  };

  const handleAddStep = () => {
    if (!newStep.step?.trim()) return;
    const item: LegalItem = {
      id: 'leg_' + Date.now(),
      step: newStep.step,
      description: newStep.description || '',
      legalBase: newStep.legalBase || 'Anvisa',
      responsible: newStep.responsible || 'Responsável',
      frequency: newStep.frequency || 'Anual',
      docsRequired: newStep.docsRequired || 'Documentos cadastrais',
      status: newStep.status as any || 'Pendente'
    };
    onLegalsChange([...legals, item]);
    setNewStep({ step: '', description: '', legalBase: 'ANVISA / COVISA Jundiaí', responsible: 'Diretoria', frequency: 'Anual', docsRequired: '', status: 'Pendente' });
  };

  const handlePopChange = (id: string, content: string) => {
    onPopsChange(pops.map(p => p.id === id ? { ...p, content, lastUpdated: new Date().toISOString().split('T')[0] } : p));
  };

  return (
    <div className="space-y-6" id="sanitary-tab-container">
      {/* Sub-navigation */}
      <div className="flex border-b border-stone-100 dark:border-stone-850 gap-4">
        <button
          onClick={() => setActiveSub('legislation')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all relative cursor-pointer ${
            activeSub === 'legislation'
              ? 'text-amber-500'
              : 'text-stone-450 hover:text-stone-700'
          }`}
        >
          <ShieldCheck className="w-4 h-4" /> Legislação Sanitária & Alvarás
          {activeSub === 'legislation' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500"></span>}
        </button>
        <button
          onClick={() => setActiveSub('pops')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all relative cursor-pointer ${
            activeSub === 'pops'
              ? 'text-amber-500'
              : 'text-stone-450 hover:text-stone-700'
          }`}
        >
          <FileText className="w-4 h-4" /> Procedimentos POPs (RDC 216)
          {activeSub === 'pops' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500"></span>}
        </button>
      </div>

      {activeSub === 'legislation' ? (
        <div className="space-y-6">
          <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850">
            <h3 className="text-sm font-bold uppercase text-stone-900 dark:text-white mb-2">Quadro Regulatório Municipal e Nacional</h3>
            <p className="text-xs text-stone-400 font-serif mb-6 leading-relaxed">
              Consulte a base jurídica de fomento ANVISA CVS 5/2013, leis de temperatura e rastreabilidade para açougues comerciais, e atualize o andamento do plano documental da loja em Jundiaí-SP.
            </p>

            {/* Inserter Form */}
            <div className="bg-stone-50/60 dark:bg-stone-950/40 p-4 rounded-xl border border-stone-150 dark:border-stone-800 grid grid-cols-1 md:grid-cols-4 gap-3 items-end mb-6 text-xs">
              <div className="md:col-span-2">
                <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Nome do Alvará / Etapa Documental</label>
                <input
                  type="text"
                  value={newStep.step}
                  onChange={e => setNewStep({ ...newStep, step: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5"
                  placeholder="Ex: Laudo Químico de Potabilidade"
                />
              </div>
              <div>
                <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Carga Legal / Base Jurídica</label>
                <input
                  type="text"
                  value={newStep.legalBase}
                  onChange={e => setNewStep({ ...newStep, legalBase: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5"
                />
              </div>
              <div>
                <button
                  onClick={handleAddStep}
                  className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" /> Cadastrar Licença
                </button>
              </div>
            </div>

            {/* List Table legals */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-600 dark:text-stone-400">
                <thead>
                  <tr className="border-b border-stone-150 dark:border-stone-800 text-stone-400 font-semibold uppercase tracking-wider">
                    <th className="py-2.5">Licença / Descrição</th>
                    <th className="py-2.5">Base Jurídica</th>
                    <th className="py-2.5">Responsável / Frequência</th>
                    <th className="py-2.5 w-32">Status Atual</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-850">
                  {legals.map((l) => (
                    <tr key={l.id} className="hover:bg-stone-50/50 dark:hover:bg-stone-950/40 text-[11px]">
                      <td className="py-3">
                        <span className="font-bold text-stone-900 dark:text-white block">{l.step}</span>
                        <span className="text-[10px] text-stone-400 leading-normal block mt-0.5">{l.description}</span>
                      </td>
                      <td className="py-3">
                        <span className="px-1.5 py-0.5 bg-stone-100 dark:bg-stone-950 text-[10px] font-semibold text-stone-600 dark:text-stone-450 rounded border border-stone-200 dark:border-stone-800 font-serif">
                          {l.legalBase}
                        </span>
                      </td>
                      <td className="py-3 text-[10px] text-stone-500 dark:text-stone-400">
                        <span className="block font-medium">{l.responsible}</span>
                        <span className="block text-[9px] text-stone-400">Frequência: {l.frequency}</span>
                      </td>
                      <td className="py-3">
                        <select
                          value={l.status}
                          onChange={e => handleStatusChange(l.id, e.target.value as any)}
                          className={`text-[10px] font-bold rounded p-1 border ${
                            l.status === 'Concluído' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                            l.status === 'Em Andamento' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                            'bg-stone-100 text-stone-500 border-stone-200 dark:bg-stone-950'
                          }`}
                        >
                          <option value="Concluído">Concluído</option>
                          <option value="Em Andamento">Em Andamento</option>
                          <option value="Pendente">Pendente</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850 space-y-6">
            <div>
              <h3 className="text-sm font-bold uppercase text-stone-900 dark:text-white mb-2">Procedimentos Operacionais Padrão (POPs) editáveis</h3>
              <p className="text-xs text-stone-400 font-serif leading-relaxed">
                Cada POP é um documento obrigatório a ser entregue em vistorias da Vigilância Sanitária de Jundiaí para certificar boas condutas de manuseio cárneo.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {pops.map((p) => (
                <div key={p.id} className="p-4 bg-stone-50 dark:bg-stone-950/40 rounded-xl border border-stone-150 dark:border-stone-800 space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-stone-100 dark:border-stone-850">
                    <h4 className="text-xs font-bold text-stone-800 dark:text-white uppercase tracking-wider">{p.title}</h4>
                    <span className="text-[10px] font-mono text-stone-400">Última atualização: {p.lastUpdated}</span>
                  </div>

                  <p className="text-[10px] text-amber-500 font-bold block uppercase tracking-wider">Editar Diretrizes do Procedimento:</p>
                  <textarea
                    value={p.content}
                    onChange={e => handlePopChange(p.id, e.target.value)}
                    rows={6}
                    className="w-full bg-white dark:bg-stone-900 text-xs p-3 rounded border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-amber-500 font-serif leading-relaxed"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
