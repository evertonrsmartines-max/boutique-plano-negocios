/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import { 
  defaultIdentity, defaultCompetitors, defaultSwot, defaultBcg, defaultCanvas,
  defaultProducts, defaultInvestments, defaultFixedCosts, defaultFinancing,
  defaultGanttTasks, defaultLegals, defaultPops, defaultRHEmployees,
  defaultMarketingGoals, defaultPlanActions 
} from './data/defaultData';

import { 
  BusinessIdentity, Competitor, SWOT, BCGItem, BusinessCanvas, ProductItem, 
  InvestmentItem, FixedCostItem, Financing, GanttTask, LegalItem, POPItem, 
  RHEmployee, MarketingGoal, PlanAction5W2H, AIAnalysisResult, SalesSimulator 
} from './types';

// Importing Tab Components
import IdentityTab from './components/IdentityTab';
import MarketTab from './components/MarketTab';
import ProductsTab from './components/ProductsTab';
import PricingTab from './components/PricingTab';
import SalesTab from './components/Tabs/SalesTab';
import InvestmentsTab from './components/Tabs/InvestmentsTab';
import CostsTab from './components/Tabs/CostsTab';
import FinancingTab from './components/Tabs/FinancingTab';
import CashFlowTab from './components/Tabs/CashFlowTab';
import FinancialTab from './components/Tabs/FinancialTab';
import ChronogramTab from './components/Tabs/ChronogramTab';
import SanitaryTab from './components/Tabs/SanitaryTab';
import MarketingTab from './components/Tabs/MarketingTab';
import OperationTab from './components/Tabs/OperationTab';

import { 
  Moon, Sun, Landmark, Sparkles, Download, Upload, FileSpreadsheet, Printer, 
  RotateCcw, FileText, ChevronRight, Menu, X, ShieldAlert, BadgeInfo, CheckSquare, Compass, Award, Percent, CalendarCheck
} from 'lucide-react';

const STORAGE_KEY = 'meat_boutique_business_plan';

