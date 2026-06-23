/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: "50mb" }));

const PORT = 3000;

// Initialize Google GenAI client safely (lazy loaded style to avoid crash on startup if missing)
function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY not configured or placeholder detected. Falling back to rule-based financial models.");
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// REST route for analyzing the business plan through the 8-member specialist team
app.post("/api/gemini/analyze", async (req, res) => {
  try {
    const { identity, swot, products, investments, fixedCosts, metrics } = req.body;

    const dataReport = `
=== DADOS DO PLANO DE NEGÓCIOS ===
Nome da Boutique: ${identity?.name || "Boutique de Carnes"}
Localização: ${identity?.location || "Não especificado"}
Área Comercial: ${identity?.area || "0"} m²
Número de Funcionários: ${identity?.employeeCount || "0"}

Métricas Financeiras Previstas:
- Investimento Total Planejado: R$ ${(metrics?.totalInvestment || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
- Capital de Giro Necessário: R$ ${(metrics?.workingCapital || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
- Faturamento Mensal Estimado: R$ ${(metrics?.monthlyRevenue || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
- Lucro Líquido Estimado: R$ ${(metrics?.netProfit || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
- Margem de Lucro Planejada: ${(metrics?.marginPercent || 0).toFixed(1)}%
- Payback Estimado (Meses): ${(metrics?.paybackMonths || 0).toFixed(1)} meses
- ROI Anual Esperado: ${(metrics?.roiPercent || 0).toFixed(1)}%
- Ponto de Equilíbrio Comercial: R$ ${(metrics?.breakEvenPoint || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
- Markup Médio Cadastrado: ${(metrics?.averageMarkup || 0).toFixed(2)}
- Ticket Médio Estimado: R$ ${(metrics?.averageTicket || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}

Matriz S.W.O.T cadastrada:
- Forças: ${swot?.strengths?.join("; ") || "Nenhuma cadastrada"}
- Fraquezas: ${swot?.weaknesses?.join("; ") || "Nenhuma cadastrada"}
- Oportunidades: ${swot?.opportunities?.join("; ") || "Nenhuma cadastrada"}
- Ameaças: ${swot?.threats?.join("; ") || "Nenhuma cadastrada"}

Categorias de Produtos e Preços:
${(products || []).slice(0, 5).map((p: any) => `- ${p.name}: Compra R$ ${p.purchasePrice} | Perda ${p.lossPercent}% | Venda R$ ${p.salePrice}`).join("\n")}
    `;

    const ai = getGenAIClient();

    if (!ai) {
      // Rule-based fallback if Gemini is not set up
      return res.json({ success: true, data: generateLocalFallbackAnalysis(metrics, identity?.location) });
    }

    const systemInstruction = `
Você é uma equipe integrada de alta consultoria formada por 8 especialistas:
1. Especialista do Sebrae especializado em Plano de Negócios (20 anos de experiência);
2. Consultor de açougues premium e boutiques de carnes no Brasil;
3. Auditor técnico da Vigilância Sanitária e especialista na legislação brasileira (CVS 5/2013, RDC 216);
4. Contador tributário de Jundiaí-SP especialista em Simples Nacional;
5. Engenheiro de formação de preços e finanças corporativas;
6. Desenvolvedor Full Stack Sênior;
7. UX Designer especializado em dashboards executivos;
8. Programador JS, CSS e HTML.

Sua missão é analisar os indicadores e dados fornecidos para a Boutique de Carnes Premium em Jundiaí-SP. Retorne um parecer coordenado, objetivo, rico em detalhes realistas, conselhos práticos e insights geográficos específicos de Jundiaí-SP. Atente-se às faixas saudáveis de investimento e lucro para o setor de boutiques de carnes.
Sua resposta DEVE ser estritamente em formato JSON estruturado seguindo o esquema solicitado.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Por favor, analise as métricas financeiras e dados deste plano de negócios e forneça a classificação de viabilidade e recomendações estruturadas:\n\n${dataReport}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            evaluation: {
              type: Type.STRING,
              description: "Classificação geral de viabilidade comercial: 'Excelente' | 'Boa' | 'Atenção' | 'Inviável'",
            },
            score: {
              type: Type.INTEGER,
              description: "Nota geral de viabilidade financeira de 0 a 100 baseado em margem, ROI, Payback e Capital de Giro",
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "De 3 a 5 pontos fortes claros do plano proposto",
            },
            risks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "De 3 a 5 pontos críticos ou riscos estratégicos mapeados",
            },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "De 3 a 5 recomendações práticas financeiras, de custos ou operacionais",
            },
            insightsJundiai: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "De 2 a 3 insights territoriais ricos sobre Jundiaí-SP (comportamento de condomínios fechados, Av. 9 de Julho, etc.)",
            },
            text: {
              type: Type.STRING,
              description: "Consolidação detalhada e formal (em tom executivo de consultoria profissional) contendo o parecer assinado por toda a equipe de 8 especialistas",
            },
          },
          required: ["evaluation", "score", "strengths", "risks", "recommendations", "insightsJundiai", "text"],
        },
      },
    });

    const bodyText = response.text || "";
    const parsed = JSON.parse(bodyText.trim());
    return res.json({ success: true, data: parsed });

  } catch (error: any) {
    console.error("Gemini server error:", error);
    // Secure fallback delivery if parsing/API errors occur
    const metricsFallback = req.body.metrics || {};
    const locationFallback = req.body.identity?.location;
    return res.json({ success: true, data: generateLocalFallbackAnalysis(metricsFallback, locationFallback) });
  }
});

// Helper for local deterministic rule-based analysis
function generateLocalFallbackAnalysis(metrics: any, location?: string) {
  const margin = metrics?.marginPercent || 0;
  const roi = metrics?.roiPercent || 0;
  const payback = metrics?.paybackMonths || 0;
  const workingCapital = metrics?.workingCapital || 0;

  let evaluation: "Excelente" | "Boa" | "Atenção" | "Inviável" = "Atenção";
  let score = 55;
  const strengths: string[] = [];
  const risks: string[] = [];
  const recommendations: string[] = [];
  const insightsJundiai: string[] = [
    "Jundiaí possui uma forte presença de condomínios horizontais fechados (Especialmente nas regiões da Malota, Jardim Samambaia e Engordadouro), criando um público consumidor altamente concentrado com consumo intensificado de carnes premium aos finais de semana.",
    "A Avenida Nove de Julho oferece o melhor fluxo visual de Jundiaí com excelente tráfego comercial, porém o valor médio do m² exige grande rotatividade de estoque e ticket médio robusto para compensar os custos fixos altos."
  ];

  // Logic calculation for evaluation
  if (margin >= 30 && payback <= 24 && roi >= 25 && workingCapital > 50000) {
    evaluation = "Excelente";
    score = 88;
    strengths.push("Margem de lucro líquida excelente e bem acima da média de açougues tradicionais.");
    strengths.push("Tempo de retorno de capital (Payback) estimado extremamente rápido e atraente para investidores.");
    strengths.push("Estrutura robusta de capital de giro cadastrada garantindo suporte nos meses iniciais.");
  } else if (margin >= 20 && payback <= 36) {
    evaluation = "Boa";
    score = 72;
    strengths.push("Parâmetros financeiros dentro da média histórica saudável para boutiques gourmet do estado de SP.");
    strengths.push("Faturamento e produtividade justos garantindo a cobertura saudável de custos fixos.");
  } else if (margin < 10 || payback > 48 || roi < 5) {
    evaluation = "Inviável";
    score = 35;
    risks.push("Margem de lucro extremamente apertada incapacitando o negócio de resistir a flutuações de preços de boi gordo.");
    risks.push("Tempo de retorno excessivo tornando a mobilização de capital inicial pouco rentável.");
  } else {
    evaluation = "Atenção";
    score = 58;
    risks.push("Ponto de equilíbrio elevado exige esforço comercial diário massivo para atingir a meta saudável.");
    risks.push("Necessidade de maior capital de giro para segurar as compras de lote inicial resfriado à vista.");
  }

  if (strengths.length === 0) {
    strengths.push("Estrutura operacional planejada com controle de perdas inferior a 6%.");
    strengths.push("Mix diversificado de produtos nobres que contribui com boa margem bruta de contribuição.");
  }

  if (risks.length === 0) {
    risks.push("Previsão de custo de energia e insumos pesando de forma expressiva nos custos fixos.");
  }

  recommendations.push("Ajuste a margem de contribuição de acompanhamentos (bebidas, sais, queijos) para elevar o ticket médio e absorver o custo fixo de aluguel.");
  recommendations.push("Implemente um POP rigoroso de recebimento de carnes para certificar que o peso faturado corresponde ao real entregue.");
  recommendations.push("Priorize campanhas geolocalizadas em condomínios de Jundiaí com agendamento de delivery às quintas e sextas-feiras.");

  const text = `Parecer da Equipe Multidisciplinar (Consultora Externa):\n\nObservamos que a Boutique proposta em Jundiaí apresenta um cenário de nível '${evaluation}' (Score: ${score}/100) com base no seu fluxo de caixa simulado de 60 meses. O investimento inicial de R$ ${(metrics?.totalInvestment || 0).toLocaleString("pt-BR")} está alinhado às práticas de infraestrutura recomendadas para boutiques de carne premium em São Paulo (como instalação de câmaras frias industriais e expositores horizontais panorâmicos). A consultoria do SEBRAE orienta focar na redução de custos fixos iniciais e fortalecimento das vendas consultivas via WhatsApp e parcerias estratégicas com estâncias regionais para mitigar os riscos de quebras físicas na desossa ou toalete. O setor contábil enfatiza a necessidade de planejamento fino de ICMS sobre carnes nobres e monitoramento diário da margem líquida acima de 15% como salvaguarda.`;

  return {
    evaluation,
    score,
    strengths,
    risks,
    recommendations,
    insightsJundiai,
    text
  };
}

// Vite middleware setup or Static assets server
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running directly on http://localhost:${PORT}`);
  });
};

startServer();
