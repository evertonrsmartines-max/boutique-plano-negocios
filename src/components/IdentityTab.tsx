/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { BusinessIdentity } from '../types';
import { Shield, Target, Award, Eye, MapPin, Users, Scaling, Upload, Image as ImageIcon, FileText } from 'lucide-react';

interface IdentityTabProps {
  identity: BusinessIdentity;
  onChange: (updated: Partial<BusinessIdentity>) => void;
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>, type: string) => void;
  files: Array<{ name: string; type: string; size: number; uploadedAt: string }>;
}

export default function IdentityTab({ identity, onChange, onFileUpload, files }: IdentityTabProps) {
  const logoInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({ [name]: value });
  };

  const handleNumChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange({ [name]: parseFloat(value) || 0 });
  };

  return (
    <div className="space-y-6" id="identity-tab-container">
      {/* Top Banner and Brand Logo Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-r from-stone-900 to-stone-800 text-white rounded-2xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-amber-400">Identidade de Boutique Premium</h2>
            <p className="text-stone-300 mt-2 text-sm max-w-xl">
              Defina o posicionamento estratégico, manifesto de marca e objetivos de mercado para a sua boutique de carnes nobres na região de Jundiaí-SP.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-stone-700 text-center">
            <div className="p-2">
              <span className="text-xl font-bold text-amber-500">{identity.area} m²</span>
              <p className="text-xs text-stone-400 mt-1">Área da Loja</p>
            </div>
            <div className="p-2">
              <span className="text-xl font-bold text-amber-500">{identity.employeeCount}</span>
              <p className="text-xs text-stone-400 mt-1">Funcionários</p>
            </div>
            <div className="p-2 col-span-1">
              <span className="text-xl font-bold text-amber-500">Premium</span>
              <p className="text-xs text-stone-400 mt-1">Posicionamento</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 flex flex-col items-center justify-center text-center relative group">
          <input
            type="file"
            ref={logoInputRef}
            onChange={(e) => onFileUpload(e, 'logo')}
            accept="image/*"
            className="hidden"
            id="brand-logo-uploader"
          />
          <h3 className="text-sm font-semibold text-stone-500 dark:text-stone-400 mb-4 uppercase tracking-wider">Logomarca Oficial</h3>
          
          {identity.logo ? (
            <div className="relative w-40 h-40 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 flex items-center justify-center">
              <img src={identity.logo} alt="Logo" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
              <button
                onClick={() => logoInputRef.current?.click()}
                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium cursor-pointer"
              >
                Trocar Logo
              </button>
            </div>
          ) : (
            <button
              onClick={() => logoInputRef.current?.click()}
              className="w-40 h-40 rounded-xl border-2 border-dashed border-stone-300 dark:border-stone-700 hover:border-amber-500 transition-colors flex flex-col items-center justify-center gap-2 text-stone-400 dark:text-stone-600 cursor-pointer bg-stone-50 dark:bg-stone-950/60"
            >
              <Upload className="w-8 h-8" />
              <span className="text-xs">Enviar Logotipo</span>
            </button>
          )}
          <p className="text-xs text-stone-400 mt-3">Suporta formatos PNG, JPG e GIF.</p>
        </div>
      </div>

      {/* Basic Inputs Grid */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <h3 className="text-lg font-bold text-stone-900 dark:text-white border-b border-stone-100 dark:border-stone-800 pb-3 mb-4">Informações Básicas</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase mb-2">Razão Social / Nome de Exibição</label>
            <input
              type="text"
              name="name"
              value={identity.name}
              onChange={handleTextChange}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg py-2 px-3 text-stone-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              id="input-identity-name"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase mb-2">Área Comercial (m²)</label>
            <div className="relative">
              <input
                type="number"
                name="area"
                value={identity.area}
                onChange={handleNumChange}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg py-2 pl-3 pr-8 text-stone-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                id="input-identity-area"
              />
              <span className="absolute right-3 top-2.5 text-stone-400 text-xs">m²</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase mb-2">Quadro de Funcionários</label>
            <div className="relative">
              <input
                type="number"
                name="employeeCount"
                value={identity.employeeCount}
                onChange={handleNumChange}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg py-2 pl-3 pr-8 text-stone-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
                id="input-identity-employees"
              />
              <Users className="absolute right-3 top-2.5 w-4 h-4 text-stone-400" />
            </div>
          </div>
          
          <div className="md:col-span-4">
            <label className="block text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase mb-2">Localização Estratégica em Jundiaí-SP</label>
            <div className="relative">
              <input
                type="text"
                name="location"
                value={identity.location}
                onChange={handleTextChange}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg py-2 pl-10 pr-4 text-stone-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                id="input-identity-location"
              />
              <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-amber-500" />
            </div>
            <p className="text-xs text-stone-400 mt-1">Insira o endereço exato para cruzamento com leis de zoneamento e licenças locais.</p>
          </div>
        </div>
      </div>

      {/* Visionary Directives (Mission, Vision, Values, Objectives) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-bold text-stone-900 dark:text-white">Diretrizes de Negócio</h3>
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase mb-1">Missão da Empresa</label>
            <textarea
              name="mission"
              value={identity.mission}
              onChange={handleTextChange}
              rows={3}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg p-3 text-stone-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              id="identity-mission-textarea"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase mb-1">Visão Organizacional</label>
            <textarea
              name="vision"
              value={identity.vision}
              onChange={handleTextChange}
              rows={3}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg p-3 text-stone-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              id="identity-vision-textarea"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-bold text-stone-900 dark:text-white">Valores e Metas</h3>
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase mb-1">Valores e Ética Comercial</label>
            <textarea
              name="values"
              value={identity.values}
              onChange={handleTextChange}
              rows={3}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg p-3 text-stone-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              id="identity-values-textarea"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase mb-1">Objetivos Globais do Plano</label>
            <textarea
              name="objectives"
              value={identity.objectives}
              onChange={handleTextChange}
              rows={3}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg p-3 text-stone-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              id="identity-objectives-textarea"
            />
          </div>
        </div>
      </div>

      {/* Target Audience & Differentiators */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-bold text-stone-900 dark:text-white">Posicionamento de Mercado</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase mb-2">Público-alvo Almejado</label>
            <textarea
              name="targetPublic"
              value={identity.targetPublic}
              onChange={handleTextChange}
              rows={4}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg p-3 text-stone-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              id="identity-targetPublic-textarea"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase mb-2">Diferenciais Competitivos da Loja</label>
            <textarea
              name="differentiators"
              value={identity.differentiators}
              onChange={handleTextChange}
              rows={4}
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg p-3 text-stone-950 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              id="identity-differentiators-textarea"
            />
          </div>
        </div>
      </div>

      {/* Uploaded Documents List Section */}
      <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-bold text-stone-900 dark:text-white">Fotos e Anexos de Implantação</h3>
          </div>
          <button
            onClick={() => docInputRef.current?.click()}
            className="flex items-center gap-1 bg-amber-500 text-stone-950 hover:bg-amber-600 font-semibold px-4 py-2 rounded-lg text-xs leading-none transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            Carregar Anexo
          </button>
          <input
            type="file"
            ref={docInputRef}
            onChange={(e) => onFileUpload(e, 'doc')}
            className="hidden"
            id="doc-file-uploader"
            multiple
          />
        </div>

        {files.length === 0 ? (
          <div className="text-center py-8 text-stone-400 dark:text-stone-600 text-xs">
            Nenhum documento ou imagem foi anexado ao projeto ainda.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {files.map((file, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-stone-50 dark:bg-stone-950 border border-stone-150 dark:border-stone-800 rounded-xl">
                <div className="p-2 bg-amber-100 dark:bg-amber-950/40 text-amber-600 rounded-lg">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-stone-900 dark:text-white truncate">{file.name}</p>
                  <p className="text-[10px] text-stone-400 font-mono mt-0.5">
                    {(file.size / 1024).toFixed(1)} KB • {new Date(file.uploadedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
