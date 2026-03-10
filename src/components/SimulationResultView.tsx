import React from 'react';
import { AdProduct, CampaignFilter } from '../types';
import { Users, Target, CheckSquare, Square } from 'lucide-react';
import SearchBar from './SearchBar';
import SearchPopoverContent from './SearchPopoverContent';

interface SimulationResultViewProps {
  products: AdProduct[];
  filters: CampaignFilter;
  onProductClick: (product: AdProduct) => void;
  onSearch: (filters: CampaignFilter) => void; // Add this
  selectedForComparison: AdProduct[];
  onToggleComparison: (product: AdProduct) => void;
  onCompare: () => void;
  onClearComparison: () => void;
  onOpenRequest: () => void;
}

const SimulationResultView: React.FC<SimulationResultViewProps> = ({
  products,
  filters,
  onProductClick,
  onSearch, // Add this
  selectedForComparison,
  onToggleComparison,
  onCompare,
  onClearComparison,
  onOpenRequest,
}) => {
  const [activeModifyTab, setActiveModifyTab] = React.useState<'objective' | 'budget' | 'schedule' | null>(null);
  const [localFilters, setLocalFilters] = React.useState<CampaignFilter>(filters);

  React.useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8">
      {/* Search Summary & Edit */}
      <div className="relative max-w-[768px] mb-6">
        <div className="flex items-center justify-between bg-white p-4 rounded-full border border-gray-100 shadow-sm">
          <div className="flex gap-2">
            <button onClick={() => setActiveModifyTab('objective')} className="px-4 py-1.5 bg-gray-100 rounded-full text-xs font-bold text-gray-700 hover:bg-gray-200 transition-colors flex items-center gap-1">
              {localFilters.objective} <span className="text-[10px]">▼</span>
            </button>
            <button onClick={() => setActiveModifyTab('budget')} className="px-4 py-1.5 bg-gray-100 rounded-full text-xs font-bold text-gray-700 hover:bg-gray-200 transition-colors flex items-center gap-1">
              {localFilters.minBudget}~{localFilters.maxBudget}만원 <span className="text-[10px]">▼</span>
            </button>
            <button onClick={() => setActiveModifyTab('schedule')} className="px-4 py-1.5 bg-gray-100 rounded-full text-xs font-bold text-gray-700 hover:bg-gray-200 transition-colors flex items-center gap-1">
              {localFilters.schedule} <span className="text-[10px]">▼</span>
            </button>
          </div>
          <button onClick={() => setActiveModifyTab('objective')} className="px-4 text-sm font-bold text-blue-600 hover:text-blue-700">필터 재설정</button>
        </div>

        {activeModifyTab && (
          <>
            <div className="fixed inset-0 z-[90]" onClick={() => setActiveModifyTab(null)} />
            <div className="absolute top-full left-0 mt-2 z-[100]">
              <SearchPopoverContent 
                activeTab={activeModifyTab} 
                filters={localFilters} 
                setFilters={(newFilters) => {
                    setLocalFilters(typeof newFilters === 'function' ? newFilters(localFilters) : newFilters);
                    onSearch(typeof newFilters === 'function' ? newFilters(localFilters) : newFilters);
                    setActiveModifyTab(null);
                }} 
                onClose={() => setActiveModifyTab(null)} 
              />
            </div>
          </>
        )}
      </div>

      {/* Refinement Filters */}
      <div className="flex gap-2 mb-8">
        {['인증 상품만', '예산 내 가능', '운영 대행 포함', 'SNS/인플루언서'].map((filter) => (
          <button 
            key={filter} 
            className="px-4 py-2 bg-white rounded-full border border-gray-200 text-xs font-bold text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors"
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => onProductClick(product)}
              className="bg-white rounded-2xl border border-gray-100 p-5 flex gap-5 hover:border-blue-200 transition-all cursor-pointer shadow-sm relative"
            >
              <div className="w-32 h-32 shrink-0 bg-gray-100 rounded-xl overflow-hidden">
                <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1 flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <span className="text-[11px] font-bold text-gray-400">{product.category}</span>
                  {product.isVerified && (
                    <span className="absolute top-5 right-5 bg-blue-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm">
                      인증
                    </span>
                  )}
                </div>
                
                <h3 className="text-[16px] font-bold text-gray-900 line-clamp-1 leading-tight tracking-tight">{product.title}</h3>
                
                <p className="text-[12px] text-gray-500 line-clamp-2">{product.summary}</p>
                
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${product.fitScore === 'HIGH' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                      목적 적합도: {product.fitScore === 'HIGH' ? '높음' : '보통'}
                    </span>
                    {product.tags?.slice(0, 3).map(tag => (
                      <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-bold">#{tag}</span>
                    ))}
                  </div>

                  <button 
                    onClick={(e) => { e.stopPropagation(); onToggleComparison(product); }}
                    className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-blue-600"
                  >
                    {selectedForComparison.find(p => p.id === product.id) ? (
                      <CheckSquare className="w-4 h-4 text-blue-600" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                    비교담기
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      <div className="lg:col-span-1">
        <div className="sticky top-24 space-y-6">
          <div className="bg-gray-900 rounded-2xl p-6 text-white">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              📢 시뮬레이션 결과 요약
            </h3>
            <p className="text-sm text-gray-300 mb-6 leading-relaxed">
              설정하신 "{filters.objective}" 목적과 "{filters.maxBudget}만원 이하" 예산에서는,<br/>
              고객 행동 유도에 강한 인스타그램 릴스와 퍼포먼스 광고 조합이 가장 효율적입니다.
            </p>
            <div className="border-t border-gray-700 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">추천 상품 수</span>
                <span className="font-bold text-blue-400">{products.length}개</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
            <h4 className="font-bold text-blue-900 mb-2">마음에 드는 상품이 있나요?</h4>
            <p className="text-xs text-blue-600 mb-6">최대 3개 상품을 선택하여 상세 스펙을 비교하거나, 바로 제안을 요청해보세요.</p>
            <button 
              onClick={onOpenRequest}
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-all"
            >
              선택 상품 제안 요청
            </button>
          </div>
        </div>
      </div>
    </div>
      {selectedForComparison.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 py-4 z-[60] shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)]">
          <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="font-bold text-gray-900">비교함</span>
              <div className="flex -space-x-2">
                {selectedForComparison.map((p) => (
                  <div key={p.id} className="w-10 h-10 rounded-lg border-2 border-white bg-gray-100 overflow-hidden">
                    <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                  </div>
                ))}
                {[...Array(Math.max(0, 3 - selectedForComparison.length))].map((_, i) => (
                  <div key={i} className="w-10 h-10 rounded-lg border-2 border-white border-dashed bg-gray-50 flex items-center justify-center text-gray-300 font-bold text-sm">+</div>
                ))}
              </div>
              <span className="text-sm font-bold text-gray-600">{selectedForComparison.length} / 3개 선택됨</span>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={onClearComparison} className="text-sm font-bold text-gray-400 hover:text-gray-600">초기화</button>
              <button onClick={onCompare} className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-black transition-all">비교하기</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SimulationResultView;
