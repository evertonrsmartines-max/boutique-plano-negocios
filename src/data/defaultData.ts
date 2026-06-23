/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BusinessIdentity, Competitor, SWOT, BCGItem, BusinessCanvas, ProductItem, InvestmentItem, FixedCostItem, Financing, GanttTask, LegalItem, POPItem, RHEmployee, MarketingGoal, PlanAction5W2H } from '../types';

export const defaultIdentity: BusinessIdentity = {
  name: "Boutique de Carnes Jundiaí",
  logo: "",
  mission: "Proporcionar experiências gastronômicas memoráveis através de carnes de altíssima qualidade (Angus/Wagyu), atendimento artesanal consultivo e sofisticação no churrasco e dia a dia de Jundiaí.",
  vision: "Ser a marca de referência absoluta em carnes gourmet e cortes especiais no interior paulista até 2028.",
  values: "Qualidade inegociável, ética e sustentabilidade na cadeia de suprimentos, paixão pela cutelaria e churrascaria, respeito absoluto às normas sanitárias e compromisso com o cliente.",
  objectives: "- Atingir faturamento mensal médio de R$ 250.000 no primeiro ano.\n- Obter 35% de margem bruta média geral.\n- Fidelizar 2.000 clientes ativos em Jundiaí nos primeiros 12 meses.\n- Manter índice de desperdício e perdas operacionais abaixo de 4%.",
  targetPublic: "Moradores de Jundiaí e região de classes A e B, entusiastas de gastronomia comercial, amantes de churrasco gourmet, famílias em condomínios fechados (como Fazenda Vila Real, Malota, Damha, Quinta das Videiras) que priorizam facilidade de preparo e garantia de maciez.",
  differentiators: "1. Carnes ultra-premium com certificação de origem (raças britânicas de produtores rastreados).\n2. Consultoria especializada no balcão por mestre-açougueiro para sugerir preparos.\n3. Envelhecimento próprio em geladeira de Dry Aged visível na loja.\n4. Localização privilegiada com estacionamento fácil e adega seleta de vinhos finos.",
  location: "Avenida Nove de Julho, Anhangabaú, Jundiaí - SP (Ponto de alto tráfego com forte visibilidade e público de alto padrão)",
  area: 120,
  employeeCount: 6
};

export const defaultCompetitors: Competitor[] = [
  {
    id: "comp1",
    name: "Swift Jundiaí",
    type: "Swift",
    strengths: "Força de marca nacional, rede logística eficiente, preços competitivos de entrada e boa padronização em congelados.",
    weaknesses: "Falta de carnes ultra-frescas sob demanda, atendimento de autosserviço (indiferenciado, sem assessoria), foco em congelados comerciais.",
    priceLevel: "Médio"
  },
  {
    id: "comp2",
    name: "Oba Hortifruti",
    type: "Oba",
    strengths: "Excelente fluxo de clientes premium, ambiente de compras confortável, boa oferta de queijos e complementos de churrasco.",
    weaknesses: "Preços de carnes bastante elevados sem o devido atendimento especializado ou variedade de cortes de boutique específicos (ex. cortes secos e dry aged).",
    priceLevel: "Alto"
  },
  {
    id: "comp3",
    name: "Boutique Local Duas Linhas",
    type: "Boutiques locais",
    strengths: "Fidelização de vizinhança antiga, carnes frescas tradicionais.",
    weaknesses: "Identidade visual antiga, pouca inovação em cortes americanos/argentinos, pouca presença digital.",
    priceLevel: "Alto"
  },
  {
    id: "comp4",
    name: "Grandes Hipermercados locais",
    type: "Supermercados",
    strengths: "Grande variedade de produtos não-cárneos, possibilidade de compras casadas rápidas.",
    weaknesses: "Ausência de controle fino de qualidade em carnes, cortes industriais, filas longas e falta de higiene especializada no balcão de atendimento geral.",
    priceLevel: "Baixo"
  }
];

