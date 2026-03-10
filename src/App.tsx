import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import SimulationResultView from './components/SimulationResultView';
import ComparisonDashboard from './components/ComparisonDashboard';
import RequestProposal from './components/RequestProposal';
import AdminDashboard from './components/AdminDashboard';
import PartnerOnboarding from './components/PartnerOnboarding';
import AIChatBot from './components/AIChatBot';
import { CATEGORIES } from './constants';
import { MOCK_PRODUCTS } from './mockData';
import { CategoryType, CampaignFilter, AdProduct, ViewState } from './types';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>('HOME');
  const [activeCategory, setActiveCategory] = useState<CategoryType>('ALL');
  const [selectedProduct, setSelectedProduct] = useState<AdProduct | null>(null);
  const [selectedForComparison, setSelectedForComparison] = useState<AdProduct[]>([]);
  const [requestProducts, setRequestProducts] = useState<AdProduct[]>([]);
  const [previousViewState, setPreviousViewState] = useState<ViewState | null>(null);
  const [showAdminHint, setShowAdminHint] = useState(false);
  
  const [allProducts, setAllProducts] = useState<AdProduct[]>(() => {
    try {
      const savedV10 = localStorage.getItem('pitchbase_data_v10');
      if (savedV10) {
        const parsed = JSON.parse(savedV10);
        if (Array.isArray(parsed)) return parsed;
      }
      
      return MOCK_PRODUCTS;
    } catch (e) {
      console.error("Error loading products from localStorage:", e);
      return MOCK_PRODUCTS;
    }
  });

  const [logoClickCount, setLogoClickCount] = useState(0);

  useEffect(() => {
    localStorage.setItem('pitchbase_data_v10', JSON.stringify(allProducts));
  }, [allProducts]);

  const [filters, setFilters] = useState<CampaignFilter>({
    brandName: '',
    objective: '브랜딩 / 인지도',
    minBudget: '100',
    maxBudget: '5000',
    schedule: '2026.01.30 — 2026.02.06',
    scheduleType: 'FIX'
  });

  const handleSearch = (newFilters: CampaignFilter) => {
    setFilters(newFilters);
    setViewState('SEARCH_RESULTS');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    const matches = allProducts.filter(product => {
      // 1. Budget filter
      const minBudget = parseInt(filters.minBudget);
      const maxBudget = parseInt(filters.maxBudget);
      
      if (product.minBudget < minBudget || product.minBudget > maxBudget) {
        return false;
      }

      // 2. Objective filter
      if (filters.objective && !product.purposes.includes(filters.objective)) {
        return false;
      }

      return true;
    }).map(p => ({ ...p, fitScore: 'HIGH' as const }));

    if (matches.length >= 7) {
        return matches;
    }

    // Need to fill
    const fillCount = 7 - matches.length;
    const matchedIds = new Set(matches.map(p => p.id));
    const others = allProducts.filter(p => !matchedIds.has(p.id))
                              .slice(0, fillCount)
                              .map(p => ({ ...p, fitScore: 'MID' as const }));
    
    return [...matches, ...others];
  }, [filters, allProducts]);

  const sections = useMemo(() => {
    if (activeCategory !== 'ALL') {
      const cat = CATEGORIES.find(c => c.id === activeCategory);
      let label = cat?.label || '';
      if (!label) {
        if (activeCategory === 'NEW') label = '신규 광고 상품';
        if (activeCategory === 'PROMO') label = '프로모션 상품';
      }
      return [{
        id: activeCategory,
        label: label,
        products: allProducts.filter(p => {
          if (activeCategory === 'NEW') return p.isNew;
          if (activeCategory === 'PROMO') return p.isPromotion;
          return p.category === activeCategory;
        })
      }];
    }

    // Home view (ALL)
    const homeSections = [
      {
        id: 'NEW',
        label: '신규 광고 상품',
        products: allProducts.filter(p => p.isNew).slice(0, 5)
      },
      {
        id: 'PROMO',
        label: '프로모션 상품',
        products: allProducts.filter(p => p.isPromotion).slice(0, 5)
      }
    ];

    const categorySections = CATEGORIES.filter(c => c.id !== 'ALL').map(cat => ({
      id: cat.id,
      label: cat.label,
      products: allProducts.filter(p => p.category === cat.id).slice(0, 5)
    }));

    return [...homeSections, ...categorySections];
  }, [activeCategory, allProducts]);

  const handleGoHome = () => {
    setViewState('HOME');
    setActiveCategory('ALL');
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductClick = (product: AdProduct) => {
    setPreviousViewState(viewState);
    setSelectedProduct(product);
    setViewState('DETAIL');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOnboardingComplete = (newProduct: AdProduct) => {
    setAllProducts(prev => [newProduct, ...prev]);
    setViewState('HOME');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleComparisonToggle = (product: AdProduct) => {
    setSelectedForComparison(prev => {
      if (prev.find(p => p.id === product.id)) {
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 3) return prev;
      return [...prev, product];
    });
  };

  const handleClearComparison = () => {
    setSelectedForComparison([]);
  };

  const handleCompareClick = () => {
    if (selectedForComparison.length > 0) {
      setViewState('COMPARISON');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenRequest = (products: AdProduct[]) => {
    setPreviousViewState(viewState);
    setRequestProducts(products);
    setViewState('REQUEST_PROPOSAL');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminToggle = () => {
    setLogoClickCount(prev => {
      const next = prev + 1;
      if (next >= 5) {
        setViewState('ADMIN');
        setShowAdminHint(false);
        return 0;
      }
      setShowAdminHint(true);
      setTimeout(() => setShowAdminHint(false), 2000);
      return next;
    });
  };

  if (viewState === 'ADMIN') {
    return <AdminDashboard products={allProducts} onSave={setAllProducts} onBack={handleGoHome} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#F9FAFB] pb-20 md:pb-40">
        {!['COMPARISON', 'REQUEST_PROPOSAL'].includes(viewState) && (
          <Header 
            viewState={viewState}
            activeCategory={activeCategory} 
            onCategoryChange={setActiveCategory} 
            onSearch={handleSearch}
            selectedProduct={selectedProduct}
            onGoHome={handleGoHome}
            filters={filters}
            onPartnerOnboarding={() => setViewState('PARTNER_ONBOARDING')}
            isSimplified={viewState === 'SEARCH_RESULTS'}
          />
        )}
        {viewState === 'DETAIL' && selectedProduct ? (
          <ProductDetail 
            product={selectedProduct} 
            onOpenRequest={() => handleOpenRequest([selectedProduct])}
            isCompared={!!selectedForComparison.find(p => p.id === selectedProduct.id)}
            onToggleComparison={() => handleComparisonToggle(selectedProduct)}
            selectedForComparison={selectedForComparison}
            onCompare={handleCompareClick}
            onBack={() => setViewState(previousViewState || 'HOME')}
          />
        ) : viewState === 'SEARCH_RESULTS' ? (
          <SimulationResultView 
            products={filteredProducts} 
            filters={filters} 
            onProductClick={handleProductClick}
            onSearch={handleSearch}
            selectedForComparison={selectedForComparison}
            onToggleComparison={handleComparisonToggle}
            onCompare={handleCompareClick}
            onClearComparison={handleClearComparison}
            onOpenRequest={() => handleOpenRequest(selectedForComparison)}
          />
        ) : viewState === 'COMPARISON' ? (
          <ComparisonDashboard 
              products={selectedForComparison}
              filters={filters}
              onBack={() => setViewState('SEARCH_RESULTS')}
              onRemove={(id) => setSelectedForComparison(prev => prev.filter(p => p.id !== id))}
              onReset={() => { setSelectedForComparison([]); setViewState('SEARCH_RESULTS'); }}
              onOpenRequest={() => handleOpenRequest(selectedForComparison)}
          />
        ) : viewState === 'REQUEST_PROPOSAL' ? (
          <RequestProposal 
            products={requestProducts}
            filters={filters}
            onBack={() => setViewState(previousViewState || 'HOME')}
            onSuccess={handleGoHome}
          />
        ) : viewState === 'PARTNER_ONBOARDING' ? (
          <PartnerOnboarding 
            onBack={handleGoHome} 
            onComplete={handleOnboardingComplete} 
          />
        ) : (
          <main className="max-w-[1440px] mx-auto px-4 md:px-6 mt-8 md:mt-16 animate-in fade-in duration-500">
            <div className="space-y-20 md:space-y-32">
              {sections.map(section => (
                section.products.length > 0 && (
                  <section key={section.id} id={`section-${section.id}`} className="scroll-mt-64">
                    <div className="flex justify-between items-end mb-6 md:mb-10 px-1">
                      <div>
                        <h2 className="text-2xl md:text-[2rem] font-bold text-gray-900 tracking-tighter leading-none">
                          {section.label.endsWith('상품') ? section.label : `${section.label} 상품`}
                        </h2>
                      </div>
                      <button 
                        onClick={() => {
                          setActiveCategory(section.id as CategoryType);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-[11px] md:text-sm font-bold text-gray-400 hover:text-blue-600 flex items-center gap-2 transition-all group"
                      >
                        더보기
                        <div className="w-6 h-6 md:w-7 md:h-7 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-8">{section.products.map(product => (<ProductCard key={product.id} product={product} onClick={() => handleProductClick(product)} />))}</div>
                  </section>
                )
              ))}
            </div>
          </main>
        )}
      </div>
      {!['COMPARISON', 'REQUEST_PROPOSAL', 'PARTNER_ONBOARDING'].includes(viewState) && <AIChatBot currentFilters={filters} />}
      {!['COMPARISON', 'REQUEST_PROPOSAL', 'PARTNER_ONBOARDING'].includes(viewState) && (
        <footer className="border-t border-gray-100 py-20 md:py-32 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start gap-16 md:gap-12">
              <div className="space-y-8">
                <div className="flex items-center gap-3 cursor-pointer select-none relative group" onClick={handleAdminToggle}>
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                  <span className="text-xl md:text-2xl font-bold text-blue-900 tracking-tighter uppercase">PrimeMode</span>
                  
                  {showAdminHint && (
                    <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold whitespace-nowrap animate-in fade-in slide-in-from-left-2">
                      관리자 모드까지 {5 - logoClickCount}번 더 클릭하세요
                    </div>
                  )}
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-1 text-sm text-gray-500 font-medium leading-relaxed">
                    <p>프라임모드 (PrimeMode) | 대표이사: 강승순</p>
                    <p>사업자등록번호: 123-45-67890 | 통신판매업신고: 제 2024-서울강남-0000호</p>
                    <p>주소: 서울특별시 강남구 테헤란로 123, 4층 (역삼동)</p>
                    <p>이메일: contact@primemode.io | 고객센터: 02-1234-5678</p>
                  </div>
                  <p className="text-xs text-gray-400 font-medium">© 2024 PrimeMode Inc. All rights reserved.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 md:gap-24">
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest">Service</h4>
                  <ul className="space-y-3 text-sm text-gray-400 font-medium">
                    <li><button onClick={handleGoHome} className="hover:text-blue-600 transition-colors">광고 상품 검색</button></li>
                    <li><button className="hover:text-blue-600 transition-colors opacity-50 cursor-not-allowed">시뮬레이션</button></li>
                    <li><button onClick={() => setViewState('COMPARISON')} className="hover:text-blue-600 transition-colors">비교 대시보드</button></li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest">Company</h4>
                  <ul className="space-y-3 text-sm text-gray-400 font-medium">
                    <li><button className="hover:text-blue-600 transition-colors">회사 소개</button></li>
                    <li><button onClick={() => setViewState('PARTNER_ONBOARDING')} className="hover:text-blue-600 transition-colors">파트너십</button></li>
                    <li><button className="hover:text-blue-600 transition-colors">채용</button></li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest">Legal</h4>
                  <ul className="space-y-3 text-sm text-gray-400 font-medium">
                    <li><button className="hover:text-blue-600 transition-colors">이용약관</button></li>
                    <li><button className="hover:text-blue-600 transition-colors">개인정보처리방침</button></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
