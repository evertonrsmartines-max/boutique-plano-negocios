/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GanttTask, PlanAction5W2H } from '../../types';
import { Plus, Trash, CheckCircle2, AlertTriangle, Play, ListTodo, CalendarRange } from 'lucide-react';

interface ChronogramTabProps {
  tasks: GanttTask[];
  planActions: PlanAction5W2H[];
  onTasksChange: (updated: GanttTask[]) => void;
  onActionsChange: (updated: PlanAction5W2H[]) => void;
}

export default function ChronogramTab({
  tasks,
  planActions,
  onTasksChange,
  onActionsChange
}: ChronogramTabProps) {
  const [activeSubTab, setActiveSubTab] = useState<'timeline' | '5w2h'>('timeline');

  // New Gantt Task State
  const [newTask, setNewTask] = useState<Partial<GanttTask>>({
    name: '',
    startDay: 10,
    durationDays: 15,
    progress: 0,
    responsible: 'Diretoria'
  });

  // New Action State
  const [newAction, setNewAction] = useState<Partial<PlanAction5W2H>>({
    what: '',
    why: '',
    who: '',
    where: '',
    when: '',
    how: '',
    howMuch: 'R$ 0',
    status: 'A Fazer',
    priority: 'Média'
  });

  // Gantt Handlers
  const handleTaskProgressChange = (id: string, progress: number) => {
    onTasksChange(tasks.map(t => t.id === id ? { ...t, progress } : t));
  };

  const handleTaskDelete = (id: string) => {
    onTasksChange(tasks.filter(t => t.id !== id));
  };

  const handleAddTask = () => {
    if (!newTask.name?.trim()) return;
    const task: GanttTask = {
      id: 'task_' + Date.now(),
      name: newTask.name,
      startDay: newTask.startDay || 0,
      durationDays: newTask.durationDays || 5,
      progress: newTask.progress || 0,
      responsible: newTask.responsible || 'Equipe'
    };
    onTasksChange([...tasks, task]);
    setNewTask({ name: '', startDay: 10, durationDays: 15, progress: 0, responsible: 'Diretoria' });
  };

  // 5W2H Handlers
  const handleActionChange = (id: string, field: keyof PlanAction5W2H, value: any) => {
    onActionsChange(planActions.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const handleActionDelete = (id: string) => {
    onActionsChange(planActions.filter(a => a.id !== id));
  };

  const handleAddAction = () => {
    if (!newAction.what?.trim()) return;
    const action: PlanAction5W2H = {
      id: 'act_' + Date.now(),
      what: newAction.what,
      why: newAction.why || '',
      who: newAction.who || 'Diretoria',
      where: newAction.where || 'Boutique',
      when: newAction.when || 'Em breve',
      how: newAction.how || '',
      howMuch: newAction.howMuch || 'R$ 0',
      status: newAction.status || 'A Fazer',
      priority: newAction.priority || 'Média'
    };
    onActionsChange([...planActions, action]);
    setNewAction({ what: '', why: '', who: '', where: '', when: '', how: '', howMuch: 'R$ 0', status: 'A Fazer', priority: 'Média' });
  };

  return (
    <div className="space-y-6" id="chronogram-tab-container">
      {/* Sub-tab chooser bar */}
      <div className="flex border-b border-stone-100 dark:border-stone-850 gap-4">
        <button
          onClick={() => setActiveSubTab('timeline')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all relative cursor-pointer ${
            activeSubTab === 'timeline'
              ? 'text-amber-500'
              : 'text-stone-450 hover:text-stone-700'
          }`}
        >
          <CalendarRange className="w-4 h-4" /> Cronograma Gantt de Implantação
          {activeSubTab === 'timeline' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500"></span>}
        </button>
        <button
          onClick={() => setActiveSubTab('5w2h')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all relative cursor-pointer ${
            activeSubTab === '5w2h'
              ? 'text-amber-500'
              : 'text-stone-450 hover:text-stone-700'
          }`}
        >
          <ListTodo className="w-4 h-4" /> Plano de Ação 5W2H Completo
          {activeSubTab === '5w2h' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500"></span>}
        </button>
      </div>

      {activeSubTab === 'timeline' ? (
        <div className="space-y-6">
          <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850">
            <h3 className="text-sm font-bold uppercase text-stone-900 dark:text-white mb-2">Cronograma e Progresso Real</h3>
            <p className="text-xs text-stone-450 mb-6 leading-relaxed font-serif">
              Acompanhe a implantação desde a validação do local em Jundiaí até a data inaugural oficial (estimado em 180 dias). Defina o progresso de cada tarefa.
            </p>

            {/* Quick mini-form to append Gantt task */}
            <div className="bg-stone-50/60 dark:bg-stone-950/40 p-4 rounded-xl border border-stone-150 dark:border-stone-800 grid grid-cols-1 md:grid-cols-5 gap-3 items-end mb-6 text-xs">
              <div className="md:col-span-2">
                <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Nome da Tarefa / Marco</label>
                <input
                  type="text"
                  value={newTask.name}
                  onChange={e => setNewTask({ ...newTask, name: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white"
                  placeholder="Ex: Montagem da Vitrine Fria"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Dia Início</label>
                  <input
                    type="number"
                    value={newTask.startDay}
                    onChange={e => setNewTask({ ...newTask, startDay: parseInt(e.target.value) || 0 })}
                    className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono text-stone-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Dias Duração</label>
                  <input
                    type="number"
                    value={newTask.durationDays}
                    onChange={e => setNewTask({ ...newTask, durationDays: parseInt(e.target.value) || 1 })}
                    className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono text-stone-950 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Responsável</label>
                <input
                  type="text"
                  value={newTask.responsible}
                  onChange={e => setNewTask({ ...newTask, responsible: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white"
                />
              </div>
              <div>
                <button
                  onClick={handleAddTask}
                  className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" /> Adicionar
                </button>
              </div>
            </div>

            {/* Visual Bars list */}
            <div className="space-y-4">
              {tasks.map((task) => {
                const percentage = task.progress;
                return (
                  <div key={task.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center bg-stone-50/50 dark:bg-stone-950/20 p-3 rounded-lg border border-stone-100 dark:border-stone-850">
                    <div className="text-xs">
                      <span className="font-bold text-stone-900 dark:text-white block">{task.name}</span>
                      <span className="text-[10px] text-stone-400">Responsável: {task.responsible} | Início d{task.startDay} ({task.durationDays} dias)</span>
                    </div>

                    <div className="md:col-span-2 text-xs flex items-center gap-3 w-full">
                      <span className="text-stone-400 text-[10px] font-mono select-none">Progresso:</span>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={task.progress}
                        onChange={e => handleTaskProgressChange(task.id, parseInt(e.target.value) || 0)}
                        className="flex-1 h-1 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                      />
                      <span className="font-mono text-[10px] font-bold text-amber-500 w-8 text-right">{percentage}%</span>
                    </div>

                    <div className="flex justify-end items-center gap-3">
                      {percentage === 100 ? (
                        <span className="text-[10px] bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 px-2 py-0.5 rounded font-bold uppercase tracking-wide">Ok</span>
                      ) : (
                        <span className="text-[10px] bg-amber-50 text-amber-600 dark:bg-amber-950/30 px-2 py-0.5 rounded font-bold uppercase tracking-wide">Pendente</span>
                      )}
                      
                      <button
                        onClick={() => handleTaskDelete(task.id)}
                        className="p-1 text-stone-400 hover:text-red-500"
                      >
                        <Trash className="w-4 h-4 cursor-pointer" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850">
            <h3 className="text-sm font-bold uppercase text-stone-900 dark:text-white mb-4 pb-2 border-b border-stone-100 dark:border-stone-850">Metodologia 5W2H - Matriz Executiva de Força</h3>

            {/* Adder Box */}
            <div className="bg-stone-50/60 dark:bg-stone-950/40 p-4 rounded-xl border border-stone-150 dark:border-stone-800 grid grid-cols-1 md:grid-cols-4 gap-3 items-end mb-6 text-xs">
              <div>
                <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">O quê (What)?</label>
                <input
                  type="text"
                  value={newAction.what}
                  onChange={e => setNewAction({ ...newAction, what: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5"
                />
              </div>
              <div>
                <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Por quê (Why)?</label>
                <input
                  type="text"
                  value={newAction.why}
                  onChange={e => setNewAction({ ...newAction, why: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5"
                />
              </div>
              <div>
                <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Quem (Who)?</label>
                <input
                  type="text"
                  value={newAction.who}
                  onChange={e => setNewAction({ ...newAction, who: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5"
                />
              </div>
              <div>
                <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Onde (Where)?</label>
                <input
                  type="text"
                  value={newAction.where}
                  onChange={e => setNewAction({ ...newAction, where: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5"
                />
              </div>
              <div>
                <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Quando (When)?</label>
                <input
                  type="text"
                  value={newAction.when}
                  onChange={e => setNewAction({ ...newAction, when: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5"
                />
              </div>
              <div>
                <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Como (How)?</label>
                <input
                  type="text"
                  value={newAction.how}
                  onChange={e => setNewAction({ ...newAction, how: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5"
                />
              </div>
              <div>
                <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Quanto custa (How Much)?</label>
                <input
                  type="text"
                  value={newAction.howMuch}
                  onChange={e => setNewAction({ ...newAction, howMuch: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono"
                />
              </div>
              <div>
                <button
                  onClick={handleAddAction}
                  className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Salvar Ação
                </button>
              </div>
            </div>

            {/* List Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-600 dark:text-stone-400">
                <thead>
                  <tr className="border-b border-stone-150 dark:border-stone-800 text-stone-400 font-semibold uppercase tracking-wider">
                    <th className="py-2.5">O Quê / Por Quê?</th>
                    <th className="py-2.5">Quem / Onde?</th>
                    <th className="py-2.5">Quando / Como?</th>
                    <th className="py-2.5 w-24">Custo</th>
                    <th className="py-2.5 w-24">Status</th>
                    <th className="py-2.5 text-right w-12">Deletar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-850">
                  {planActions.map((act) => (
                    <tr key={act.id} className="hover:bg-stone-50/50 dark:hover:bg-stone-950/40 text-[11px]">
                      <td className="py-3 max-w-xs">
                        <span className="font-bold text-stone-900 dark:text-white block">{act.what}</span>
                        <span className="text-[10px] text-stone-400 leading-normal block italic mt-0.5">{act.why}</span>
                      </td>
                      <td className="py-3">
                        <span className="text-stone-800 dark:text-stone-200 block font-medium">{act.who}</span>
                        <span className="text-[10px] text-stone-400 block">{act.where}</span>
                      </td>
                      <td className="py-3">
                        <span className="text-stone-800 dark:text-stone-200 block font-mono">{act.when}</span>
                        <span className="text-[10px] text-stone-400 block max-w-xs truncate">{act.how}</span>
                      </td>
                      <td className="py-3 font-mono font-bold text-stone-900 dark:text-white">{act.howMuch}</td>
                      <td className="py-3">
                        <select
                          value={act.status}
                          onChange={e => handleActionChange(act.id, 'status', e.target.value)}
                          className="bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded p-1 text-[10px]"
                        >
                          <option value="A Fazer">A Fazer</option>
                          <option value="Em Progresso">Em Progresso</option>
                          <option value="Concluido">Concluído</option>
                        </select>
                      </td>
                      <td className="py-3 text-right">
                        <button onClick={() => handleActionDelete(act.id)} className="text-stone-400 hover:text-red-501">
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
      )}
    </div>
  );
}
