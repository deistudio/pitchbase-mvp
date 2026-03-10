import React, { useState, useEffect } from 'react';
import CategoryFilter from './CategoryFilter';
import SearchBar from './SearchBar';
import { CategoryType, CampaignFilter, AdProduct, ViewState } from '../types';

interface HeaderProps {
  viewState: ViewState;
  activeCategory: CategoryType;
  onCategoryChange: (id: CategoryType) => void;
  onSearch: (filters: CampaignFilter) => void;
  selectedProduct?: AdProduct | null;
  onGoHome: () => void;
  filters: CampaignFilter;
  onPartnerOnboarding: () => void;
  isSimplified?: boolean;
}

const Header: React.FC<HeaderProps> = ({ 
  viewState, 
  activeCategory, 
  onCategoryChange, 
  onSearch, 
  selectedProduct, 
  onGoHome,
  filters,
  onPartnerOnboarding,
  isSimplified = false
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [initialTab, setInitialTab] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDetailView = viewState === 'DETAIL';
  const isSearchResultView = viewState === 'SEARCH_RESULTS';
  const isPartnerOnboarding = viewState === 'PARTNER_ONBOARDING';
  
  const showSlimSummary = isSearchResultView && isScrolled && !initialTab;

  const handleSlimItemClick = (tabName: string) => {
    setInitialTab(tabName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isPartnerOnboarding) {
    return (
      <header className="sticky top-0 z-[100] bg-white border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center cursor-pointer" onClick={onGoHome}>
            <img 
              src="https://lh3.googleusercontent.com/d/141lHUbPeQ7wxjS1Bf2N3-A0klacKFdf_" 
              alt="PrimeMode" 
              className="h-5 md:h-6 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="bg-gray-100 text-[10px] font-bold text-gray-400 px-2 py-0.5 rounded-lg ml-2">Partners</span>
          </div>
          <button onClick={onGoHome} className="text-sm font-bold text-gray-400 hover:text-gray-900 transition-colors">나가기</button>
        </div>
      </header>
    );
  }

  return (
    <header className={`sticky top-0 z-[100] bg-white/95 backdrop-blur-2xl border-b border-gray-100 transition-all duration-300`}>
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-24 gap-4">
          <div className="flex items-center shrink-0">
            <div className="flex items-center cursor-pointer group" onClick={onGoHome}>
              <img 
                src="https://lh3.googleusercontent.com/d/141lHUbPeQ7wxjS1Bf2N3-A0klacKFdf_" 
                alt="PrimeMode" 
                className="h-5 md:h-6 w-auto object-contain group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>

            {!isSimplified && isDetailView && selectedProduct && (
              <nav className="hidden lg:flex items-center text-[13px] font-bold text-gray-400 gap-3 border-l border-gray-100 pl-8 ml-2 animate-in fade-in slide-in-from-left-4">
                <button onClick={onGoHome} className="hover:text-blue-600 transition-colors tracking-widest">전체</button>
                <svg className="w-3 h-3 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                <span className="text-gray-900 truncate max-w-[150px] font-bold">{selectedProduct.title}</span>
              </nav>
            )}

            {!isSimplified && showSlimSummary && (
              <div className="hidden md:flex items-center gap-4 border-l border-gray-100 pl-8 ml-2 animate-in fade-in slide-in-from-left-4 duration-500">
                <div className="flex items-center bg-gray-50/80 px-2 py-1.5 rounded-lg border border-gray-100 text-[11px] gap-1">
                  <button onClick={() => handleSlimItemClick('objective')} className="px-3 py-1 font-bold text-gray-800 hover:bg-white rounded-lg transition-all">
                    {filters.objective}
                  </button>
                  <span className="w-[1px] h-3 bg-gray-200"></span>
                  <button onClick={() => handleSlimItemClick('budget')} className="px-3 py-1 font-bold text-gray-800 hover:bg-white rounded-lg transition-all">
                    {filters.maxBudget}만
                  </button>
                  <button onClick={() => handleSlimItemClick('objective')} className="ml-1 px-4 py-1.5 bg-blue-600 text-white font-bold rounded-lg flex items-center gap-1.5 transition-all active:scale-95">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    수정
                  </button>
                </div>
              </div>
            )}
          </div>

          {!isSimplified && !isDetailView && !showSlimSummary && (
            <div className="hidden lg:block flex-1 max-w-4xl transition-all duration-500">
              <CategoryFilter 
                activeCategory={activeCategory} 
                onCategoryChange={onCategoryChange} 
                isCompact={true}
              />
            </div>
          )}

          <div className="flex items-center gap-4 md:gap-6 shrink-0">
            <button 
              onClick={onPartnerOnboarding}
              className="hidden md:block text-[13px] font-bold text-slate-400 hover:text-blue-600 transition-colors tracking-tight"
            >
              매체사 입점
            </button>
            <button className="px-4 md:px-6 py-1.5 md:py-2 text-[12px] font-bold bg-[#111827] text-white rounded-lg hover:bg-black transition-all active:scale-95">
              로그인
            </button>
          </div>
        </div>

        {!isSimplified && !isDetailView && (
          <div className={`transition-all duration-500 relative z-[101] ${showSlimSummary ? 'max-h-0 opacity-0 pointer-events-none' : 'max-h-[1000px] opacity-100 pb-6 pt-1'}`}>
            <SearchBar 
              onSearch={onSearch} 
              isCompact={true} 
              initialTab={initialTab}
              onTabOpened={() => setInitialTab(null)}
            />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
