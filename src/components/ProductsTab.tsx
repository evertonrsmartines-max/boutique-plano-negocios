/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProductItem } from '../types';
import { Plus, Trash, RotateCcw, AlertCircle, TrendingUp, Sparkles } from 'lucide-react';

interface ProductsTabProps {
  products: ProductItem[];
  onChange: (updated: ProductItem[]) => void;
}

export default function ProductsTab({ products, onChange }: ProductsTabProps) {
  const [newProd, setNewProd] = useState<Partial<ProductItem>>({
    name: '',
    category: 'Carnes Nobres',
    provider: 'Frigorífico VPJ',
    purchasePrice: 40,
    lossPercent: 5,
    weight: 1.0,
    salePrice: 85
  });

  const calculateMetrics = (item: Partial<ProductItem>): { costPerKg: number; unitCost: number; unitProfit: number; margin: number; markup: number } => {
    const purchase = item.purchasePrice || 0;
    const loss = item.lossPercent || 0;
    const weight = item.weight || 1;
    const sale = item.salePrice || 0;

    // cost of purchase normalized for waste/loss
    const lossFactor = 1 - (loss / 100);
    const costPerKg = lossFactor > 0 ? purchase / lossFactor : purchase;
    const unitCost = costPerKg * weight;
    const unitProfit = sale - unitCost;
    
    const margin = sale > 0 ? (unitProfit / sale) * 100 : 0;
    const markup = unitCost > 0 ? sale / unitCost : 0;

    return { costPerKg, unitCost, unitProfit, margin, markup };
  };

  const handleFieldChange = (id: string, field: keyof ProductItem, value: any) => {
    const updated = products.map(item => {
      if (item.id === id) {
        const partial = { ...item, [field]: value };
        const metrics = calculateMetrics(partial);
        return {
          ...partial,
          margin: metrics.margin,
          markup: metrics.markup,
          unitProfit: metrics.unitProfit
        } as ProductItem;
      }
      return item;
    });
    onChange(updated);
  };

  const handleAddProduct = () => {
    if (!newProd.name?.trim()) return;
    const metrics = calculateMetrics(newProd);
    const created: ProductItem = {
      id: 'prod_' + Date.now(),
      name: newProd.name,
      category: newProd.category || 'Carnes Nobres',
      provider: newProd.provider || 'Outros',
      purchasePrice: newProd.purchasePrice || 0,
      lossPercent: newProd.lossPercent || 0,
      weight: newProd.weight || 1,
      salePrice: newProd.salePrice || 0,
      margin: metrics.margin,
      markup: metrics.markup,
      unitProfit: metrics.unitProfit
    };
    onChange([...products, created]);
    setNewProd({
      name: '',
      category: newProd.category,
      provider: newProd.provider,
      purchasePrice: 40,
      lossPercent: 5,
      weight: 1.0,
      salePrice: 85
    });
  };

  const handleDeleteProduct = (id: string) => {
    onChange(products.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-6" id="products-tab-container">
      {/* Metrics Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-amber-500/5 dark:bg-amber-950/10 p-4 rounded-xl border border-amber-500/20">
        <div>
          <span className="text-xs text-stone-500 uppercase tracking-widest block font-semibold mb-1">Total de Itens Cadastrados</span>
          <span className="text-2xl font-bold text-stone-900 dark:text-amber-500 font-mono">{products.length} cortes</span>
        </div>
        <div>
          <span className="text-xs text-stone-500 uppercase tracking-widest block font-semibold mb-1">Markup Médio Geral</span>
          <span className="text-2xl font-bold text-stone-900 dark:text-amber-500 font-mono">
            {(products.reduce((acc, p) => acc + p.markup, 0) / (products.length || 1)).toFixed(2)}x
          </span>
        </div>
        <div>
          <span className="text-xs text-stone-500 uppercase tracking-widest block font-semibold mb-1">Margem Bruta Média</span>
          <span className="text-2xl font-bold text-stone-900 dark:text-amber-500 font-mono">
            {(products.reduce((acc, p) => acc + p.margin, 0) / (products.length || 1)).toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Main product management grid */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-4 border-b border-stone-100 dark:border-stone-850">
          <div>
            <h3 className="text-lg font-bold text-stone-900 dark:text-white">Mix de Produtos e Cadastro Comercial</h3>
            <p className="text-xs text-stone-400">Verifique os custos de refrigeração e as perdas normativas estipuladas ao precificar.</p>
          </div>
          
          {/* Preset generator or standard categories summary */}
          <div className="flex flex-wrap gap-2 text-[11px]">
            {['Carnes Nobres', 'Carnes de Osso', 'Embutidos', 'Dry aged', 'Queijos', 'Temperos', 'Bebidas'].map((category) => (
              <span key={category} className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 font-medium">
                {category}: {products.filter(p => p.category === category).length}
              </span>
            ))}
          </div>
        </div>

        {/* Add Product Line Form */}
        <div className="bg-stone-50/60 dark:bg-stone-950/40 p-4 rounded-xl border border-stone-150 dark:border-stone-800 grid grid-cols-1 md:grid-cols-8 gap-3 items-end mb-6 text-xs">
          <div className="md:col-span-2">
            <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Corte / Complemento</label>
            <input
              type="text"
              value={newProd.name}
              onChange={e => setNewProd({ ...newProd, name: e.target.value })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white"
              placeholder="Ex: Picanha Angus Selecionada"
            />
          </div>
          <div>
            <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Categoria</label>
            <select
              value={newProd.category}
              onChange={e => setNewProd({ ...newProd, category: e.target.value })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white"
            >
              <option value="Carnes Nobres">Carnes Nobres</option>
              <option value="Carnes de Osso">Carnes de Osso</option>
              <option value="Hambúrgueres">Hambúrgueres</option>
              <option value="Embutidos">Embutidos</option>
              <option value="Dry aged">Dry aged</option>
              <option value="Queijos">Queijos</option>
              <option value="Temperos">Temperos</option>
              <option value="Bebidas">Bebidas</option>
              <option value="Acessórios">Acessórios</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Fornecedor</label>
            <input
              type="text"
              value={newProd.provider}
              onChange={e => setNewProd({ ...newProd, provider: e.target.value })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Preço Compra (R$)</label>
            <input
              type="number"
              value={newProd.purchasePrice}
              onChange={e => setNewProd({ ...newProd, purchasePrice: parseFloat(e.target.value) || 0 })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Perda (%)</label>
            <input
              type="number"
              max="99"
              value={newProd.lossPercent}
              onChange={e => setNewProd({ ...newProd, lossPercent: parseFloat(e.target.value) || 0 })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Peso (kg)</label>
            <input
              type="number"
              step="0.01"
              value={newProd.weight}
              onChange={e => setNewProd({ ...newProd, weight: parseFloat(e.target.value) || 0 })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] text-stone-500 font-bold uppercase mb-1">Preço Venda (R$)</label>
            <input
              type="number"
              value={newProd.salePrice}
              onChange={e => setNewProd({ ...newProd, salePrice: parseFloat(e.target.value) || 0 })}
              className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded p-1.5 text-stone-950 dark:text-white font-mono"
            />
          </div>
          <div className="md:col-span-8 flex justify-end">
            <button
              onClick={handleAddProduct}
              className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Cadastrar Produto
            </button>
          </div>
        </div>

        {/* Products Grid Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-stone-600 dark:text-stone-400 border-collapse">
            <thead>
              <tr className="border-b border-stone-150 dark:border-stone-800 text-stone-400 font-semibold uppercase tracking-wider">
                <th className="py-2.5">Corte / Produto</th>
                <th className="py-2.5">Fornecedor</th>
                <th className="py-2.5 w-24">Compra (R$)</th>
                <th className="py-2.5 w-20">Perda (%)</th>
                <th className="py-2.5 w-20">Peso (kg)</th>
                <th className="py-2.5 w-24">Custo Real (R$)</th>
                <th className="py-2.5 w-24">Venda (R$)</th>
                <th className="py-2.5 text-center w-20">Markup</th>
                <th className="py-2.5 text-center w-20">Margem (%)</th>
                <th className="py-2.5 text-right">Lucro Unitário</th>
                <th className="py-2.5 text-center w-12">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-850">
              {products.map((p) => {
                const lossFactor = 1 - (p.lossPercent / 100);
                const costPerKg = lossFactor > 0 ? p.purchasePrice / lossFactor : p.purchasePrice;
                const unitCost = costPerKg * p.weight;
                
                return (
                  <tr key={p.id} className="hover:bg-stone-50/50 dark:hover:bg-stone-950/40">
                    <td className="py-3">
                      <input
                        type="text"
                        value={p.name}
                        onChange={e => handleFieldChange(p.id, 'name', e.target.value)}
                        className="bg-transparent border-b border-transparent hover:border-stone-250 focus:border-amber-500 font-bold text-stone-900 dark:text-white px-0.5 focus:outline-none focus:ring-0 w-full"
                      />
                      <span className="block text-[10px] text-stone-400">{p.category}</span>
                    </td>
                    <td className="py-3">
                      <input
                        type="text"
                        value={p.provider}
                        onChange={e => handleFieldChange(p.id, 'provider', e.target.value)}
                        className="bg-transparent border-b border-transparent hover:border-stone-250 focus:border-amber-500 px-0.5 focus:outline-none focus:ring-0 w-full"
                      />
                    </td>
                    <td className="py-3 font-mono">
                      <input
                        type="number"
                        value={p.purchasePrice}
                        onChange={e => handleFieldChange(p.id, 'purchasePrice', parseFloat(e.target.value) || 0)}
                        className="bg-transparent border-b border-transparent hover:border-stone-250 focus:border-amber-500 px-0.5 focus:outline-none focus:ring-0 w-full font-mono text-stone-900 dark:text-white"
                      />
                    </td>
                    <td className="py-3 font-mono">
                      <input
                        type="number"
                        value={p.lossPercent}
                        onChange={e => handleFieldChange(p.id, 'lossPercent', parseFloat(e.target.value) || 0)}
                        className="bg-transparent border-b border-transparent hover:border-stone-250 focus:border-amber-500 px-0.5 focus:outline-none focus:ring-0 w-16 font-mono"
                      />
                    </td>
                    <td className="py-3 font-mono">
                      <input
                        type="number"
                        step="0.01"
                        value={p.weight}
                        onChange={e => handleFieldChange(p.id, 'weight', parseFloat(e.target.value) || 0)}
                        className="bg-transparent border-b border-transparent hover:border-stone-250 focus:border-amber-500 px-0.5 focus:outline-none focus:ring-0 w-16 font-mono"
                      />
                    </td>
                    <td className="py-3 font-mono text-stone-400">
                      R$ {unitCost.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 font-mono">
                      <input
                        type="number"
                        value={p.salePrice}
                        onChange={e => handleFieldChange(p.id, 'salePrice', parseFloat(e.target.value) || 0)}
                        className="bg-transparent border-b border-transparent hover:border-stone-250 focus:border-amber-500 px-0.5 focus:outline-none focus:ring-0 w-full font-mono font-semibold text-stone-950 dark:text-white"
                      />
                    </td>
                    <td className="py-3 text-center font-mono font-medium text-amber-600 dark:text-amber-400">
                      {p.markup.toFixed(2)}x
                    </td>
                    <td className="py-3 text-center font-mono font-medium text-emerald-600 dark:text-emerald-400">
                      {p.margin.toFixed(1)}%
                    </td>
                    <td className="py-3 text-right font-mono font-bold text-stone-900 dark:text-white">
                      R$ {p.unitProfit.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 text-center">
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        className="p-1 hover:text-red-500 transition-colors"
                        title="Remover Item"
                      >
                        <Trash className="w-4 h-4 cursor-pointer" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
