import { GoogleGenAI, Type } from "@google/genai";
import { AdProduct, CampaignFilter } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface Recommendation {
  type: string;
  reason: string;
}

export interface CampaignRecommendationResponse {
  summary: string;
  recommendations: Recommendation[];
}

export interface ComparisonAnalysisResponse {
  overallVerdict: string;
  comparisonPoints: {
    title: string;
    description: string;
  }[];
  bestChoice: string;
}

export const getCampaignRecommendation = async (
  brandName: string,
  objective: string,
  budget: string,
  schedule: string
): Promise<CampaignRecommendationResponse | string> => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `당신은 B2B 광고 플랫폼 'Pitch Base'의 전문 마케팅 전략가입니다. 
사용자의 캠페인 정보(브랜드, 목표, 예산, 일정)를 분석하여 가장 적합한 광고 상품 3가지를 추천해야 합니다.
응답은 반드시 지정된 JSON 형식이어야 하며, 한국어로 작성하세요.`;

  const prompt = `
    마케터가 자신의 캠페인에 대한 추천을 원합니다.
    브랜드/캠페인: ${brandName}
    목표: ${objective}
    예산: ${budget}
    일정: ${schedule}

    이 캠페인에 적합한 3가지 광고 상품 유형(예: SNS 바이럴, 앱 푸시, DOOH 전광판 등)을 제안하고 각각의 이유를 설명해주세요.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topP: 0.95,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { 
              type: Type.STRING, 
              description: "캠페인 전략에 대한 전반적인 요약" 
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { 
                    type: Type.STRING, 
                    description: "추천하는 광고 상품의 종류" 
                  },
                  reason: { 
                    type: Type.STRING, 
                    description: "해당 상품을 추천하는 구체적인 이유" 
                  }
                },
                required: ["type", "reason"]
              },
              description: "3가지 추천 상품 리스트"
            }
          },
          required: ["summary", "recommendations"]
        }
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as CampaignRecommendationResponse;
    }
    return "추천 결과를 가져오지 못했습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "죄송합니다. 추천을 생성하는 중 오류가 발생했습니다.";
  }
};

export const getComparisonAnalysis = async (
  products: AdProduct[],
  filters: CampaignFilter
): Promise<ComparisonAnalysisResponse | string> => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `당신은 B2B 광고 플랫폼 'Pitch Base'의 전문 마케팅 분석가입니다. 
여러 광고 상품을 비교 분석하여 마케터의 캠페인 목표에 가장 적합한 상품을 추천하고 그 이유를 논리적으로 설명해야 합니다.
응답은 반드시 지정된 JSON 형식이어야 하며, 한국어로 작성하세요.`;

  const productsData = products.map(p => ({
    title: p.title,
    category: p.category,
    price: p.priceRange,
    objectives: p.objectives,
    targeting: p.targetDetail,
    creative: p.creativeDetail
  }));

  const prompt = `
    다음은 마케터가 선택한 비교 대상 상품들입니다:
    ${JSON.stringify(productsData, null, 2)}

    캠페인 목표: ${filters.objective}
    예산: ${filters.minBudget}만원 ~ ${filters.maxBudget}만원

    이 상품들을 비교 분석하여 다음 항목을 포함한 리포트를 작성해주세요:
    1. 전체적인 비교 총평 (overallVerdict)
    2. 주요 비교 포인트 3가지 (comparisonPoints: title, description)
    3. 이 캠페인에 가장 적합한 '최고의 선택' 상품명과 짧은 이유 (bestChoice)
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallVerdict: { type: Type.STRING },
            comparisonPoints: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["title", "description"]
              }
            },
            bestChoice: { type: Type.STRING }
          },
          required: ["overallVerdict", "comparisonPoints", "bestChoice"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as ComparisonAnalysisResponse;
    }
    return "분석 결과를 가져오지 못했습니다.";
  } catch (error) {
    console.error("Gemini Comparison Error:", error);
    return "분석 중 오류가 발생했습니다.";
  }
};

export const getMarketingAdvisorStrategy = async (
  situation: string,
  url?: string
): Promise<CampaignRecommendationResponse | string> => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `당신은 B2B 광고 플랫폼 'Pitch Base'의 전문 마케팅 컨설턴트 'AI 마케팅 어드바이저'입니다. 
광고를 처음 접하거나 마케팅 전략 수립에 어려움을 겪는 사용자를 위해 친절하고 전문적인 전략 브리핑을 제공해야 합니다.
사용자의 상황 설명과 웹사이트 URL(제공된 경우)을 분석하여 맞춤형 광고 전략과 적합한 광고 상품 3가지를 추천하세요.
응답은 반드시 지정된 JSON 형식이어야 하며, 한국어로 작성하세요.`;

  const prompt = `
    사용자가 마케팅 전략 제안을 요청했습니다.
    
    사용자 상황: ${situation}
    홈페이지 URL: ${url || "제공되지 않음"}

    위 정보를 바탕으로 다음 내용을 포함한 전략 브리핑을 작성해주세요:
    1. 사용자의 현재 상황에 대한 분석 및 마케팅 방향성 요약 (summary)
    2. 추천하는 구체적인 광고 상품 유형 3가지와 그 이유 (recommendations: type, reason)
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { 
              type: Type.STRING, 
              description: "마케팅 전략 브리핑 요약" 
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  reason: { type: Type.STRING }
                },
                required: ["type", "reason"]
              },
              description: "추천 광고 상품 3가지"
            }
          },
          required: ["summary", "recommendations"]
        }
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as CampaignRecommendationResponse;
    }
    return "전략 제안을 생성하지 못했습니다.";
  } catch (error) {
    console.error("Marketing Advisor Error:", error);
    return "죄송합니다. 전략을 생성하는 중 오류가 발생했습니다.";
  }
};
