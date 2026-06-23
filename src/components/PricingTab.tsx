/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { HelpCircle, ChevronRight, RefreshCw, Calculator, DollarSign, Percent } from 'lucide-react';

export default function PricingTab() {
  // Simulator state variables
  const [purchasePrice, setPurchasePrice] = useState(50); // R$ por kg
  const [desossaPercent, setDesossaPercent] = useState(15); // % osso / quebra
  const [cleaningLossPercent, setCleaningLossPercent] = useState(10); // % sebo / limpeza de glândulas
  const [packaging, setPackaging] = useState(2.5); // R$ embalagem a vácuo
  const [label, setLabel] = useState(0.8); // R$ etiqueta térmica / código
  const [taxesPercent, setTaxesPercent] = useState(4.5); // % Simples Nacional do açougue
  const [shipping, setShipping] = useState(1.50); // R$ frete/logística rateado por kg
  const [cardFeePercent, setCardFeePercent] = useState(2.8); // % taxa média cartão de crédito/débito
  const [commissionPercent, setCommissionPercent] = useState(1.0); // % de comissão do açougueiro (se aplicável)
  const [fixedExpensesPercent, setFixedExpensesPercent] = useState(15); // % rateio de despesas fixas da loja
  const [desiredMarginPercent, setDesiredMarginPercent] = useState(30); // % margem líquida pretendida

  // Calculated variables
  const [costPerKg, setCostPerKg] = useState(0);
  const [suggestedPrice, setSuggestedPrice] = useState(0);
  const [markup, setMarkup] = useState(0);
  const [unitProfit, setUnitProfit] = useState(0);

  useEffect(() => {
    // 1. Cost per kg compensating for desossa and cleaning
    // If we have 15% desossa and 10% cleaning, we get only (100 - 15 - 10)% de carne limpa = 75%
    const totalYieldPercent = 100 - desossaPercent - cleaningLossPercent;
    const yieldFactor = totalYieldPercent > 0 ? totalYieldPercent / 100 : 0.01;
    
    // Purchase cost after losses + direct inputs (packaging, label, shipping)
    const rawCostPerKg = (purchasePrice / yieldFactor) + shipping;
    const directInputs = packaging + label;
    const effectiveBaseCost = rawCostPerKg + directInputs;

    setCostPerKg(effectiveBaseCost);

    // 2. Pricing Suggestion incorporating percentages: taxes, cards, commissions, fixed costs markup, desired profit margin
    // Formula: SuggestedPrice = BaseCost / (1 - (Taxes% + Card% + Commission% + Fixed% + Margin%) / 100)
    const percentageSum = taxesPercent + cardFeePercent + commissionPercent + fixedExpensesPercent + desiredMarginPercent;
    const divisor = 1 - (percentageSum / 100);

    const price = divisor > 0.05 ? effectiveBaseCost / divisor : effectiveBaseCost / 0.05;
    setSuggestedPrice(price);

    // 3. Markup and unit profit
    setMarkup(effectiveBaseCost > 0 ? price / effectiveBaseCost : 0);
    setUnitProfit(price - (price * (taxesPercent + cardFeePercent + commissionPercent) / 100) - effectiveBaseCost - (price * fixedExpensesPercent / 100));

  }, [
    purchasePrice, desossaPercent, cleaningLossPercent, packaging, label,
    taxesPercent, shipping, cardFeePercent, commissionPercent, fixedExpensesPercent, desiredMarginPercent
  ]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="pricing-tab-container">
      
      {/* Parameters Form Card */}
      <div className="lg:col-span-2 bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-stone-100 dark:border-stone-850">
          <Calculator className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-bold text-stone-900 dark:text-white">Calculadora Inteligente de Cortes e Rendimento</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          
          {/* Section: Raw Material Costs */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold text-amber-500 uppercase tracking-wider pb-1 border-b border-stone-100 dark:border-stone-850">Custo da Matéria Bruta</h4>
            
            <div>
              <label className="flex justify-between text-stone-500 dark:text-stone-400 font-semibold uppercase mb-1">
                <span>Preço de Compra Bovino (Kg)</span>
                <span className="font-mono text-stone-900 dark:text-amber-500 font-bold">R$ {purchasePrice.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min="10"
                max="250"
                value={purchasePrice}
                onChange={e => setPurchasePrice(parseFloat(e.target.value) || 0)}
                className="w-full h-1 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            <div>
              <label className="flex justify-between text-stone-500 dark:text-stone-400 font-semibold uppercase mb-1">
                <span>Perda por Desossa (%)</span>
                <span className="font-mono text-stone-900 dark:text-amber-500 font-bold">{desossaPercent}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="60"
                value={desossaPercent}
                onChange={e => setDesossaPercent(parseInt(e.target.value) || 0)}
                className="w-full h-1 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <span className="text-[9px] text-stone-400">Descarte/quebra de ossos grandes (costelas, traseiro).</span>
            </div>

            <div>
              <label className="flex justify-between text-stone-500 dark:text-stone-400 font-semibold uppercase mb-1">
                <span>Perda por Limpeza / Toalete (%)</span>
                <span className="font-mono text-stone-900 dark:text-amber-500 font-bold">{cleaningLossPercent}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="40"
                value={cleaningLossPercent}
                onChange={e => setCleaningLossPercent(parseInt(e.target.value) || 0)}
                className="w-full h-1 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <span className="text-[9px] text-stone-400">Eliminação de sebo excedente, glândulas e membranas.</span>
            </div>

            <div>
              <label className="block text-stone-500 dark:text-stone-400 font-semibold uppercase mb-1">Rateio de Frete / Entrega (R$/Kg)</label>
              <input
                type="number"
                step="0.10"
                value={shipping}
                onChange={e => setShipping(parseFloat(e.target.value) || 0)}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono text-xs text-stone-900 dark:text-white"
              />
            </div>
          </div>

          {/* Section: Direct Inputs & Variables */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold text-amber-500 uppercase tracking-wider pb-1 border-b border-stone-100 dark:border-stone-850">Custo de Entradas e Taxas</h4>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-stone-400 mb-1">Embalagem Vácuo (R$)</label>
                <input
                  type="number"
                  step="0.05"
                  value={packaging}
                  onChange={e => setPackaging(parseFloat(e.target.value) || 0)}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">Etiqueta/Código (R$)</label>
                <input
                  type="number"
                  step="0.05"
                  value={label}
                  onChange={e => setLabel(parseFloat(e.target.value) || 0)}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="flex justify-between text-stone-500 dark:text-stone-400 font-semibold uppercase mb-1">
                <span>Impostos Incidentes (Simples %)</span>
                <span className="font-mono text-stone-900 dark:text-amber-500 font-bold">{taxesPercent}%</span>
              </label>
              <input
                type="range"
                min="2"
                max="20"
                step="0.1"
                value={taxesPercent}
                onChange={e => setTaxesPercent(parseFloat(e.target.value) || 0)}
                className="w-full h-1 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            <div>
              <label className="flex justify-between text-stone-500 dark:text-stone-400 font-semibold uppercase mb-1">
                <span>Tarifa Cartão de Crédito (%)</span>
                <span className="font-mono text-stone-900 dark:text-amber-500 font-bold">{cardFeePercent}%</span>
              </label>
              <input
                type="range"
                min="1"
                max="8"
                step="0.1"
                value={cardFeePercent}
                onChange={e => setCardFeePercent(parseFloat(e.target.value) || 0)}
                className="w-full h-1 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-stone-400 mb-1">Comissão Venda (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={commissionPercent}
                  onChange={e => setCommissionPercent(parseFloat(e.target.value) || 0)}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">Rateio Custos Fixos (%)</label>
                <input
                  type="number"
                  step="1"
                  value={fixedExpensesPercent}
                  onChange={e => setFixedExpensesPercent(parseFloat(e.target.value) || 0)}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded p-1.5 font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Desired Target Profit Margin slider */}
        <div className="pt-4 border-t border-stone-100 dark:border-stone-850">
          <label className="flex justify-between text-xs font-bold text-stone-900 dark:text-white uppercase mb-2">
            <span>Margem Líquida Desejada (%)</span>
            <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 font-mono">{desiredMarginPercent}%</span>
          </label>
          <input
            type="range"
            min="5"
            max="60"
            value={desiredMarginPercent}
            onChange={e => setDesiredMarginPercent(parseInt(e.target.value) || 0)}
            className="w-full h-1.5 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>
      </div>

      {/* Suggested Results Display Card */}
      <div className="bg-gradient-to-br from-stone-900 to-stone-950 text-white p-6 rounded-2xl shadow-lg border border-stone-800 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-1.5">
            <span className="p-1 px-2.5 rounded bg-amber-500/10 text-amber-400 text-[10px] font-bold uppercase tracking-wider">Simulação de Rendimento</span>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] text-stone-400 uppercase tracking-widest block font-bold">Rendimento Líquido da Carcaça</span>
            <span className="text-3xl font-extrabold text-amber-400 font-mono">
              {100 - desossaPercent - cleaningLossPercent}%
            </span>
            <p className="text-[11px] text-stone-400">
              De cada 1kg comprado bruto, restam <span className="font-bold text-white">{(1 - (desossaPercent + cleaningLossPercent)/100).toFixed(2)} kg</span> higienizados e toados de carne limpa para venda.
            </p>
          </div>

          <div className="pt-4 border-t border-stone-800 space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-400">Custo Total Real por kg:</span>
              <span className="font-mono text-stone-200">R$ {costPerKg.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Taxas e Encargos Totais (%):</span>
              <span className="font-mono text-stone-200">{(taxesPercent + cardFeePercent + commissionPercent).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Atribuição de Custos Fixos (%):</span>
              <span className="font-mono text-stone-200">{fixedExpensesPercent}%</span>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-stone-800 space-y-4">
          <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-center">
            <span className="text-[10px] text-stone-400 uppercase tracking-widest block font-bold mb-1">Preço Sugerido de Venda / Kg</span>
            <span className="text-3xl font-black text-emerald-400 font-mono">
              R$ {suggestedPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="bg-stone-900/40 p-2 rounded border border-stone-800">
              <span className="text-[9px] text-stone-400 uppercase tracking-widest block mb-0.5">Markup Sugerido</span>
              <span className="text-sm font-bold font-mono text-amber-500">{markup.toFixed(2)}x</span>
            </div>
            <div className="bg-stone-900/40 p-2 rounded border border-stone-800">
              <span className="text-[9px] text-stone-400 uppercase tracking-widest block mb-0.5">Lucro Bruto Sug.</span>
              <span className="text-sm font-bold font-mono text-emerald-500">R$ {unitProfit.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
