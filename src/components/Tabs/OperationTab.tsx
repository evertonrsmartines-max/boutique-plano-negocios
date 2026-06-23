/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { RHEmployee } from '../../types';
import { Users, Plus, Trash, UserCheck, ShieldCheck, DollarSign, Notebook } from 'lucide-react';

interface OperationTabProps {
  employees: RHEmployee[];
  onChange: (updated: RHEmployee[]) => void;
}

export default function OperationTab({ employees, onChange }: OperationTabProps) {
  const [activeSub, setActiveSub] = useState<'chart' | 'salary'>('salary');

  const [newEmployee, setNewEmployee] = useState<Partial<RHEmployee>>({
    role: '',
    salary: 2000,
    count: 1,
    chargesPercent: 70
  });

  const handleFieldChange = (id: string, field: keyof RHEmployee, value: any) => {
    const updated = employees.map(emp => {
      if (emp.id === id) {
        const salary = field === 'salary' ? value : emp.salary;
        const count = field === 'count' ? value : emp.count;
        const chargesPercent = field === 'chargesPercent' ? value : emp.chargesPercent;

        const totalOverhead = salary * count * (1 + chargesPercent / 100);
        return {
          ...emp,
          [field]: value,
          total: Math.round(totalOverhead)
        };
      }
      return emp;
    });
    onChange(updated);
  };

  const handleAddEmployee = () => {
    if (!newEmployee.role?.trim()) return;
    const salary = newEmployee.salary || 0;
    const count = newEmployee.count || 1;
    const charges = newEmployee.chargesPercent || 70;
    const total = salary * count * (1 + charges / 100);

    const created: RHEmployee = {
      id: 'emp_' + Date.now(),
      role: newEmployee.role,
      salary,
      count,
      chargesPercent: charges,
      total: Math.round(total)
    };
    onChange([...employees, created]);
    setNewEmployee({ role: '', salary: 2000, count: 1, chargesPercent: 70 });
  };

  const handleDeleteEmployee = (id: string) => {
    onChange(employees.filter(emp => emp.id !== id));
  };

  const totalPersonnel = employees.reduce((sum, emp) => sum + emp.count, 0);
  const totalBaseSalary = employees.reduce((sum, emp) => sum + (emp.salary * emp.count), 0);
  const totalWithCharges = employees.reduce((sum, emp) => sum + emp.total, 0);

  return (
    <div className="space-y-6" id="operation_tab_container">
      {/* Sub tabs choose bar */}
      <div className="flex border-b border-stone-100 dark:border-stone-850 gap-4">
        <button
          onClick={() => setActiveSub('salary')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all relative cursor-pointer ${
            activeSub === 'salary'
              ? 'text-amber-500'
              : 'text-stone-450 hover:text-stone-700'
          }`}
        >
          <DollarSign className="w-4 h-4" /> Plano de Cargos, Salários & Custos de Pessoal
          {activeSub === 'salary' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500"></span>}
        </button>
        <button
          onClick={() => setActiveSub('chart')}
          className={`pb-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all relative cursor-pointer ${
            activeSub === 'chart'
              ? 'text-amber-500'
              : 'text-stone-450 hover:text-stone-700'
          }`}
        >
          <Users className="w-4 h-4" /> Organograma & Operação Física
          {activeSub === 'chart' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500"></span>}
        </button>
      </div>

      {activeSub === 'salary' ? (
        <div className="space-y-6">
          {/* Personnel KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-stone-900 p-5 rounded-xl border border-stone-150 dark:border-stone-850 shadow-sm">
              <span className="text-[9px] text-stone-450 uppercase tracking-widest block font-bold mb-1">Efetivo Contratado</span>
              <span className="text-xl font-bold font-mono text-stone-900 dark:text-amber-500">{totalPersonnel} colaboradores</span>
              <span className="block text-[10px] text-stone-400 mt-1">Equipe completa para operação de 6 dias por semana</span>
            </div>
            <div className="bg-white dark:bg-stone-900 p-5 rounded-xl border border-stone-150 dark:border-stone-850 shadow-sm">
              <span className="text-[9px] text-stone-455 uppercase tracking-widest block font-bold mb-1">Folha Salarial Seca</span>
              <span className="text-xl font-bold font-mono text-stone-900 dark:text-amber-500">R$ {totalBaseSalary.toLocaleString('pt-BR')}</span>
              <span className="block text-[10px] text-stone-400 mt-1">Salários declarados antes dos encargos trabalhistas</span>
            </div>
            <div className="bg-stone-900 text-white p-5 rounded-xl border border-stone-800 shadow-md flex justify-between items-center">
              <div>
                <span className="text-[9px] text-stone-400 uppercase tracking-widest block font-bold mb-1">Folha de Custos Reais Prevista</span>
                <span className="text-xl font-black font-mono text-amber-400">R$ {totalWithCharges.toLocaleString('pt-BR')}</span>
                <span className="block text-[10px] text-stone-400 mt-1">Inclusos Provisão de 13º, Férias, FGTS e VR (méd. {Math.round((totalWithCharges / (totalBaseSalary || 1) - 1) * 100)}% adicionais)</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
            <h3 className="text-sm font-bold uppercase text-stone-900 dark:text-white mb-4 pb-2 border-b border-stone-100 dark:border-stone-850">Lançamento de Cargos e Encargos (Convenção SP)</h3>

            {/* Inserter */}
            <div className="bg-stone-50/60 dark:bg-stone-950/40 p-4 rounded-xl border border-stone-150 dark:border-stone-800 grid grid-cols-1 md:grid-cols-4 gap-3 items-end mb-6 text-xs">
              <div>
                <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Cargo / Função</label>
                <input
                  type="text"
                  value={newEmployee.role}
                  onChange={e => setNewEmployee({ ...newEmployee, role: e.target.value })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white"
                  placeholder="Ex: Auxiliar de Cozinha"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Salário Base (R$)</label>
                  <input
                    type="number"
                    value={newEmployee.salary}
                    onChange={e => setNewEmployee({ ...newEmployee, salary: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Quantidade</label>
                  <input
                    type="number"
                    value={newEmployee.count}
                    onChange={e => setNewEmployee({ ...newEmployee, count: parseInt(e.target.value) || 1 })}
                    className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] text-stone-550 font-bold uppercase mb-1">Encargos + Benefícios (%)</label>
                <input
                  type="number"
                  value={newEmployee.chargesPercent}
                  onChange={e => setNewEmployee({ ...newEmployee, chargesPercent: parseInt(e.target.value) || 70 })}
                  className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono"
                />
              </div>
              <div>
                <button
                  onClick={handleAddEmployee}
                  className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" /> Registrar Cargo
                </button>
              </div>
            </div>

            {/* List Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-600 dark:text-stone-400">
                <thead>
                  <tr className="border-b border-stone-150 dark:border-stone-800 text-stone-400 font-semibold uppercase tracking-wider">
                    <th className="py-2.5">Cargo / Especialização</th>
                    <th className="py-2.5">Salário Base (R$)</th>
                    <th className="py-2.5 w-20 text-center">Quantidade</th>
                    <th className="py-2.5 w-24 text-center">Provisão (%)</th>
                    <th className="py-2.5 text-right w-36">Custo Total da Categoria</th>
                    <th className="py-2.5 text-center w-12">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-850">
                  {employees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-stone-50/50 dark:hover:bg-stone-950/40 text-[11px]">
                      <td className="py-3 font-semibold text-stone-900 dark:text-white">{emp.role}</td>
                      <td className="py-3 font-mono">
                        <input
                          type="number"
                          value={emp.salary}
                          onChange={e => handleFieldChange(emp.id, 'salary', parseFloat(e.target.value) || 0)}
                          className="bg-transparent border-b border-transparent hover:border-stone-300 font-mono text-stone-900 dark:text-white focus:outline-none focus:ring-0 w-24"
                        />
                      </td>
                      <td className="py-3 text-center">
                        <input
                          type="number"
                          value={emp.count}
                          onChange={e => handleFieldChange(emp.id, 'count', parseInt(e.target.value) || 1)}
                          className="bg-transparent border-b border-transparent hover:border-stone-300 font-mono text-stone-900 dark:text-white text-center focus:outline-none focus:ring-0 w-12"
                        />
                      </td>
                      <td className="py-3 text-center font-mono text-stone-450">{emp.chargesPercent}%</td>
                      <td className="py-3 text-right font-bold text-stone-950 dark:text-white font-mono">
                        R$ {emp.total.toLocaleString('pt-BR')}
                      </td>
                      <td className="py-3 text-center">
                        <button onClick={() => handleDeleteEmployee(emp.id)} className="text-stone-400 hover:text-red-500">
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
      ) : (
        <div className="space-y-6">
          {/* Organogram Flow */}
          <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850 space-y-6">
            <h3 className="text-sm font-bold uppercase text-stone-900 dark:text-white">Estrutura de Organograma</h3>
            
            <div className="flex flex-col items-center gap-6 py-4">
              {/* Box 1 (Top) */}
              <div className="px-6 py-3 bg-stone-900 text-white rounded-lg border border-stone-850 font-bold text-xs text-center shadow shadow-amber-550/20">
                <span className="block text-[9px] uppercase tracking-wider text-amber-500">Nível 1 - Decisão Estratégica</span>
                Diretoria Geral / Sócios Investidores
              </div>

              {/* Connector line */}
              <div className="w-0.5 h-6 bg-stone-300 dark:bg-stone-800"></div>

              {/* Box 2 (Manager) */}
              <div className="px-6 py-3 bg-stone-50 dark:bg-stone-950 text-stone-850 dark:text-white rounded-lg border border-stone-200 dark:border-stone-800 font-bold text-xs text-center shadow">
                <span className="block text-[9px] uppercase tracking-wider text-amber-500">Nível 2 - Tático Operacional</span>
                Gerente de Boutique de Carnes
              </div>

              {/* Connector line */}
              <div className="w-0.5 h-6 bg-stone-300 dark:bg-stone-800"></div>

              {/* Bottom tier (Grid) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                <div className="p-3 bg-stone-50/50 dark:bg-stone-950/20 text-center rounded border border-stone-150 dark:border-stone-850 text-xs">
                  <span className="font-bold text-stone-850 dark:text-white block">Açougue Consultivo</span>
                  <p className="text-[10px] text-stone-400 mt-1">Mestre-Açougueiro e Auxiliar de Cortes Nobres</p>
                </div>
                <div className="p-3 bg-stone-50/50 dark:bg-stone-950/20 text-center rounded border border-stone-150 dark:border-stone-850 text-xs">
                  <span className="font-bold text-stone-850 dark:text-white block">Atendimento & Caixa</span>
                  <p className="text-[10px] text-stone-400 mt-1">Operadores de PDV, Expedição e Delivery</p>
                </div>
                <div className="p-3 bg-stone-50/50 dark:bg-stone-950/20 text-center rounded border border-stone-150 dark:border-stone-850 text-xs">
                  <span className="font-bold text-stone-850 dark:text-white block">Qualidade & Toalete</span>
                  <p className="text-[10px] text-stone-400 mt-1">Estagiário RT de Alimentação e Auxiliares</p>
                </div>
              </div>
            </div>
          </div>

          {/* Operational Shift details */}
          <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850 space-y-4">
            <h4 className="text-xs font-bold text-stone-900 dark:text-white uppercase tracking-wider pb-1 border-b border-stone-100 dark:border-stone-850">Jornada de Trabalho e Logística de Escala</h4>
            <div className="text-xs text-stone-400 leading-relaxed font-serif space-y-2">
              <p>
                A Boutique de Carnes operará de <span className="font-bold text-stone-900 dark:text-white">Terça a Sábado das 09h00 às 20h00</span>, e aos <span className="font-bold text-stone-900 dark:text-white">Domingos das 09h00 às 14h00</span>, aproveitando o fluxo de churrasco do final de semana de Jundiaí. Segunda-feira será o dia oficial de recesso coletivo e higienização profunda das instalações.
              </p>
              <p>
                Os profissionais de manipulação direta de carne (mestre-açougueiro e auxiliar) possuem escala de revezamento de folgas para cobrir o atendimento aos domingos sem violar as regras da convenção trabalhista regional do comércio varejista de gêneros alimentícios do Estado de São Paulo.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
