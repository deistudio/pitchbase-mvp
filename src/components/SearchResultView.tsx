import React from 'react';
import { AdProduct, CampaignFilter } from '../types';

interface SearchResultViewProps {
  products: AdProduct[];
  filters: CampaignFilter;
  onProductClick: (product: AdProduct) => void;
  onModifySearch: () => void;
  selectedForComparison: AdProduct[];
  onToggleComparison: (product: AdProduct) => void;
  onCompare: () => void;
  onOpenRequest: () => void;
  onClearComparison?: () => void;
}

const SearchResultView: React.FC<SearchResultViewProps> = ({ 
    products, 
    filters, 
    onProductClick, 
    onModifySearch,
    selectedForComparison,
    onToggleComparison,
    onCompare,
    onOpenRequest,
    onClearComparison
}) => {
  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-40">
      <div className="bg-white border-b border-gray-200 py-4 sticky top-[64px] md:top-[88px] z-30">
          <div className="max-w-[1440px] mx-auto px-4 md:px-8 flex items-center justify-between">
              <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                  <button className="whitespace-nowrap px-5 py-2 border border-gray-200 rounded-lg text-xs font-bold bg-white text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-all flex items-center gap-2 group">
                      <svg className="w-3.5 h-3.5 text-blue-500 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" /></svg>
                      인증 상품만
                  </button>
                  <button className="whitespace-nowrap px-5 py-2 border border-gray-200 rounded-lg text-xs font-bold bg-gray-50 text-gray-500 hover:bg-white hover:border-blue-300 transition-all">예산 내 가능</button>
                  <button className="whitespace-nowrap px-5 py-2 border border-gray-200 rounded-lg text-xs font-bold bg-gray-50 text-gray-500 hover:bg-white hover:border-blue-300 transition-all">운영 대행 포함</button>
              </div>
              <div className="hidden md:block text-[11px] text-gray-400 font-bold uppercase tracking-widest">
                  Found <span className="text-gray-900 font-bold">{products.length} Products</span>
              </div>
          </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        <div className="lg:col-span-2 space-y-5 md:space-y-6">
            {products.map((product) => (
                <div 
                    key={product.id}
                    onClick={() => onProductClick(product)}
                    className={`bg-white rounded-lg border ${product.fitScore === 'HIGH' ? 'border-blue-100' : 'border-gray-100'} p-6 flex flex-col md:flex-row gap-6 md:gap-8 hover:border-blue-300 transition-all duration-500 cursor-pointer group relative shadow-sm items-start`}
                >
                    <div className="w-full md:w-56 h-56 md:h-48 shrink-0 bg-gray-100 rounded-lg overflow-hidden relative border border-gray-100">
                        <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                    </div>

                    <div className="flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <span className="text-[10px] text-gray-300 font-bold uppercase tracking-widest mb-1.5 block leading-none">{product.category} / {product.subCategory || 'SNS'}</span>
                                <h3 className="font-bold text-xl text-gray-900 leading-tight group-hover:text-blue-600 transition-colors line-clamp-1 tracking-tighter">
                                  {product.title}
                                </h3>
                            </div>
                            {product.isVerified && (
                                <span className="bg-blue-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm">인증</span>
                            )}
                        </div>

                        <div className="bg-[#F8F9FA] rounded-lg p-5 mb-5 space-y-4">
                            <div className="flex flex-col items-end gap-1">
                                <span className="text-[10px] font-bold text-gray-300">대행 핸들링</span>
                                <span className="text-[16px] font-extrabold text-gray-900">{product.priceRange}</span>
                            </div>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                            <div className="flex items-center gap-5">
                                <span className="text-[11px] font-bold text-gray-300">(주)피치미디어</span>
                                <div className="flex items-center gap-2 text-blue-600">
                                    <div className="w-4 h-4 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                                      <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                                          <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-2 14.5l-3.5-3.5 1.41-1.41L10 13.67l5.09-5.09L16.5 10l-6.5 6.5z"/>
                                      </svg>
                                    </div>
                                    <span className="text-[11px] font-bold">공식 파트너</span>
                                </div>
                            </div>
                            
                            <div className="hidden md:block" onClick={(e) => { e.stopPropagation(); onToggleComparison(product); }}>
                                <label className="flex items-center gap-3 cursor-pointer group/check">
                                    <div className={`w-6 h-6 rounded-lg border-2 transition-all flex items-center justify-center ${selectedForComparison.find(p => p.id === product.id) ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-200 group-hover/check:border-blue-400'}`}>
                                        {selectedForComparison.find(p => p.id === product.id) && (
                                            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </div>
                                    <span className={`text-[12px] font-bold transition-colors ${selectedForComparison.find(p => p.id === product.id) ? 'text-blue-600' : 'text-gray-300 group-hover/check:text-blue-500'}`}>
                                      {selectedForComparison.find(p => p.id === product.id) ? '비교 담김' : '비교 담기'}
                                    </span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-44 space-y-8">
                <div className="bg-slate-900 rounded-lg p-10 text-white border border-slate-800 overflow-hidden relative shadow-2xl">
                    <div className="flex items-center justify-between mb-8 relative z-10">
                        <h3 className="font-bold text-xl tracking-tighter uppercase italic">Analysis Result</h3>
                        <div className="w-12 h-12 bg-blue-600/30 rounded-lg flex items-center justify-center border border-blue-500/30">
                            <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                    </div>
                    <p className="text-[15px] font-medium text-slate-400 leading-relaxed mb-10 relative z-10">
                        설정하신 <span className="text-white font-bold underline decoration-blue-500 underline-offset-4">"{filters.objective}"</span> 목적과 <span className="text-white font-bold">"{filters.maxBudget}만원"</span> 예산에서는,<br/><br/>
                        고객 행동 유도에 강한 <span className="text-blue-400 font-bold">인스타그램 릴스</span>와 <span className="text-blue-400 font-bold">퍼포먼스 광고</span> 조합이 압도적인 효율을 보여줍니다.
                    </p>
                    <div className="space-y-4 pt-8 border-t border-slate-800 relative z-10">
                        <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Expected Reach</span>
                            <span className="text-lg font-bold text-white tracking-tight">150,000+</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Recommendation</span>
                            <span className="text-lg font-bold text-blue-400">{products.length} Items</span>
                        </div>
                    </div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-10">
                    <h4 className="font-bold text-blue-900 text-xl mb-4 tracking-tighter">어떤 상품을 제안받을까요?</h4>
                    <p className="text-[13px] font-bold text-blue-600/70 mb-10 leading-relaxed">최대 3개 상품을 선택하여 상세 스펙을 비교하거나, 바로 통합 제안을 요청해보세요.</p>
                    <button onClick={onOpenRequest} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-lg transition-all flex justify-center items-center gap-3 group active:scale-95 text-lg">
                        <svg className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        통합 제안 요청하기
                    </button>
                </div>
            </div>
        </div>
      </div>

      {selectedForComparison.length > 0 && (
        <div className="hidden md:block fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 py-5 z-[60] animate-in slide-in-from-bottom-full duration-500 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
            <div className="max-w-[1440px] mx-auto px-4 md:px-8 flex items-center justify-between gap-6">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-3 shrink-0">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M5 19.29h2.14v-6.43H5v6.43zm4.29 0h2.14V4.71H9.29v14.58zm4.28 0h2.14V10.71h-2.14v8.58zm4.29 0H20v-4.29h-2.14v4.29z"/>
                            </svg>
                        </div>
                        <span className="font-bold text-gray-900 text-lg tracking-tight">비교함</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex -space-x-2">
                            {selectedForComparison.map((p) => (
                                <div key={p.id} className="w-12 h-12 rounded-lg border-2 border-white bg-gray-100 overflow-hidden shrink-0">
                                    <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                                </div>
                            ))}
                            {[...Array(Math.max(0, 3 - selectedForComparison.length))].map((_, i) => (
                                <div key={i} className="w-12 h-12 rounded-lg border-2 border-white border-dashed bg-gray-50 flex items-center justify-center text-gray-200 text-xl font-bold shrink-0"></div>
                            ))}
                        </div>
                        <div className="text-[13px] font-bold text-gray-400">
                            <span className="text-blue-600">{selectedForComparison.length}</span> / 3개 선택됨
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-6 shrink-0">
                    <button onClick={onClearComparison} className="text-gray-400 hover:text-gray-600 text-[14px] font-bold transition-colors">초기화</button>
                    <button onClick={onCompare} className="bg-[#111827] text-white px-10 py-3 rounded-lg text-[15px] font-bold hover:bg-black transition-all active:scale-95">비교하기</button>
                </div>
            </div>
        </div>
      )}

      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-md border-t border-gray-100 p-4 pb-6 z-[55] text-center shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)]">
        <p className="text-[11px] font-bold text-gray-500 leading-relaxed px-4">
          한눈에 들어오는 리포트로 비교하고 싶다면?<br/>
          <span className="text-blue-600 font-extrabold">PC 버전에서 제공되는 '상품 비교 대시보드'</span>를 활용해 보세요!
        </p>
      </div>
    </div>
  );
};

export default SearchResultView;