export default function App() {
  // State initialization
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('identity');

  // Core Data States
  const [identity, setIdentity] = useState<BusinessIdentity>(defaultIdentity);
  const [competitors, setCompetitors] = useState<Competitor[]>(defaultCompetitors);
  const [swot, setSwot] = useState<SWOT>(defaultSwot);
  const [bcg, setBcg] = useState<BCGItem[]>(defaultBcg);
  const [canvas, setCanvas] = useState<BusinessCanvas>(defaultCanvas);
  const [products, setProducts] = useState<ProductItem[]>(defaultProducts);
  const [investments, setInvestments] = useState<InvestmentItem[]>(defaultInvestments);
  const [fixedCosts, setFixedCosts] = useState<FixedCostItem[]>(defaultFixedCosts);
  const [financing, setFinancing] = useState<Financing>(defaultFinancing);
  const [ganttTasks, setGanttTasks] = useState<GanttTask[]>(defaultGanttTasks);
  const [legals, setLegals] = useState<LegalItem[]>(defaultLegals);
  const [pops, setPops] = useState<POPItem[]>(defaultPops);
  const [employees, setEmployees] = useState<RHEmployee[]>(defaultRHEmployees);
  const [marketingGoals, setMarketingGoals] = useState<MarketingGoal[]>(defaultMarketingGoals);
  const [planActions, setPlanActions] = useState<PlanAction5W2H[]>(defaultPlanActions);

  // Files upload state
  const [files, setFiles] = useState<Array<{ name: string; type: string; size: number; uploadedAt: string; data?: string }>>([]);

  // Sales Simulator State
  const [salesSimulator, setSalesSimulator] = useState<SalesSimulator>({
    ticketMean: 120,
    transactionsPerMonth: 1500,
    scenario: 'moderado'
  });

  // ESG Social Responsability Checkbox State (Tab 19)
  const [esgActions, setEsgActions] = useState<{ id: string; label: string; done: boolean }[]>([
    { id: 'esg1', label: 'Contrato homologado e destinação com engrenadora ecológica local de gordura sebosa e ossos', done: true },
    { id: 'esg2', label: 'Climatização com selo de eficiência Procel classe A de baixo consumo para as câmaras frias', done: true },
    { id: 'esg3', label: 'Substituição integral de sacolas plásticas por embalagens de papel kraft reciclado biodegradável', done: true },
    { id: 'esg4', label: 'Uso de lâmpadas LED frias de alto rendimento e iluminação solar projetada nas vitrines', done: false },
    { id: 'esg5', label: 'Treinamento de racionalização de água para a rotina de higienização do chão de manipulação', done: false },
    { id: 'esg6', label: 'Estratégia de compra de matrizes bovinas de frigoríficos que atestam ausência de desmatamento', done: false }
  ]);

  // AI Diagnostic states
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Auto-Save notification
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error'>('saved');

  // Load from local storage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.identity) setIdentity(parsed.identity);
        if (parsed.competitors) setCompetitors(parsed.competitors);
        if (parsed.swot) setSwot(parsed.swot);
        if (parsed.bcg) setBcg(parsed.bcg);
        if (parsed.canvas) setCanvas(parsed.canvas);
        if (parsed.products) setProducts(parsed.products);
        if (parsed.investments) setInvestments(parsed.investments);
        if (parsed.fixedCosts) setFixedCosts(parsed.fixedCosts);
        if (parsed.financing) setFinancing(parsed.financing);
        if (parsed.ganttTasks) setGanttTasks(parsed.ganttTasks);
        if (parsed.legals) setLegals(parsed.legals);
        if (parsed.pops) setPops(parsed.pops);
        if (parsed.employees) setEmployees(parsed.employees);
        if (parsed.marketingGoals) setMarketingGoals(parsed.marketingGoals);
        if (parsed.planActions) setPlanActions(parsed.planActions);
        if (parsed.esgActions) setEsgActions(parsed.esgActions);
        if (parsed.files) setFiles(parsed.files);
        if (parsed.salesSimulator) setSalesSimulator(parsed.salesSimulator);
      }
    } catch (e) {
      console.error("Erro ao ler LocalStorage", e);
    }
  }, []);

  // Save to local storage triggers on state modifications
  useEffect(() => {
    setSaveStatus('saving');
    const timer = setTimeout(() => {
      try {
        const dataToSave = {
          identity, competitors, swot, bcg, canvas, products, investments, 
          fixedCosts, financing, ganttTasks, legals, pops, employees, 
          marketingGoals, planActions, esgActions, files, salesSimulator
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
        setSaveStatus('saved');
      } catch (e) {
        setSaveStatus('error');
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [
    identity, competitors, swot, bcg, canvas, products, investments, 
    fixedCosts, financing, ganttTasks, legals, pops, employees, 
    marketingGoals, planActions, esgActions, files, salesSimulator
  ]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const fileList = event.target.files;
    if (!fileList || fileList.length === 0) return;

    for (let i = 0; i < fileList.length; i++) {
      const file = fileList.item(i);
      if (!file) continue;

      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        if (type === 'logo') {
          setIdentity(prev => ({ ...prev, logo: base64 }));
        } else {
          const newFile = {
            id: 'file_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
            name: file.name,
            type: file.type,
            size: file.size,
            uploadedAt: new Date().toISOString(),
            data: base64
          };
          setFiles(prev => [...prev, newFile]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Dark skin toggle
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Reset to default presets
  const handleReset = () => {
    if (window.confirm("Deseja realmente redefinir o plano de negócios para os valores padrões de mercado?")) {
      setIdentity(defaultIdentity);
      setCompetitors(defaultCompetitors);
      setSwot(defaultSwot);
      setBcg(defaultBcg);
      setCanvas(defaultCanvas);
      setProducts(defaultProducts);
      setInvestments(defaultInvestments);
      setFixedCosts(defaultFixedCosts);
      setFinancing(defaultFinancing);
      setGanttTasks(defaultGanttTasks);
      setLegals(defaultLegals);
      setPops(defaultPops);
      setEmployees(defaultRHEmployees);
      setMarketingGoals(defaultMarketingGoals);
      setPlanActions(defaultPlanActions);
      setAiAnalysis(null);
    }
  };

  // Import JSON Backup
  const handleImportJSON = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string);
        if (parsed.identity) setIdentity(parsed.identity);
        if (parsed.competitors) setCompetitors(parsed.competitors);
        if (parsed.swot) setSwot(parsed.swot);
        if (parsed.bcg) setBcg(parsed.bcg);
        if (parsed.canvas) setCanvas(parsed.canvas);
        if (parsed.products) setProducts(parsed.products);
        if (parsed.investments) setInvestments(parsed.investments);
        if (parsed.fixedCosts) setFixedCosts(parsed.fixedCosts);
        if (parsed.financing) setFinancing(parsed.financing);
        if (parsed.ganttTasks) setGanttTasks(parsed.ganttTasks);
        if (parsed.legals) setLegals(parsed.legals);
        if (parsed.pops) setPops(parsed.pops);
        if (parsed.employees) setEmployees(parsed.employees);
        if (parsed.marketingGoals) setMarketingGoals(parsed.marketingGoals);
        if (parsed.planActions) setPlanActions(parsed.planActions);
        if (parsed.esgActions) setEsgActions(parsed.esgActions);
        alert("Plano de Negócios restaurado com sucesso!");
      } catch (err) {
        alert("Erro ao ler o arquivo JSON. Certifique-se de que é um backup válido.");
      }
    };
    reader.readAsText(file);
  };

  // Export JSON Backup file
  const handleExportJSON = () => {
    const dataToSave = {
      identity, competitors, swot, bcg, canvas, products, investments, 
      fixedCosts, financing, ganttTasks, legals, pops, employees, 
      marketingGoals, planActions, esgActions, files, salesSimulator
    };
    const blob = new Blob([JSON.stringify(dataToSave, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${identity.name.replace(/\s+/g, "_")}_Plano_De_Negocios_Backup.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Export SheetJS Excel workbook
  const handleExportExcel = () => {
    const wb = XLSX.utils.book_new();

    // 1. Identity Worksheet
    const identityRows = [
      ["Campo de Negócio", "Valor Detalhado"],
      ["Nome Fantasia", identity.name],
      ["Missão", identity.mission],
      ["Visão", identity.vision],
      ["Valores", identity.values],
      ["Objetivos Estratégicos", identity.objectives],
      ["Público Alvo", identity.targetPublic],
      ["Diferenciais Competitivos", identity.differentiators],
      ["Localização Física Jundiaí", identity.location],
      ["Área da Loja (m²)", identity.area],
      ["Colaboradores Previstos", identity.employeeCount]
    ];
    const wsIdentity = XLSX.utils.aoa_to_sheet(identityRows);
    XLSX.utils.book_append_sheet(wb, wsIdentity, "Identidade Corporativa");

    // 2. Products Mix Worksheet
    const productsRows = products.map(p => ({
      "Produto/Corte": p.name,
      "Categoria": p.category,
      "Fornecedor": p.provider,
      "Preço de Compra (R$)": p.purchasePrice,
      "Margem de Perda (%)": p.lossPercent,
      "Peso Unitário (kg)": p.weight,
      "Preço de Venda (R$)": p.salePrice,
      "Markup": p.markup,
      "Margem Brutal (%)": p.margin,
      "Lucro Unitário Líquido (R$)": p.unitProfit
    }));
    const wsProducts = XLSX.utils.json_to_sheet(productsRows);
    XLSX.utils.book_append_sheet(wb, wsProducts, "Mix de Produtos");

    // 3. Investments budget
    const investmentsRows = investments.map(i => ({
      "Especificação do Ativo": i.name,
      "Categoria": i.category,
      "Quantidade": i.quantity,
      "Custo Unitário (R$)": i.value,
      "Subtotal Líquido (R$)": i.quantity * i.value
    }));
    const wsInvestments = XLSX.utils.json_to_sheet(investmentsRows);
    XLSX.utils.book_append_sheet(wb, wsInvestments, "Investimento em Ativos");

    // 4. Fixed operational monthly costs
    const costsRows = fixedCosts.map(fc => ({
      "Lançamento Operacional": fc.name,
      "Valor Mensual Recorrente (R$)": fc.value
    }));
    const wsCosts = XLSX.utils.json_to_sheet(costsRows);
    XLSX.utils.book_append_sheet(wb, wsCosts, "Custos Fixos Mensais");

    XLSX.writeFile(wb, `${identity.name.replace(/\s+/g, "_")}_Sebrae_Model.xlsx`);
  };

  // Perform AI diagnostics with server-side proxy
  const handleAIDiagnosis = async () => {
    setAiLoading(true);
    setAiError(null);
    try {
      const metrics = {
        totalInvestment: investments.reduce((acc, i) => acc + (i.quantity * i.value), 0),
        workingCapital: investments.find(i => i.category === 'Capital de Giro')?.value || 50000,
        monthlyRevenue: products.reduce((acc, p) => acc + p.salePrice * p.weight * 10, 0), // simulated standard volume
        netProfit: products.reduce((acc, p) => acc + p.unitProfit * 10, 0) - fixedCosts.reduce((acc, fc) => acc + fc.value, 0),
        marginPercent: 35,
        paybackMonths: 24,
        roiPercent: 18,
        breakEvenPoint: 150000,
        averageMarkup: 1.8,
        averageTicket: 120
      };

      const response = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identity,
          swot,
          products,
          investments,
          fixedCosts,
          metrics
        })
      });

      if (!response.ok) {
        throw new Error("Erro na rota de inteligência.");
      }

      const result = await response.json();
      if (result.success && result.data) {
        setAiAnalysis(result.data);
      } else {
        throw new Error(result.error || "Ocorreu um erro no diagnóstico.");
      }
    } catch (e: any) {
      setAiError(e.message || "Erro de conexão com o servidor de IA.");
    } finally {
      setAiLoading(false);
    }
  };

  // Toggle ESG checkbox
  const toggleEsg = (id: string) => {
    setEsgActions(esgActions.map(act => act.id === id ? { ...act, done: !act.done } : act));
  };

  // 60m cash flow simulation references
  const computedTotalInvestment = investments.reduce((acc, i) => acc + (i.quantity * i.value), 0);
  const averageTicketValue = salesSimulator.ticketMean;
  const standardTransactionsCount = salesSimulator.transactionsPerMonth;
  const scenarioMultiplier = salesSimulator.scenario === 'pessimista' ? 0.75 : salesSimulator.scenario === 'otimista' ? 1.25 : 1.0;
  const computedMonthlyRevenue = averageTicketValue * standardTransactionsCount * scenarioMultiplier;

  // Sidebar elements configuration
  const menuCategories = [
    {
      name: "1. Estratégico & Identidade",
      items: [
        { id: "identity", label: "Identidade do Negócio", badge: "Sebrae" },
        { id: "market", label: "Pesquisa de Mercado", badge: "Jundiaí" },
        { id: "canvas", label: "Business Model Canvas", badge: "Quadro" },
        { id: "swot", label: "Análise SWOT Premium", badge: "F.O.F.A" }
      ]
    },
    {
      name: "2. Comercial & Precificação",
      items: [
        { id: "products", label: "Mix de Produtos", badge: "Menu" },
        { id: "pricing", label: "Calculadora de Preço", badge: "Toalete" },
        { id: "sales", label: "Cenários de Venda", badge: "Simular" },
        { id: "marketing", label: "Plano de Marketing", badge: "Campanha" },
        { id: "funnel", label: "Funil de Vendas", badge: "CAC" }
      ]
    },
    {
      name: "3. Financeiro & Fluxos",
      items: [
        { id: "investments", label: "Ativos e Investimentos", badge: "Capital" },
        { id: "costs", label: "Custos Fixos de Loja", badge: "Folha" },
        { id: "cashflow", label: "Fluxo de Caixa 60m", badge: "Análise" },
        { id: "indicators", label: "Indicadores de Viabilidade", badge: "VPL/TIR" },
        { id: "financing", label: "Amortização de Loans", badge: "SAC/Price" }
      ]
    },
    {
      name: "4. Operacional & Regulamentação",
      items: [
        { id: "chronogram", label: "Cronograma Gantt", badge: "Dias" },
        { id: "5w2h_action", label: "Plano de Ação 5W2H", badge: "SEBRAE" },
        { id: "sanitary", label: "Manual e Alvarás COVISA", badge: "ANVISA" },
        { id: "pops", label: "Procedimentos POPs RDC", badge: "Fichas" },
        { id: "operational", label: "Quadro Operacional", badge: "Turnos" },
        { id: "organograma", label: "Organograma Cárneo", badge: "Postos" },
        { id: "salaries", label: "Cargos e Salários", badge: "Sindicato" },
        { id: "social", label: "Sustentabilidade (esg)", badge: "Eco" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col font-sans transition-colors duration-250">
      
      {/* 1. TOP HEADER STATUS BAR */}
      <header className="bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-850 h-14 px-4 flex items-center justify-between sticky top-0 z-40 shadow-sm print:hidden">
        
        {/* Brand details */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 hover:bg-stone-100 dark:hover:bg-stone-800 rounded transition-colors"
          >
            <Menu className="w-5 h-5 text-stone-600 dark:text-stone-300" />
          </button>
          <div className="logo-section">
            <h1 className="text-sm font-black uppercase text-stone-900 dark:text-amber-500 tracking-wider"> Meat ERP Suite </h1>
            <p className="text-[10px] text-stone-400 font-serif leading-4 hidden sm:block">Plano de Negócio Premium — Jundiaí-SP</p>
          </div>
        </div>

        {/* Global Action operations buttons */}
        <div className="flex items-center gap-2">
          
          {/* Save Status badge */}
          <div className="hidden md:flex items-center gap-1.5 px-2 py-1 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-md text-[10px] font-mono text-stone-500">
            <span className={`w-1.5 h-1.5 rounded-full ${saveStatus === 'saved' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`}></span>
            <span>{saveStatus === 'saved' ? 'Plano Salvo em LocalStorage' : 'Fazendo checkpoint...'}</span>
          </div>

          {/* New Project button */}
          <button 
            onClick={handleReset}
            className="p-2 bg-stone-50 hover:bg-red-50 hover:text-red-650 dark:bg-stone-950 text-stone-600 dark:text-stone-350 border border-stone-200 dark:border-stone-800 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
            title="Iniciar Novo Projeto do zero"
            id="btn-reset-project"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Novo Projeto</span>
          </button>

          {/* Export Excel button */}
          <button
            onClick={handleExportExcel}
            className="p-2 bg-stone-50 hover:bg-amber-500 hover:text-stone-950 dark:bg-stone-900 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
            title="Exportar tabelas para Excel"
            id="btn-export-excel"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Planilha Excel</span>
          </button>

          {/* Backup controllers JSON */}
          <button
            onClick={handleExportJSON}
            className="p-2 bg-stone-50 hover:bg-stone-100 dark:bg-stone-900 dark:hover:bg-stone-850 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
            title="Fazer Download do Backup JSON"
            id="btn-export-json"
          >
            <Download className="w-3.5 h-3.5" />
          </button>

          <label className="p-2 bg-stone-50 hover:bg-stone-100 dark:bg-stone-900 dark:hover:bg-stone-850 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer" title="Importar Backup JSON">
            <Upload className="w-3.5 h-3.5" />
            <input 
              type="file" 
              accept=".json" 
              onChange={handleImportJSON} 
              className="hidden" 
            />
          </label>

          {/* Trigger Print screen */}
          <button
            onClick={() => window.print()}
            className="p-2 bg-amber-500 hover:bg-amber-600 text-stone-950 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
            title="Visualização e impressão do plano completo de negócios"
            id="btn-print-plan"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Imprimir PDF</span>
          </button>

          <span className="w-px h-5 bg-stone-200 dark:bg-stone-850 mx-1"></span>

          {/* Theme switcher */}
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="p-2 bg-stone-50 dark:bg-stone-900 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 rounded-lg transition-all"
            id="theme-toggler"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

        </div>
      </header>

      {/* 2. MAIN LAYOUT SHELL */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* SIDE MENU BAR - Toggleable */}
        {sidebarOpen && (
          <aside className="w-72 bg-white dark:bg-stone-900 border-r border-stone-105 dark:border-stone-850 flex flex-col justify-between shrink-0 overflow-y-auto print:hidden">
            <div className="p-4 space-y-6">
              
              {/* Business Overview state */}
              <div className="bg-stone-50 dark:bg-stone-950/40 p-3.5 rounded-lg border border-stone-200 dark:border-stone-800 space-y-1.5 text-xs">
                <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest block">Loja Selecionada:</span>
                <span className="font-extrabold text-stone-900 dark:text-white block">{identity.name || "Boutique de Carnes"}</span>
                <span className="text-[10.5px] text-stone-400 block">{identity.location || "Jundiaí - SP"}</span>
              </div>

              {/* Loop Category list */}
              {menuCategories.map((category) => (
                <div key={category.name} className="space-y-1">
                  <h3 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest px-2">{category.name}</h3>
                  <div className="space-y-0.5">
                    {category.items.map((item) => {
                      // Mapping visual tab matches to actual subtabs
                      const isSelected = activeTab === item.id;
                      
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActiveTab(item.id);
                            if (window.innerWidth < 1024) setSidebarOpen(false); // Auto close menu on mobile
                          }}
                          className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-amber-500 text-stone-950 font-black shadow-sm' 
                              : 'text-stone-550 dark:text-stone-400 hover:bg-stone-105 dark:hover:bg-stone-850'
                          }`}
                        >
                          <span className="truncate pr-1">{item.label}</span>
                          <span className={`text-[9px] uppercase px-1 py-0.5 rounded font-mono ${isSelected ? 'bg-white/20 text-stone-950' : 'bg-stone-100 dark:bg-stone-950 text-stone-450'}`}>{item.badge}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="pt-2">
                {/* Special AI Evaluation Action Trigger */}
                <button
                  onClick={() => {
                    setActiveTab('ai_report');
                    handleAIDiagnosis();
                  }}
                  className="w-full py-2.5 px-4 bg-stone-900 hover:bg-stone-950 border border-stone-800 rounded-xl text-xs font-bold text-amber-500 flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow"
                >
                  <Sparkles className="w-4 h-4 animate-pulse" /> Diagnosticar via IA
                </button>
              </div>

            </div>

            {/* Micro Credit stamp */}
            <div className="p-4 border-t border-stone-100 dark:border-stone-850 text-center">
              <span className="text-[10px] text-stone-400 font-mono tracking-wider">Homologação SEBRAE SP © 2026</span>
            </div>
          </aside>
        )}

        {/* 3. COOP DETAIL WORKSPACE CONTAINER */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6 print:p-0 print:overflow-visible">
          
          {/* Dynamic Render Tab Segment */}
          <div className="tab-render-wrapper">
            {activeTab === 'identity' && (
              <IdentityTab 
                identity={identity} 
                onChange={(updated) => setIdentity(prev => ({ ...prev, ...updated }))} 
                onFileUpload={handleFileUpload}
                files={files}
              />
            )}

            {activeTab === 'chronogram' && (
              <ChronogramTab 
                tasks={ganttTasks} 
                planActions={planActions}
                onTasksChange={setGanttTasks}
                onActionsChange={setPlanActions}
              />
            )}

            {activeTab === 'market' && (
              <MarketTab 
                competitors={competitors}
                swot={swot}
                bcg={bcg}
                canvas={canvas}
                onCompetitorsChange={setCompetitors}
                onSwotChange={setSwot}
                onBcgChange={setBcg}
                onCanvasChange={(partial) => setCanvas({ ...canvas, ...partial })}
              />
            )}

            {activeTab === 'products' && (
              <ProductsTab 
                products={products} 
                onChange={setProducts} 
              />
            )}

            {activeTab === 'pricing' && (
              <PricingTab />
            )}

            {activeTab === 'sales' && (
              <SalesTab 
                simulator={salesSimulator}
                products={products}
                fixedCosts={fixedCosts}
                onChange={(updated) => setSalesSimulator(prev => ({ ...prev, ...updated }))}
              />
            )}

            {activeTab === 'investments' && (
              <InvestmentsTab 
                investments={investments} 
                onChange={setInvestments} 
              />
            )}

            {activeTab === 'costs' && (
              <CostsTab 
                fixedCosts={fixedCosts} 
                onChange={setFixedCosts} 
              />
            )}

            {activeTab === 'cashflow' && (
              <CashFlowTab 
                products={products}
                fixedCosts={fixedCosts}
                financing={financing}
                totalInvestment={computedTotalInvestment}
                monthlyRevenue={computedMonthlyRevenue}
                scenario={salesSimulator.scenario}
              />
            )}

            {activeTab === 'indicators' && (
              <FinancialTab 
                products={products}
                fixedCosts={fixedCosts}
                financing={financing}
                totalInvestment={computedTotalInvestment}
                monthlyRevenue={computedMonthlyRevenue}
                scenario={salesSimulator.scenario}
              />
            )}

            {activeTab === 'financing' && (
              <FinancingTab 
                financing={financing} 
                onChange={setFinancing} 
              />
            )}

            {activeTab === 'sanitary' && (
              <SanitaryTab 
                legals={legals} 
                pops={pops}
                onLegalsChange={setLegals}
                onPopsChange={setPops}
              />
            )}

            {activeTab === 'pops' && (
              <SanitaryTab 
                legals={legals} 
                pops={pops}
                onLegalsChange={setLegals}
                onPopsChange={setPops}
              />
            )}

            {activeTab === 'marketing' && (
              <MarketingTab 
                goals={marketingGoals} 
                onChange={setMarketingGoals} 
              />
            )}

            {activeTab === 'funnel' && (
              <MarketingTab 
                goals={marketingGoals} 
                onChange={setMarketingGoals} 
              />
            )}

            {activeTab === 'operational' && (
              <OperationTab 
                employees={employees} 
                onChange={setEmployees} 
              />
            )}

            {activeTab === 'organograma' && (
              <OperationTab 
                employees={employees} 
                onChange={setEmployees} 
              />
            )}

            {activeTab === 'salaries' && (
              <OperationTab 
                employees={employees} 
                onChange={setEmployees} 
              />
            )}

            {activeTab === '5w2h_action' && (
              <ChronogramTab 
                tasks={ganttTasks} 
                planActions={planActions}
                onTasksChange={setGanttTasks}
                onActionsChange={setPlanActions}
              />
            )}

            {activeTab === 'canvas' && (
              <MarketTab 
                competitors={competitors}
                swot={swot}
                bcg={bcg}
                canvas={canvas}
                onCompetitorsChange={setCompetitors}
                onSwotChange={setSwot}
                onBcgChange={setBcg}
                onCanvasChange={(partial) => setCanvas({ ...canvas, ...partial })}
              />
            )}

            {activeTab === 'swot' && (
              <MarketTab 
                competitors={competitors}
                swot={swot}
                bcg={bcg}
                canvas={canvas}
                onCompetitorsChange={setCompetitors}
                onSwotChange={setSwot}
                onBcgChange={setBcg}
                onCanvasChange={(partial) => setCanvas({ ...canvas, ...partial })}
              />
            )}

            {/* SUSTAINABILITY SOCIAL ACTIONS TABRENDER */}
            {activeTab === 'social' && (
              <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl border border-stone-100 dark:border-stone-850 space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase text-stone-900 dark:text-white">Reponsabilidade Social, Ambiental e ESG</h3>
                  <p className="text-xs text-stone-450 font-serif leading-relaxed mt-1">
                    Defina e assegure a conduta ecológica de destinação de resíduos, reciclagem de caixas e uso de insumos de sustentabilidade.
                  </p>
                </div>

                <div className="space-y-4 text-xs">
                  {esgActions.map((esg) => (
                    <div 
                      key={esg.id} 
                      onClick={() => toggleEsg(esg.id)}
                      className="flex items-start gap-3 bg-stone-50/50 dark:bg-stone-950/20 p-3.5 rounded-lg border border-stone-150 dark:border-stone-800 cursor-pointer hover:bg-stone-100 transition-all"
                    >
                      <input 
                        type="checkbox" 
                        checked={esg.done}
                        readOnly
                        className="rounded border-stone-300 dark:border-stone-800 text-amber-500 focus:ring-0 mt-0.5"
                      />
                      <div>
                        <span className={`font-bold block ${esg.done ? 'line-through text-stone-400' : 'text-stone-900 dark:text-white'}`}>
                          {esg.label}
                        </span>
                        <span className="text-[9px] text-stone-400 mt-1 block">Responsável: Operação de Boutique Jundiaí</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ARTIFICIAL REPORT TAB RENDER */}
            {activeTab === 'ai_report' && (
              <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl border border-stone-100 dark:border-stone-850 space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-stone-100 dark:border-stone-800 justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                    <h3 className="text-sm font-bold uppercase text-stone-900 dark:text-white">Diagnóstico de Inteligência Artificial do SEBRAE</h3>
                  </div>
                  <button 
                    onClick={handleAIDiagnosis}
                    className="px-3 py-1.5 bg-stone-100 hover:bg-stone-105 active:bg-stone-200 dark:bg-stone-950 dark:hover:bg-stone-850 border border-stone-200 dark:border-stone-800 rounded font-bold text-xs cursor-pointer transition-colors"
                  >
                    Recalcular Diagnóstico
                  </button>
                </div>

                {aiLoading ? (
                  <div className="py-20 text-center space-y-4">
                    <div className="relative inline-flex">
                      <div className="w-12 h-12 rounded-full border-t border-amber-500 animate-spin"></div>
                    </div>
                    <p className="text-xs text-stone-400 font-mono">Processando variáveis e consultando modelos do Sebrae Jundiaí...</p>
                  </div>
                ) : aiError ? (
                  <div className="p-4 bg-red-50 text-red-650 border border-red-150 rounded-xl space-y-2">
                    <h4 className="font-bold flex items-center gap-1.5 text-xs">
                      <ShieldAlert className="w-4 h-4" /> Falha na consulta de diagnósticos
                    </h4>
                    <p className="text-xs leading-normal">{aiError}</p>
                  </div>
                ) : aiAnalysis ? (
                  <div className="space-y-6">
                    {/* Diagnostic Score Card banner */}
                    <div className="p-6 bg-gradient-to-r from-stone-950 to-stone-900 text-white rounded-xl border border-stone-850 flex flex-col md:flex-row items-center justify-between gap-6">
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Viabilidade Geral do Projeto</span>
                        <h4 className="text-lg font-black">{aiAnalysis.evaluation}</h4>
                        <p className="text-[11px] text-stone-400">Classificação com base na TIR, custos fixos, markup e benchmarking regional.</p>
                      </div>

                      <div className="text-center font-mono">
                        <span className="text-5xl font-black text-amber-500">{aiAnalysis.score}</span>
                        <span className="text-xs text-stone-400 block font-bold mt-1">Pontuação Sebrae (0-100)</span>
                      </div>
                    </div>

                    {/* Strengths Risks grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Column 1 - strengths and opportunities */}
                      <div className="p-4 bg-emerald-50/10 rounded-xl border border-emerald-500/20 space-y-3">
                        <h5 className="text-[11px] font-bold text-emerald-600 block uppercase tracking-wider border-b border-emerald-500/10 pb-1">Forças Estratégicas Destacadas:</h5>
                        <ul className="space-y-2 text-xs text-stone-700 dark:text-stone-300">
                          {aiAnalysis.strengths.map((str, i) => (
                            <li key={i} className="flex gap-2 items-start">
                              <span className="text-emerald-500 font-bold block shrink-0">•</span>
                              <span>{str}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Column 2 - Risks */}
                      <div className="p-4 bg-red-50/10 rounded-xl border border-red-500/20 space-y-3">
                        <h5 className="text-[11px] font-bold text-red-650 block uppercase tracking-wider border-b border-red-500/10 pb-1">Fontes de Riscos e Impedimentos:</h5>
                        <ul className="space-y-2 text-xs text-stone-700 dark:text-stone-300">
                          {aiAnalysis.risks.map((risk, i) => (
                            <li key={i} className="flex gap-2 items-start">
                              <span className="text-red-500 font-bold block shrink-0">•</span>
                              <span>{risk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>

                    {/* Recommendations and Insights */}
                    <div className="p-5 bg-stone-50 dark:bg-stone-950/40 rounded-xl border border-stone-150 dark:border-stone-850 space-y-4">
                      <h5 className="text-xs font-bold text-stone-800 dark:text-white uppercase tracking-wider pb-1 border-b border-stone-200 dark:border-stone-800">Cenários Práticos de Recomendação</h5>
                      <ul className="space-y-2 text-xs leading-normal text-stone-600 dark:text-stone-300 italic font-serif">
                        {aiAnalysis.recommendations.map((rec, i) => (
                          <li key={i}>{rec}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-5 bg-amber-500/5 text-amber-950 dark:text-amber-200 rounded-xl border border-amber-500/20 space-y-2">
                      <h5 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                        <BadgeInfo className="w-4 h-4 text-amber-500" /> Mercado de Jundiaí-SP Insights
                      </h5>
                      <ul className="space-y-1.5 text-xs leading-normal">
                        {aiAnalysis.insightsJundiai.map((ins, i) => (
                          <li key={i} className="pl-3 border-l-2 border-amber-500">{ins}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Narrative report block */}
                    <div className="p-5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-850 rounded-xl space-y-2">
                      <h5 className="text-xs font-bold uppercase text-stone-900 dark:text-white">Parecer Sintético Narrativo Geral:</h5>
                      <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-350 font-serif whitespace-pre-line">{aiAnalysis.text}</p>
                    </div>

                  </div>
                ) : (
                  <div className="py-20 text-center">
                    <p className="text-xs text-stone-400">Clique na aba IA do menu para computar um diagnóstico analítico completo do seu plano.</p>
                  </div>
                )}
              </div>
            )}
          </div>

        </main>
      </div>

      {/* 4. EXECUTIVE COMPREHENSIVE BUSINESS PRINT OUT SHEET - Invisible on UI, targets @media print */}
      <div className="hidden print:block !m-0 !p-8 bg-white text-black min-h-screen text-[12px] space-y-12">
        
        {/* Printable Business Cover */}
        <div className="h-[95vh] flex flex-col justify-between border-b-2 border-black pb-12">
          <div className="space-y-2">
            <span className="text-[12px] font-mono tracking-wider">SEBRAE SÃO PAULO - UNIDADE JUNDIAÍ-SP</span>
            <div className="h-px bg-black"></div>
          </div>

          <div className="space-y-6 my-auto">
            <h1 className="text-4xl font-black uppercase tracking-tight font-sans">PLANO DE NEGÓCIOS EXECUTIVO</h1>
            <h2 className="text-2xl font-serif italic text-stone-800">{identity.name || "Boutique de Carnes Jundiaí"}</h2>
            <p className="text-sm font-light mt-4 tracking-wide max-w-xl">
              Documento elaborado em conformidade com as diretivas e manuais de fomento. Inclui mix de produtos, demonstrativo de fluxo de caixa projetado de 60 meses, planos de marketing condensados e manual regulatório COVISA.
            </p>
          </div>

          <div className="flex justify-between items-end text-[11px] font-mono">
            <div>
              <p className="font-bold">Empreendedor / Proponente: Sócios Locais</p>
              <p>Espaço Comercial: {identity.area} m² | Funcionários: {identity.employeeCount}</p>
              <p>Endereço: {identity.location}</p>
            </div>
            <span>Ano Ref: 2026</span>
          </div>
        </div>

        {/* Content Break - 1. Identity */}
        <div className="page-break space-y-4 pt-10">
          <h3 className="text-lg font-bold border-b border-stone-800 pb-1">1. Identidade e Objetivos Corporativos</h3>
          <div className="grid grid-cols-1 gap-6 space-y-4">
            <div>
              <span className="font-bold block uppercase text-[10px]">Missão do Empreendimento:</span>
              <p className="font-serif italic text-stone-850">{identity.mission}</p>
            </div>
            <div>
              <span className="font-bold block uppercase text-[10px]">Visão de Futuro:</span>
              <p className="font-serif italic text-stone-850">{identity.vision}</p>
            </div>
            <div>
              <span className="font-bold block uppercase text-[10px]">Valores Fundacionais:</span>
              <p className="font-serif text-stone-850">{identity.values}</p>
            </div>
            <div>
              <span className="font-bold block uppercase text-[10px]/90">Alvo Comercial & Públicos principais:</span>
              <p className="font-serif text-stone-850">{identity.targetPublic}</p>
            </div>
          </div>
        </div>

        {/* Content Break - 2. Market and Swot */}
        <div className="page-break space-y-4 pt-10">
          <h3 className="text-lg font-bold border-b border-stone-800 pb-1">2. Análise de Mercado (Matriz SWOT)</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-stone-300 p-3 rounded">
              <span className="font-bold block text-[10px] uppercase text-emerald-600">Forças (Internas)</span>
              <ul className="list-disc pl-4 space-y-1 mt-2 text-stone-800">
                {swot.strengths.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div className="border border-stone-300 p-3 rounded">
              <span className="font-bold block text-[10px] uppercase text-red-650">Fraquezas (Internas)</span>
              <ul className="list-disc pl-4 space-y-1 mt-2 text-stone-800">
                {swot.weaknesses.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div className="border border-stone-300 p-3 rounded">
              <span className="font-bold block text-[10px] uppercase text-blue-600">Oportunidades (Externas)</span>
              <ul className="list-disc pl-4 space-y-1 mt-2 text-stone-800">
                {swot.opportunities.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div className="border border-stone-300 p-3 rounded">
              <span className="font-bold block text-[10px] uppercase text-orange-650">Ameaças (Externas)</span>
              <ul className="list-disc pl-4 space-y-1 mt-2 text-stone-800">
                {swot.threats.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          </div>
        </div>

        {/* Content Break - 3. Products mix table */}
        <div className="page-break space-y-4 pt-10">
          <h3 className="text-lg font-bold border-b border-stone-800 pb-1">3. Mix de Produtos e Precificação</h3>
          <table className="w-full text-left text-[11px] border-collapse">
            <thead>
              <tr className="border-b-2 border-stone-800 font-bold uppercase">
                <th className="py-2.5">Corte / Peça</th>
                <th className="py-2.5">Categoria</th>
                <th className="py-2.5">Compra (R$)</th>
                <th className="py-2.5">Perda (%)</th>
                <th className="py-2.5">Peso (kg)</th>
                <th className="py-2.5">Venda (R$)</th>
                <th className="py-2.5">Markup</th>
                <th className="py-2.5 text-right">Margem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="py-2 font-bold">{p.name}</td>
                  <td className="py-2">{p.category}</td>
                  <td className="py-2">R$ {p.purchasePrice.toFixed(2)}</td>
                  <td className="py-2">{p.lossPercent}%</td>
                  <td className="py-2">{p.weight} kg</td>
                  <td className="py-2">R$ {p.salePrice.toFixed(2)}</td>
                  <td className="py-2">{p.markup.toFixed(2)}x</td>
                  <td className="py-2 text-right">{p.margin.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Content Break - 4. Initial capital investments */}
        <div className="page-break space-y-4 pt-10">
          <h3 className="text-lg font-bold border-b border-stone-800 pb-1">4. Orçamento de Investimentos Iniciais</h3>
          <table className="w-full text-left text-[11px] border-collapse">
            <thead>
              <tr className="border-b-2 border-stone-800 font-bold uppercase">
                <th className="py-2.5">Descrição do Ativo</th>
                <th className="py-2.5">Categoria</th>
                <th className="py-2.5">Quantidade</th>
                <th className="py-2.5">Valor Unitário</th>
                <th className="py-2.5 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {investments.map((i) => (
                <tr key={i.id}>
                  <td className="py-2">{i.name}</td>
                  <td className="py-2">{i.category}</td>
                  <td className="py-2">{i.quantity}</td>
                  <td className="py-2">R$ {i.value.toLocaleString()}</td>
                  <td className="py-2 text-right font-bold">R$ {(i.quantity * i.value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                </tr>
              ))}
              <tr className="font-bold border-t border-black bg-stone-100">
                <td className="py-3" colSpan={4}>Investimento Total Estimado de Entrada</td>
                <td className="py-3 text-right">R$ {investments.reduce((acc, i) => acc + (i.quantity * i.value), 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
