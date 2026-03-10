import React, { useState } from 'react';
import { AdProduct, CampaignFilter } from '../types';
import { getComparisonAnalysis, ComparisonAnalysisResponse } from '../services/geminiService';

interface ComparisonDashboardProps {
  products: AdProduct[];
  filters: CampaignFilter;
  onBack: () => void;
  onRemove: (id: string) => void;
  onReset: () => void;
  onOpenRequest: () => void;
}

const ComparisonDashboard: React.FC<ComparisonDashboardProps> = ({ products, filters, onBack, onRemove, onReset, onOpenRequest }) => {
  const [analysis, setAnalysis] = useState<ComparisonAnalysisResponse | string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAIAnalysis = async () => {
    setLoading(true);
    const result = await getComparisonAnalysis(products, filters);
    setAnalysis(result);
    setLoading(false);
  };

  const SectionHeader = ({ number, title }: { number: string; title: string }) => (
    <div className="bg-[#F9FAFB] border-b border-gray-100 w-full px-4 md:px-6 py-4 sticky left-0 z-30">
      <div className="text-[14px] md:text-[16px] font-bold text-gray-500 uppercase tracking-normal">
        {number}. {title}
      </div>
    </div>
  );

  const RowHeader = ({ label, subLabel }: { label: string; subLabel: string }) => (
    <div className="w-32 md:w-64 shrink-0 px-4 md:px-6 flex flex-col justify-center border-r border-gray-100 bg-white sticky left-0 z-20">
      <div className="font-bold text-xs md:text-[14px] text-gray-900 tracking-normal">{label}</div>
      <div className="text-[9px] md:text-[10px] font-bold text-gray-300 uppercase tracking-normal mt-0.5">{subLabel}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-44 animate-in fade-in duration-500">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-[100]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-20 md:h-24 flex justify-between items-center">
          <div className="flex items-center gap-4 md:gap-6">
            <button 
              onClick={onBack} 
              className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-gray-100 flex items-center justify-center text-gray-300 hover:text-gray-600 hover:border-gray-300 transition-all active:scale-90"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h1 className="font-bold text-lg md:text-2xl text-gray-900 tracking-normal mb-1">상품비교 대시보드</h1>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">
                  {products.length}개 상품 분석 중
                </span>
                <span className="text-gray-200 text-xs">|</span>
                <span className="text-[12px] font-bold text-gray-400">
                  목적: {filters.objective}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleAIAnalysis}
              disabled={loading}
              className="h-9 md:h-10 px-4 md:px-5 bg-blue-600 rounded-lg text-[12px] font-bold text-white hover:bg-blue-700 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              )}
              AI 비교 분석
            </button>
            <button className="h-9 md:h-10 px-4 md:px-5 border border-gray-200 rounded-lg text-[12px] font-bold text-gray-900 hover:bg-gray-50 transition-all flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              링크 복사
            </button>
            <button className="h-9 md:h-10 px-4 md:px-5 bg-[#111827] rounded-lg text-[12px] font-bold text-white hover:bg-black transition-all flex items-center gap-2">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              팀 공유하기
            </button>
          </div>
        </div>
      </header>
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-12">
        {analysis && (
          <div className="mb-12 bg-white rounded-2xl border border-blue-100 shadow-sm overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="bg-blue-600 px-6 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h3 className="text-white font-bold">AI 비교 분석 리포트</h3>
              </div>
              <button onClick={() => setAnalysis(null)} className="text-white/60 hover:text-white">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-8">
              {typeof analysis === 'string' ? (
                <p className="text-gray-600">{analysis}</p>
              ) : (
                <div className="grid sm:grid-cols-3 gap-6">
                  {analysis.comparisonPoints.map((point, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="text-blue-600 font-bold text-[13px]">{point.title}</div>
                      <p className="text-gray-500 text-[12px] leading-relaxed">{point.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-hidden">
            <div className="w-full">
              <div className="flex border-b border-gray-100 bg-white">
                <div className="w-32 md:w-64 shrink-0 p-4 md:p-6 flex flex-col justify-start border-r border-gray-100 bg-white sticky left-0 z-40">
                  <div className="h-8 mb-4" /> {/* Spacer for X button alignment */}
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 leading-none tracking-normal mb-1">분류 항목</h3>
                  <span className="text-[10px] md:text-[11px] text-gray-400 font-bold uppercase tracking-normal">COMPARISON</span>
                </div>
                {products.map((product) => (
                  <div key={product.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 relative group bg-white">
                    <div className="flex flex-col">
                      <div className="h-8 flex justify-end items-center mb-4">
                        <button 
                          onClick={() => onRemove(product.id)} 
                          className="w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-300 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all shadow-sm"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                      </div>
                      <div className="space-y-4">
                        <div className="aspect-[16/10] rounded-lg overflow-hidden bg-gray-100 border border-gray-200 relative">
                          <img src={product.imageUrl} className="w-full h-full object-cover" alt={product.title} />
                        </div>
                        <div className="space-y-0.5">
                          <h3 className="font-bold text-[15px] md:text-[17px] text-gray-900 leading-tight line-clamp-2 tracking-normal">{product.title}</h3>
                          <div className="text-[10px] md:text-[11px] font-bold text-gray-400 uppercase tracking-normal">공급자: {product.companyName}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <SectionHeader number="01" title="비용 및 과금 모델" />
              <div className="flex border-b border-gray-50 bg-white">
                <RowHeader label="최소 집행 예산" subLabel="MIN_BUDGET" />
                {products.map((p) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="text-[14px] md:text-[15px] font-medium text-gray-700 tracking-normal">{p.minBudget.toLocaleString()}원</div>
                    <div className="text-[10px] md:text-[11px] text-gray-400 font-medium mt-1">만원 단위: {p.minBudget}만원</div>
                  </div>
                ))}
              </div>
              <div className="flex border-b border-gray-50 bg-white">
                <RowHeader label="과금 방식" subLabel="PRICING_MODEL" />
                {products.map((p, idx) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="text-[14px] md:text-[15px] font-medium text-gray-700">
                      {p.billingMethod || 'CPV (조회당)'}
                    </div>
                    <p className="mt-1.5 text-[11px] md:text-[12px] font-medium text-gray-400 leading-relaxed">
                      {p.pricingDetailDesc || '매체사 기준 과금 방식'}
                    </p>
                  </div>
                ))}
              </div>

              <SectionHeader number="02" title="타겟팅 및 캠페인 목적" />
              <div className="flex border-b border-gray-50 bg-white">
                <RowHeader label="주요 타겟 한 줄" subLabel="TARGET_SUMMARY" />
                {products.map((p) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="text-[14px] md:text-[15px] font-medium text-gray-700 leading-relaxed">
                      "{p.targetOptions || '타겟 정보가 없습니다.'}"
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex border-b border-gray-50 bg-white">
                <RowHeader label="타겟팅 옵션" subLabel="TARGET_OPTION" />
                {products.map((p) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="text-[14px] md:text-[15px] font-medium text-gray-700 leading-relaxed">
                      {p.targetDetail || '기본 타겟팅 제공'}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex border-b border-gray-50 bg-white">
                <RowHeader label="캠페인 목적" subLabel="PURPOSE_SUMMARY" />
                {products.map((p, idx) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="text-[14px] md:text-[15px] font-medium text-gray-700">
                      {p.purposes || '브랜딩/인지'}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex border-b border-gray-50 bg-white">
                <RowHeader label="태그" subLabel="TAGS" />
                {products.map((p) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map(tag => (
                        <span key={tag} className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">#{tag}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex border-b border-gray-50 bg-white">
                <RowHeader label="레퍼런스 업종" subLabel="REFERENCE_HISTORY" />
                {products.map((p) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="text-[14px] md:text-[15px] font-medium text-gray-700 leading-relaxed">
                      {p.referenceDetail && p.referenceDetail.length > 0 
                        ? p.referenceDetail.join(', ') 
                        : '다양한 업종 집행 가능'}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex border-b border-gray-50 bg-white">
                <RowHeader label="노출 매체" subLabel="PLATFORMS" />
                {products.map((p) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="text-[14px] md:text-[15px] font-medium text-gray-700 leading-relaxed">
                      {p.executionArea || p.category}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex border-b border-gray-50 bg-white">
                <RowHeader label="소재 정보" subLabel="CREATIVE" />
                {products.map((p) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 002 2v8a2 2 0 002 2z" />
                      </svg>
                      <span className="text-[14px] md:text-[15px] font-medium text-gray-700">{p.creativeDetail || '동영상/이미지'}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex bg-white">
                <RowHeader label="광고 재활용" subLabel="IS_PA_AVAILABLE" />
                {products.map((p) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="flex items-center gap-2">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${p.recyclingAvailable?.includes('가능') ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className={`text-[14px] md:text-[15px] font-medium ${p.recyclingAvailable?.includes('가능') ? 'text-gray-700' : 'text-gray-400'}`}>
                        {p.recyclingAvailable || '불가능'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <SectionHeader number="04" title="상품비교 추가정보" />
              <div className="flex border-b border-gray-50 bg-white">
                <RowHeader label="과금 상세 설명" subLabel="PRICING_DETAIL" />
                {products.map((p) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="text-[14px] md:text-[15px] font-medium text-gray-700 leading-relaxed">
                      {p.pricingDetailDesc || '-'}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex border-b border-gray-50 bg-white">
                <RowHeader label="추천 시나리오" subLabel="SCENARIO" />
                {products.map((p) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="text-[14px] md:text-[15px] font-medium text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {p.scenarioDetail || '-'}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex bg-white">
                <RowHeader label="진행전 체크사항" subLabel="CAUTION" />
                {products.map((p) => (
                  <div key={p.id} className="flex-1 p-4 md:p-6 border-r border-gray-100 last:border-r-0 bg-white">
                    <div className="text-[14px] md:text-[15px] font-medium text-gray-700 leading-relaxed">
                      {p.cautionDetail || '-'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 py-6 z-[110]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-5">
            <div className="flex -space-x-4">
              {products.map(p => (
                <div key={p.id} className="w-12 h-12 rounded-lg border-4 border-white overflow-hidden bg-gray-100 shrink-0">
                  <img src={p.imageUrl} className="w-full h-full object-cover" alt={p.title} />
                </div>
              ))}
            </div>
            <span className="text-lg md:text-xl font-bold text-gray-900 tracking-normal block"><span className="text-blue-600">{products.length}</span>개 상품 비교 분석됨</span>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button onClick={onReset} className="flex-1 md:w-36 h-14 bg-white border border-gray-200 rounded-lg font-bold text-gray-500 hover:bg-gray-50 transition-all active:scale-95">초기화</button>
            <button onClick={onOpenRequest} className="flex-[2] md:w-72 h-14 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-3 group">
              통합 제안 요청 보내기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonDashboard;