export const defaultSwot: SWOT = {
  strengths: [
    "Experiência consultiva diferenciada com indicações de preparo e receitas pelo mestre açougueiro",
    "Presença de câmara de Dry Aged exclusiva visível na entrada da loja",
    "Localização estratégica na principal via comercial de Jundiaí (Nove de Julho)",
    "Parcerias diretas com estâncias de criação bovina certificada de Angus e Hereford"
  ],
  weaknesses: [
    "Falta de reconhecimento inicial da nova marca em Jundiaí",
    "Alta dependência de equipe especializada de açougueiros de boutique",
    "Custo operacional e de ocupação imobiliária alto na Av. Nove de Julho",
    "Logística inicial com pedidos menores reduzindo poder de barganha de preços"
  ],
  opportunities: [
    "Alta concentração de condomínios horizontais fechados em Jundiaí com demanda por churrascos premium nos finais de semana",
    "Crescimento do mercado de produtos prontos temperados e blends para hambúrgueres artesanais",
    "Serviço de delivery rápido agendado via aplicativo (WhatsApp ativo / Clube de Assinaturas)",
    "Espaço para pequenos eventos e workshops de cortes e assados na loja para engajamento"
  ],
  threats: [
    "Flutuação alta nos estoques do produtor de gado provocando reajustes repentinos de custo",
    "Perda de energia elétrica prolongada que pode comprometer o sistema de refrigeração principal",
    "Ingressão de grandes redes de atacarejo ou franquias com políticas agressivas de margem de lucro baixa",
    "Aumento de taxas de tributação e encargos trabalhistas no imposto Simples Nacional"
  ]
};

export const defaultBcg: BCGItem[] = [
  { id: "bcg1", productName: "Picanha & Ancho Angus", classification: "Estrela", revenueShare: 40, marketGrowth: 15 },
  { id: "bcg2", productName: "Linguiças Especiais e Espetinhos", classification: "Vaca Leiteira", revenueShare: 30, marketGrowth: 5 },
  { id: "bcg3", productName: "Cortes Dry Aged", classification: "Ponto de Interrogação", revenueShare: 15, marketGrowth: 25 },
  { id: "bcg4", productName: "Carvão, Acendedores e Facas", classification: "Abacaxi", revenueShare: 15, marketGrowth: 2 }
];

export const defaultCanvas: BusinessCanvas = {
  partners: "Frigoríficos certificados de Angus, produtores artesanais de queijos e sais locais, microcervejarias de Jundiaí (ex. cervejarias artesanais locais), adegas parceiras de vinhos, agência de marketing digital, integradores de ERP.",
  activities: "Fracionamento, toalete e manipulação higiênica e profissional das carnes nobres; maturação a seco (Dry Aged); atendimento consultivo no balcão; delivery dedicado de carnes resfriadas em Jundiaí; eventos gastronômicos fechados.",
  resources: "Câmaras frias de última geração, cortes com certificado Angus, açougueiros especialistas treinados, geladeira Dry Aged personalizada, sistema de automação comercial e PDV rápido, marca patenteada.",
  valueProp: "Carnes nobres resfriadas com maciez garantida, toalete de corte impecável feito sob demanda, e consultoria gastronômica de churrasco na própria loja física ou online, gerando praticidade e prestígio ao receber convidados.",
  relationships: "Atendimento presencial focado em consultoria e degustação; canal ativo de WhatsApp com atendimento humanizado rápido; clube de assinatura mensal com benefícios semanais exclusivos.",
  channels: "Loja física icônica e interativa em Jundiaí, canais de pedidos integrados (WhatsApp, site próprio, e-commerce de vizinhança), redes sociais (Instagram diário) e parcerias com mídias de condomínios parceiros.",
  segments: "Famílias de renda média-alta de Jundiaí, aficionados por gastronomia no final de semana, chefs de cozinha amadores e organizadores de churrascos corporativos ou de confraternização em condomínios.",
  costStructure: "Custo dos Produtos Vendidos (CPV) - Carnes Angus resfriadas e mercadorias; Folha de pagamento qualificada e encargos; Aluguel comercial e IPTU; Tarifas de energia elétrica comercial substancial; Marketing ativo de redes.",
  revenueStreams: "Venda direta de carnes premium resfriadas em cortes (Picanha, Ancho, Chorizo, Dry Aged, etc.); Vendas cruzadas de complementos gourmet (queijos mineiros, temperos especiais, cervejas artesanais); Mensalidades do Clube de Carnes VIP."
};

