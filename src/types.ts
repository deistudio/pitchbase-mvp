export interface AdProduct {
  id: string;
  title: string;
  companyName: string;
  category: string;
  subCategory?: string; // 세부 유형 (예: 인플루언서)
  rating: number;
  tags: string[];
  priceRange: string;
  minBudget: number; // 최소 집행 예산 (만원 단위)
  imageUrl: string;
  isVerified: boolean;
  summary: string; // 상품 한 줄 요약
  description: string; // 상품 상세 설명
  targetOptions: string; // 주요 타깃 옵션 (예: 2030 여성, 뷰티)
  purposes: string; // 대표 활용 목적 (예: 브랜딩 + 전환 보조)
  // 상세 페이지용 추가 필드
  cpm?: string;
  reach?: string;
  billingMethod?: string;
  objectives?: string[];
  // 검색 결과용 추가 필드
  fitScore?: 'HIGH' | 'MID' | 'LOW';
  recommendationReason?: string;
  // 비교 대시보드용 추가 필드 (MVP용)
  pricingModelDetail?: string;
  pricingDetailDesc?: string;
  targetDetail?: string;
  creativeDetail?: string;
  executionArea?: string;
  recyclingAvailable?: string;
  referenceDetail?: string[];
  reportDetail?: string;
  cautionDetail?: string;
  scenarioDetail?: string;
  industries?: string[];
  industryOther?: string;
  isNew?: boolean;
  isPromotion?: boolean;
  managerName?: string;
  managerContact?: string;
  managerEmail?: string;
  website?: string;
}

export type CategoryType = 'ALL' | 'NEW' | 'PROMO' | 'SNS' | 'APP_PLATFORM' | 'ONLINE_CONTENT' | 'DOOH_OFFLINE' | 'ETC';

export interface CampaignFilter {
  brandName: string;
  objective: string;
  minBudget: string;
  maxBudget: string;
  schedule: string;
  scheduleType: 'FIX' | 'FLEX';
}

export type ViewState = 'HOME' | 'SEARCH_RESULTS' | 'DETAIL' | 'COMPARISON' | 'REQUEST_PROPOSAL' | 'ADMIN' | 'PARTNER_ONBOARDING';