export const defaultProducts: ProductItem[] = [
  { id: "p1", name: "Picanha Angus Premium Resfriada", category: "Carnes Nobres", provider: "Frigorífico VPJ", purchasePrice: 65, lossPercent: 5, weight: 1.5, salePrice: 119.90, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p2", name: "Bife Ancho Premium Angus", category: "Carnes Nobres", provider: "Frigorífico VPJ", purchasePrice: 58, lossPercent: 4, weight: 1.0, salePrice: 98.00, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p3", name: "Bife de Chorizo Angus", category: "Carnes Nobres", provider: "Frigorífico VPJ", purchasePrice: 52, lossPercent: 4, weight: 1.0, salePrice: 89.90, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p4", name: "Prime Rib Angus Selecionado", category: "Carnes de Osso", provider: "Frigorífico Minerva", purchasePrice: 55, lossPercent: 3, weight: 1.2, salePrice: 94.90, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p5", name: "Short Rib Angus", category: "Carnes de Osso", provider: "Frigorífico Minerva", purchasePrice: 42, lossPercent: 3, weight: 1.0, salePrice: 79.90, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p6", name: "Fraldinha Toalete Angus", category: "Carnes Nobres", provider: "Frigorífico VPJ", purchasePrice: 38, lossPercent: 8, weight: 1.0, salePrice: 69.90, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p7", name: "Costela Janela Angus de Tira", category: "Carnes de Osso", provider: "Frigorífico Hereford", purchasePrice: 28, lossPercent: 6, weight: 2.0, salePrice: 54.00, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p8", name: "Hambúrguer Blend Artesanal 180g", category: "Hambúrgueres", provider: "Elaboração Própria", purchasePrice: 12, lossPercent: 2, weight: 0.18, salePrice: 28.00, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p9", name: "Espeto de Alcatra Marinado (6 un)", category: "Prontos e Temperados", provider: "Elaboração Própria", purchasePrice: 15, lossPercent: 2, weight: 0.6, salePrice: 35.00, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p10", name: "Linguiça Bragança Tradicional", category: "Embutidos", provider: "Artesanal Bragança", purchasePrice: 14, lossPercent: 1, weight: 1.0, salePrice: 29.90, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p11", name: "Picanha Dry Aged (35 dias maturação)", category: "Dry aged", provider: "Elaboração Própria", purchasePrice: 75, lossPercent: 25, weight: 1.0, salePrice: 189.90, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p12", name: "Sal de Parrilla Chimichurri", category: "Temperos", provider: "Cantagallo", purchasePrice: 10, lossPercent: 0, weight: 0.4, salePrice: 22.00, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p13", name: "Cerveja Giffa Jundiaí IPA 500ml", category: "Bebidas", provider: "Microcervejaria Giffa", purchasePrice: 8, lossPercent: 0, weight: 0.5, salePrice: 18.00, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p14", name: "Queijo Coalho Defumado", category: "Queijos", provider: "Laticínios Minas", purchasePrice: 16, lossPercent: 0, weight: 0.4, salePrice: 32.00, margin: 0, markup: 0, unitProfit: 0 },
  { id: "p15", name: "Tábua Gourmet em Jacarandá", category: "Acessórios", provider: "Artesão Local", purchasePrice: 48, lossPercent: 0, weight: 1.8, salePrice: 99.00, margin: 0, markup: 0, unitProfit: 0 }
];

export const defaultInvestments: InvestmentItem[] = [
  { id: "i1", name: "Câmara Fria Resfriada/Congelada Acoplada (6m³)", category: "Equipamentos", quantity: 1, value: 65000 },
  { id: "i2", name: "Balcão Expositor Refrigerado de Vidro Reto (2.5m)", category: "Equipamentos", quantity: 1, value: 38000 },
  { id: "i3", name: "Expositor Vertical Expositor Panorâmico", category: "Equipamentos", quantity: 1, value: 24000 },
  { id: "i4", name: "Geladeira Maturação Especial Dry Aged Inteligente", category: "Equipamentos", quantity: 1, value: 16000 },
  { id: "i5", name: "Serra de Fita Profissional para Ossos Inox 1.5HP", category: "Equipamentos", quantity: 1, value: 11000 },
  { id: "i6", name: "Moedor de Carne Inox Industrial CAF-22", category: "Equipamentos", quantity: 1, value: 7500 },
  { id: "i7", name: "Seladora a Vácuo Profissional Orved 40", category: "Equipamentos", quantity: 1, value: 12800 },
  { id: "i8", name: "Seladora de Bandejas e Balanças de Etiquetas Toledo", category: "Equipamentos", quantity: 2, value: 8500 },
  { id: "i9", name: "Obras Civis, Reforma do Ponto Comercial e Fachada", category: "Obras", quantity: 1, value: 110000 },
  { id: "i10", name: "Instalação Elétrica Trifásica, Hidráulica e Climatização", category: "Obras", quantity: 1, value: 35000 },
  { id: "i11", name: "Móveis Organizadores, Caixa, Adega e Decorativo Boutique", category: "Móveis e Utensílios", quantity: 1, value: 38000 },
  { id: "i12", name: "Computadores, Monitores Touch, Impressoras e ERP PDV", category: "Móveis e Utensílios", quantity: 1, value: 9500 },
  { id: "i13", name: "Licenciamento Municipal, taxas da AVCB, Vigilância e Projetos", category: "Abertura e Licenças", quantity: 1, value: 12000 },
  { id: "i14", name: "Estudos Prévios, Consultores de Frigorífico e Treinamentos", category: "Abertura e Licenças", quantity: 1, value: 15000 },
  { id: "i15", name: "Capital de Giro Inicial Estipulado em Caixa", category: "Capital de Giro", quantity: 1, value: 120000 }
];

export const defaultFixedCosts: FixedCostItem[] = [
  { id: "fc1", name: "Aluguel Loja Comercial Jundiaí (9 de Julho)", value: 7500 },
  { id: "fc2", name: "Energia Elétrica (Câmaras, Iluminação e Climatizadores)", value: 4800 },
  { id: "fc3", name: "Água, Esgoto e Coleta Especial de Resíduos de Origem", value: 650 },
  { id: "fc4", name: "Telefone, Link Dedicado Internet de Alta Velocidade", value: 240 },
  { id: "fc5", name: "Escritório Contábil Especializado para Carnes", value: 1100 },
  { id: "fc6", name: "Pró-labore de 2 Diretores/Sócios Ativos", value: 10000 },
  { id: "fc7", name: "Salários de Equipe Direta (Gerente, Açougueiros, Balconista)", value: 15200 },
  { id: "fc8", name: "Encargos Sociais, FGTS, Benefícios, VR (70% sobre Folha)", value: 10640 },
  { id: "fc9", name: "Software ERP Integrado + Imposto Municipal Licença", value: 450 },
  { id: "fc10", name: "Investimento em Marketing Digital e Mídias Sociais", value: 2500 },
  { id: "fc11", name: "Serviço de Coletas Especializadas e Higienização Dedicada", value: 1200 },
  { id: "fc12", name: "Manutenções Preventivas de Câmaras Frias e Extratores", value: 1000 },
  { id: "fc13", name: "Seguros de Ponto Comercial, Estoques e Ar Condicionado", value: 500 },
  { id: "fc14", name: "IPTU Comercial Mensal Fracionado", value: 850 },
  { id: "fc15", name: "Fundo de Reserva / Caixa Contingencial", value: 1500 }
];

export const defaultFinancing: Financing = {
  value: 200000,
  annualInterestPercent: 8.5, // 8.5% ao ano (linhas subsidiadas Desenvolve SP / BNDES)
  termMonths: 48,
  type: "SAC"
};

export const defaultGanttTasks: GanttTask[] = [
  { id: "t1", name: "Pesquisa de Ponto e Viabilidade Comercial Jundiaí", startDay: 0, durationDays: 15, progress: 100, responsible: "Diretoria" },
  { id: "t2", name: "Assessoria Jurídica e Constituição da Empresa (Jucesp/CNPJ)", startDay: 15, durationDays: 20, progress: 100, responsible: "Contador" },
  { id: "t3", name: "Projeto de Arquitetura, Climatização e Layout Sanitário", startDay: 20, durationDays: 15, progress: 100, responsible: "Arquiteto" },
  { id: "t4", name: "Consultas Prévias e Pedidos Iniciais das Licenças Municipais", startDay: 30, durationDays: 15, progress: 80, responsible: "Diretoria" },
  { id: "t5", name: "Reformas Civis no Ponto e Instalações Hidráulicas/Trifásicas", startDay: 45, durationDays: 60, progress: 40, responsible: "Engiteam" },
  { id: "t6", name: "Compra e Entrega / Montagem de Câmaras Frias e Vidros", startDay: 90, durationDays: 25, progress: 10, responsible: "Diretoria" },
  { id: "t7", name: "Compra de Balcões Expositores, Balanças e Sistema ERP", startDay: 105, durationDays: 15, progress: 0, responsible: "Diretoria" },
  { id: "t8", name: "Vistoria dos Bombeiros (AVCB) e CETESB local", startDay: 110, durationDays: 20, progress: 0, responsible: "Diretoria" },
  { id: "t9", name: "Recrutamento Ampliado e Contratação da Equipe de Loja", startDay: 130, durationDays: 20, progress: 0, responsible: "RH" },
  { id: "t10", name: "Treinamentos de Manipulação Sanitária e Atendimento", startDay: 150, durationDays: 15, progress: 0, responsible: "Consultoria" },
  { id: "t11", name: "Homologação do Laudo Sanitário Municipal e Atestados", startDay: 155, durationDays: 15, progress: 0, responsible: "Consultoria" },
  { id: "t12", name: "Abastecimento do Estoque Piloto de Carnes resfriadas", startDay: 165, durationDays: 10, progress: 0, responsible: "Gerente" },
  { id: "t13", name: "Fase de Soft Opening e Testes Gerais (PDV/Sistema)", startDay: 170, durationDays: 9, progress: 0, responsible: "Equipe" },
  { id: "t14", name: "Grande Inauguração Oficial Boutique de Carnes", startDay: 180, durationDays: 1, progress: 0, responsible: "Equipe" }
];

export const defaultLegals: LegalItem[] = [
  { id: "l1", step: "Consulta Prévia de Localização", description: "Verificação da lei de zoneamento de Jundiaí para certificar o funcionamento do açougue/精品.", legalBase: "Plano Diretor do Município de Jundiaí", responsible: "Contador/Arquiteto", frequency: "Única", docsRequired: "Capa do IPTU e Matrícula de Imóvel", status: "Concluído" },
  { id: "l2", step: "CNPJ e DBE de Constituição", description: "Inscrição oficial perante a Receita Federal com os CNAEs compatíveis (ex. 4721-1/03 Comércio varejista de carnes - Açougues).", legalBase: "Normas da Receita Federal", responsible: "Contabilidade", frequency: "Única", docsRequired: "Contrato Social ou Requerimento de Empresário", status: "Concluído" },
  { id: "l3", step: "Inscrição Estadual na SEFAZ", description: "Registro para obtenção de tráfego interestadual, ICMS e faturamento legal de produtos alimentícios.", legalBase: "Regulamento do ICMS de SP", responsible: "Contabilidade", frequency: "Única", docsRequired: "CNPJ e Contrato Social Registrado", status: "Concluído" },
  { id: "l4", step: "Alvará de Funcionamento Municipal", description: "Autorização para livre abertura do estabelecimento perante a Prefeitura de Jundiaí.", legalBase: "Código de Posturas de Jundiaí-SP", responsible: "Contabilidade", frequency: "Anual", docsRequired: "AVCB, Cadastro no DEURB e Documentações pessoais", status: "Em Andamento" },
  { id: "l5", step: "Licença Sanitária Municipal Jundiaí", description: "Vistoria e emissão da Licença Sanitária para estabelecimentos comerciais de manipulação de alimentos.", legalBase: "CVS 5/2013 e Portaria Jundiaí no. 14", responsible: "Consultoria/Diretoria", frequency: "Anual", docsRequired: "Manual de Boas Práticas, Laudo da Água, PCMSO, PGR", status: "Em Andamento" },
  { id: "l6", step: "AVCB (Corpo de Bombeiros Jundiaí)", description: "Certificado de licenciamento de prevenção de incêndio emitido pelo 19º Grupamento de Bombeiros.", legalBase: "Decreto Estadual SP nº 63.911", responsible: "Engenheiro de Incêndios", frequency: "Trienal", docsRequired: "Laudos elétricos, ART e instalação de extintores", status: "Pendente" },
  { id: "l7", step: "CETESB (Licença Industrial Opcional)", description: "Caso haja manipulação massiva industrializada ou descarte pesado, necessita de enquadramento simplificado.", legalBase: "Licenciamento da CETESB SP", responsible: "Engenheiro Ambiental", frequency: "Única", docsRequired: "Memorial de caracterização do empreendimento", status: "Pendente" },
  { id: "l8", step: "Elaboração do Manual de Boas Práticas", description: "Documento que descreve as operações desenvolvidas no estabelecimento, com diretrizes de conduta.", legalBase: "RDC 216 Anvisa e CVS 5/13", responsible: "Nutricionista / RT", frequency: "Revisão Anual", docsRequired: "Informações de processos internos descritos", status: "Em Andamento" },
  { id: "l9", step: "Programas de Saúde de Trabalho (PCMSO / PGR / LTCAT)", description: "Documentos para garantia de integridade ocupacional e minimização de riscos na serra fita e moedores.", legalBase: "Normas Regulamentadoras MTE (NR 7, 9, 15)", responsible: "Médico e Engenheiro do Trabalho", frequency: "Anual", docsRequired: "Dados cadastrais dos trabalhadores", status: "Pendente" },
  { id: "l10", step: "Controle de Pragas e Potabilidade da Água", description: "Contrato comercial homologado para dedetização quadrimensal e laudo químico de potabilidade da água da caixa de Jundiaí (DAE Jundiaí).", legalBase: "RDC 216 e RDC 52/09", responsible: "Empresa Credenciada local", frequency: "Semestral", docsRequired: "Laudo do laboratório de águas e Certificado de desinsetização", status: "Em Andamento" },
  { id: "l11", step: "Controle de Rastreabilidade e Temperatura", description: "Fichas diárias e rotulagem detalhada de todos os lotes estocados nas câmaras resfriadoras e expositores.", legalBase: "Decreto 9.013/17 (RIISPOA)", responsible: "Responsável Técnico (RT)", frequency: "Diário", docsRequired: "Notas Fiscais de fornecedores e carimbos SIF/SISP", status: "Pendente" }
];

export const defaultPops: POPItem[] = [
  {
    id: "pop1",
    title: "POP 1 - Recebimento de Matérias-Primas, Ingredientes e Embalagens",
    content: "1. OBJETIVO: Estabelecer os critérios e padrões para o recebimento de carnes nobres resfriadas de distribuidores autorizados na Boutique de Carnes.\n2. PROCEDIMENTO: No ato da entrega, o responsável deve:\n  - Verificar as condições de higiene do motorista e as condições internas do caminhão refrigerado (temperatura interna deve estar inferior a 4°C para resfriados e -18°C para congelados).\n  - Avaliar a data de validade, marca de inspeção sanitária (SIF, SISP ou SISBI) e a integridade da embalagem a vácuo.\n  - Medir a temperatura das próprias peças usando termômetro de espeto previamente higienizado. Registrar na planilha diária.\n3. RESPONSABILIDADE: Gerente de Loja / Auxiliar de Recebimento.\n4. AÇÕES CORRETIVAS: Rejeitar lotes com temperatura superior a 7°C, embalagens violadas, coloração escura com forte odor ou ausência de carimbos oficiais de vigilância.",
    lastUpdated: "2026-06-15"
  },
  {
    id: "pop2",
    title: "POP 2 - Armazenamento Sob Refrigeração e Congelamento",
    content: "1. OBJETIVO: Manter as características físico-químicas e microbiológicas das carnes durante toda a estocagem nas câmaras frias.\n2. PROCEDIMENTO:\n  - Carnes resfriadas devem ser armazenadas na Câmara Fria 1 na faixa de 0°C a 4°C, observando a rotatividade (Primeiro que Entra, Primeiro que Sai - PEPS).\n  - Carnes congeladas devem ser armazenadas na Câmara 2 na temperatura ideal de -18°C ou inferior.\n  - Nunca empilhar diretamente as caixas no chão. Utilizar prateleiras plásticas atóxicas ou pallets de polietileno, mantendo distanciamento de 10cm das paredes para circulação de ar.\n  - Monitorar e anotar a temperatura nos termômetros digitais 3 vezes ao dia (8:00h, 13:00h, 18:00h).\n3. RESPONSABILIDADE: Açougueiros e Gerente.\n4. AÇÕES CORRETIVAS: Caso a temperatura da câmara resfriada exceda 5°C por mais de 2 horas, transferir de imediato o lote crítico para os freezers extras e acionar equipe técnica para regulagem.",
    lastUpdated: "2026-06-15"
  },
  {
    id: "pop3",
    title: "POP 3 - Higienização de Instalações, Equipamentos, Móveis e Utensílios",
    content: "1. OBJETIVO: Garantir superfícies de contato livres de focos infecciosos, bactérias de putrefação e contaminações cruzadas.\n2. PROCEDIMENTO:\n  - Ao final do expediente ou a cada troca de lote de carne diferente, realizar a toalete de higienização na serra fita, moedores de carne, balcões e tábuas de corte de polietileno.\n  - Fase 1: Pré-lavagem com jatos de água morna para remoção mecânica de gordura e resquícios celulares.\n  - Fase 2: Aplicação direta de detergente alcalino clorado específico para frigoríficos na proporção recomendada em manual.\n  - Fase 3: Esfregar com buchas não abrasivas e enxaguar abundantemente.\n  - Fase 4: Borrifar solução de álcool 70% ou sanitizante à base de cloro/quaternário de amônia e deixar secar naturalmente.\n3. RESPONSABILIDADE: Operadores de Açougue.\n4. AÇÕES CORRETIVAS: Refazer a operação se resíduos visuais de gordura ou resíduos celulares ainda forem inspecionados nas superfícies internas.",
    lastUpdated: "2026-06-15"
  }
];

export const defaultRHEmployees: RHEmployee[] = [
  { id: "rh1", role: "Gerente de Boutique de Carnes", salary: 5500, count: 1, chargesPercent: 70, total: 9350 },
  { id: "rh2", role: "Mestre-Açougueiro de Atendimento", salary: 3800, count: 1, chargesPercent: 70, total: 6460 },
  { id: "rh3", role: "Açougueiro de Cortes Finos", salary: 2900, count: 1, chargesPercent: 70, total: 4930 },
  { id: "rh4", role: "Balconista de Atendimento Premium", salary: 1800, count: 1, chargesPercent: 70, total: 3060 },
  { id: "rh5", role: "Operador de Caixa e Expedição", salary: 1800, count: 1, chargesPercent: 70, total: 3060 },
  { id: "rh6", role: "Auxiliar de Higiene e Toalete", salary: 1600, count: 1, chargesPercent: 70, total: 2720 }
];

export const defaultMarketingGoals: MarketingGoal[] = [
  { id: "m1", channel: "Instagram (Anúncios Geocalizados em Jundiaí)", budget: 1500, campaignType: "Vídeos de Cortes Nobres e Promoções de Fim de Semana", monthlyExpectedLeads: 800, funnelLeads: 800, funnelQualified: 450, funnelPurchased: 180 },
  { id: "m2", channel: "WhatsApp Direct Marketing & Listas de Transmissão", budget: 300, campaignType: "Oferta de Cortes Especiais e Confirmação de Encomendas", monthlyExpectedLeads: 600, funnelLeads: 600, funnelQualified: 480, funnelPurchased: 300 },
  { id: "m3", channel: "Google Meu Negócio (SEO Local)", budget: 200, campaignType: "Ficha Otimizada de Boutique de Carnes com Fotos Reais", monthlyExpectedLeads: 500, funnelLeads: 500, funnelQualified: 320, funnelPurchased: 120 },
  { id: "m4", channel: "Clube de Vantagens e Assinatura de Carnes (CRM)", budget: 500, campaignType: "Retenção de Cliente, Cupons e Eventos VIP de Degustação", monthlyExpectedLeads: 300, funnelLeads: 300, funnelQualified: 250, funnelPurchased: 150 }
];

export const defaultPlanActions: PlanAction5W2H[] = [
  { id: "a1", what: "Registrar Contrato de Aluguel Comerc.", why: "Garantir o ponto comercial oficial na Nove de Julho em Jundiaí", who: "Sócios", where: "Cartório Registro Jundiaí", when: "Dia 10", how: "Assinatura do contrato e fiador/depósito caução comercial", howMuch: "R$ 7.500", status: "Concluido", priority: "Alta" },
  { id: "a2", what: "Adquirir Câmaras Frias sob medida", why: "Essencial para estocar os lotes bovinos a vácuo na temperatura de segurança", who: "Diretor Executivo", where: "Fabricante Premium", when: "Dia 35", how: "Cotação comercial de 3 fornecedores com projeto técnico inclusivo", howMuch: "R$ 65.000", status: "Em Progresso", priority: "Alta" },
  { id: "a3", what: "Contratar Nutricionista RT", why: "Garantir a elaboração do Manual de Boas Práticas e as vistorias de COVISA", who: "Gerente", where: "Jundiaí - SP", when: "Dia 120", how: "Divulgação de vaga técnica, entrevistas e assinatura de prestação de serviços", howMuch: "R$ 1.500/mês", status: "A Fazer", priority: "Alta" },
  { id: "a4", what: "Elaborar Site e WhatsApp Integrado", why: "Canal essencial para as vendas delivery e agendamento em condomínios fechados", who: "Agência Parceira", where: "Digital / Cloud", when: "Dia 80", how: "Desenvolvimento de cardápio responsivo e disparadores de mensagens", howMuch: "R$ 5.000", status: "Em Progresso", priority: "Média" },
  { id: "a5", what: "Treinar Equipe de Açougueiros", why: "Disseminar as práticas de toalete fina dos bifes e atendimento gentil", who: "Mestre-Açougueiro", where: "Espaço Loja", when: "Dia 150", how: "Workshops internos de anatomia bovina e padronização de gramaturas", howMuch: "R$ 2.000", status: "A Fazer", priority: "Média" }
];
