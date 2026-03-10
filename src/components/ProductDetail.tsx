import React, { useEffect } from 'react';
import { AdProduct } from '../types';
import { ArrowLeft } from 'lucide-react';

interface ProductDetailProps {
  product: AdProduct;
  onOpenRequest: () => void;
  isCompared: boolean;
  onToggleComparison: () => void;
  selectedForComparison: AdProduct[];
  onCompare: () => void;
  onBack: () => void;
}

const categoryMap: Record<string, string> = {
  'SNS': 'SNS',
  'APP_PLATFORM': '앱/플랫폼',
  'ONLINE_CONTENT': '온라인 콘텐츠',
  'DOOH_OFFLINE': 'DOOH/오프라인',
  'ETC': '기타'
};

const ProductDetail: React.FC<ProductDetailProps> = ({ 
  product, 
  onOpenRequest, 
  isCompared, 
  onToggleComparison,
  selectedForComparison,
  onCompare,
  onBack
}) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product]);

  const previewMaxWidthClass = "max-w-[1440px]";
  const previewLabelStyle = "block text-[11px] font-bold text-gray-600 uppercase tracking-widest mb-1";
  const previewSpecLabelStyle = "block text-[13px] font-bold text-gray-800 uppercase tracking-normal mb-2";

  const displayTitle = product.companyName ? product.title.replace(`[${product.companyName}]`, '').trim() : product.title;
  const displayCategory = categoryMap[product.category] || product.category;

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-40">
      {/* Breadcrumb Header */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className={`${previewMaxWidthClass} mx-auto px-12 flex items-center gap-3`}>
           <button 
             onClick={onBack} 
             className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-all active:scale-95 mr-4"
           >
             <ArrowLeft className="w-5 h-5" />
           </button>
           <span className="text-gray-600 font-bold text-[13px]">전체 광고상품</span>
           <svg className="w-4 h-4 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
           <span className="text-gray-600 font-bold text-[13px]">{displayCategory}</span>
        </div>
      </div>

      <main className={`${previewMaxWidthClass} mx-auto px-12 py-16 space-y-16`}>
        {/* Top Info Section */}
        <section>
           <div className="flex flex-col lg:flex-row gap-16 items-start">
              {/* Image Container */}
              <div className="w-full lg:w-[380px] shrink-0">
                 <div className="aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden shadow-inner border border-gray-100">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={displayTitle} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-xl">No Image</div>
                    )}
                 </div>
              </div>
              
              {/* Info Container */}
              <div className="flex-1">
                 <div className="lg:h-[285px] flex flex-col">
                    <div>
                       <div className="text-blue-600 font-bold text-[15px] mb-3">
                          {displayCategory} {product.subCategory && `/ ${product.subCategory}`}
                       </div>
                       <h1 className="text-[36px] font-bold text-gray-900 mb-1.5 leading-[1.15] tracking-tighter">{displayTitle}</h1>
                       <p className="text-gray-500 text-[17px] font-medium leading-relaxed mb-6 max-w-3xl line-clamp-2">{product.summary}</p>
                    </div>
                    
                    <div className="flex-1 flex items-center pb-3">
                       <div className="flex gap-2">
                          {(product.tags && product.tags.length > 0 ? product.tags : ['추천상품']).map(tag => (
                             <span key={tag} className="px-4 py-2 bg-blue-50 border border-blue-100 text-blue-600 font-bold text-[13px] rounded-lg hover:bg-blue-100 transition-colors">#{tag.replace(/^#/, '')}</span>
                          ))}
                       </div>
                    </div>
                    
                    {/* Metrics Box */}
                    <div className="bg-white rounded-lg border border-gray-100 shadow-sm grid grid-cols-[18%_18%_32%_32%] overflow-hidden">
                       <div className="p-6 border-r border-gray-50 flex flex-col justify-center">
                          <span className={previewLabelStyle}>최소 집행 예산</span>
                          <span className="text-[17px] font-bold text-gray-900 whitespace-nowrap">{product.minBudget.toLocaleString()}만원</span>
                       </div>
                       <div className="p-6 border-r border-gray-50 flex flex-col justify-center">
                          <span className={previewLabelStyle}>과금 방식</span>
                          <span className="text-[17px] font-bold text-gray-900 whitespace-nowrap">{product.billingMethod || '협의'}</span>
                       </div>
                       <div className="p-6 border-r border-gray-50 flex flex-col justify-center">
                          <span className={previewLabelStyle}>캠페인 목적</span>
                          <span className="text-[17px] font-bold text-gray-900 whitespace-nowrap truncate block">
                             {product.purposes}
                          </span>
                       </div>
                       <div className="p-6 flex flex-col justify-center">
                          <span className={previewLabelStyle}>주요 타겟</span>
                          <span className="text-[17px] font-bold text-gray-900 whitespace-nowrap truncate block">{product.targetOptions}</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-16 pt-12 border-t border-gray-100">
           <div className="flex-1 space-y-24">
              <section className="animate-in fade-in duration-500">
                 <h2 className="text-[26px] font-bold text-gray-900 mb-10">상품 상세 소개</h2>
                 <div className="bg-white rounded-lg border border-gray-50 p-12 text-gray-700 text-[17px] font-medium leading-[1.9] whitespace-pre-wrap shadow-sm">
                    {product.description || '상세 설명이 없습니다.'}
                 </div>
              </section>

              <section className="animate-in fade-in duration-500">
                 <h2 className="text-[26px] font-bold text-gray-900 mb-10">운영 및 기술 스팩</h2>
                 <div className="bg-white rounded-lg border border-gray-50 p-12 space-y-12 shadow-sm">
                    <div className="grid grid-cols-2 gap-x-20 gap-y-12">
                       <div className="space-y-1">
                          <span className={previewSpecLabelStyle}>노출 매체</span>
                          <p className="text-[18px] font-bold text-gray-900">{displayCategory} {product.subCategory ? `/ ${product.subCategory}` : ''}</p>
                       </div>
                       <div className="space-y-1">
                          <span className={previewSpecLabelStyle}>집행 지역/범위</span>
                          <p className="text-[18px] font-bold text-gray-900">{product.executionArea || '국내 전국 단위'}</p>
                       </div>
                       <div className="space-y-1">
                          <span className={previewSpecLabelStyle}>타겟팅 옵션</span>
                          <p className="text-[18px] font-bold text-gray-900">{product.targetDetail || '성별, 연령, 관심사, 행동 데이터'}</p>
                       </div>
                       <div className="space-y-1">
                          <span className={previewSpecLabelStyle}>소재 정보</span>
                          <p className="text-[18px] font-bold text-gray-900">{product.creativeDetail || '동영상 (9:16 세로형)'}</p>
                       </div>
                    </div>
                    <div className="pt-10 border-t border-gray-50">
                       <div className="space-y-4">
                          <span className={previewSpecLabelStyle}>광고 재활용 가능 여부</span>
                          <div className="flex items-center gap-3 text-blue-600 font-bold text-lg">
                             <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                             </div>
                             <span className="text-[17px] font-bold">{product.recyclingAvailable || '가능 (사전 협의 필요)'}</span>
                          </div>
                       </div>
                    </div>
                 </div>
              </section>

              <section className="animate-in fade-in duration-500">
                 <h2 className="text-[26px] font-bold text-gray-900 mb-10">상품비교 추가정보</h2>
                 <div className="bg-white rounded-lg border border-gray-50 p-12 space-y-10 shadow-sm">
                    <div className="space-y-1">
                       <span className={previewSpecLabelStyle}>과금 상세 설명</span>
                       <p className="text-[17px] font-medium text-gray-700 leading-relaxed">{product.pricingDetailDesc || '-'}</p>
                    </div>
                    <div className="space-y-1">
                       <span className={previewSpecLabelStyle}>추천 시나리오</span>
                       <p className="text-[17px] font-medium text-gray-700 leading-relaxed whitespace-pre-wrap">{product.scenarioDetail || '-'}</p>
                    </div>
                    <div className="space-y-1">
                       <span className={previewSpecLabelStyle}>진행전 체크사항</span>
                       <p className="text-[17px] font-medium text-gray-700 leading-relaxed">{product.cautionDetail || '-'}</p>
                    </div>
                 </div>
              </section>

              <section className="animate-in fade-in duration-500">
                 <h2 className="text-[26px] font-bold text-gray-900 mb-10">주요 성공 레퍼런스</h2>
                 <div className="grid grid-cols-2 gap-8">
                    {[
                       { cat: '뷰티/커머스', color: 'pink', title: 'A사 신제품 앰플 런칭', desc: '"예산 3천만원 집행. 릴스 총 조회수 500만 회 달성 및 자사몰 구매 전환율 4.5% 기록."', result: '📈 ROAS 450% 달성' },
                       { cat: '패션/의류', color: 'purple', title: 'B사 시즌 룩북 캠페인', desc: '"예산 1,500만원. 20대 타겟 릴스 \'저장 수\' 10만 건 돌파. 인스타그램 팔로워 2만 명 순증."', result: '✨ 브랜드 인지도 2배 상승' },
                       { cat: 'F&B/맛집', color: 'orange', title: 'C사 신메뉴 출시 프로모션', desc: '"예산 500만원. 지역 타겟 마이크로 인플루언서 50인 시딩. 오프라인 매장 방문 인증샷 1,000건 이상 생성."', result: '📍 로컬 바이럴 효과 극대화' },
                       { cat: 'IT/앱서비스', color: 'blue', title: 'D사 금융 앱 다운로드 캠페인', desc: '"예산 2천만원. 앱 설치 목적(CPI) 릴스 광고 집행. 평균 CPI 800원대로 목표 대비 30% 절감."', result: '📱 일일 신규 설치 3천 건 돌파' },
                       { cat: '라이프스타일', color: 'emerald', title: 'E사 로봇청소기 공동구매', desc: '"예산 5,000만원(현물 포함). 메가 인플루언서 공구 진행. 준비 물량 500대 1시간 만에 완판."', result: '💰 단일 캠페인 매출 2억 원 달성' },
                       { cat: '교육/클래스', color: 'amber', title: 'F사 온라인 강의 수강생 모집', desc: '"예산 800만원. 자기계발 크리에이터 협업 릴스. 무료 특강 신청 랜딩 페이지 유입 2만 명 기록."', result: '🎯 잠재고객 리드(DB) 1,500명 확보' }
                    ].map((ref, idx) => (
                       <div key={idx} className="bg-white rounded-2xl border border-gray-100 p-8 space-y-5 shadow-sm hover:shadow-md transition-all">
                          <div className="flex items-center gap-3">
                             <span className={`
                                ${ref.color === 'pink' ? 'bg-pink-100' : 
                                  ref.color === 'purple' ? 'bg-purple-100' :
                                  ref.color === 'orange' ? 'bg-orange-100' :
                                  ref.color === 'blue' ? 'bg-blue-100' :
                                  ref.color === 'emerald' ? 'bg-emerald-100' :
                                  'bg-amber-100'}
                                text-black text-[11px] font-bold px-3 py-1 rounded-md
                             `}>{ref.cat}</span>
                             <h4 className="font-bold text-gray-900 text-[17px]">{ref.title}</h4>
                          </div>
                          <p className="text-gray-600 text-[16px] font-medium leading-relaxed">{ref.desc}</p>
                          <div className="text-gray-900 font-bold text-[16px] flex items-center gap-2">{ref.result}</div>
                       </div>
                    ))}
                 </div>
              </section>
           </div>

           {/* Sidebar Info Section */}
           <div className="w-full lg:w-[380px] shrink-0">
              <div className="sticky top-40 space-y-8">
                 <div className="bg-white rounded-lg border border-gray-100 p-8 space-y-10 shadow-sm">
                    <div className="flex items-center gap-5">
                       <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100 shrink-0">
                          <svg className="w-8 h-8 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                       </div>
                       <div>
                          <h5 className="text-[22px] font-bold text-gray-900">{product.companyName || '프라임모드'}</h5>
                          <span className="inline-block mt-2 bg-blue-50 text-blue-600 text-[10px] font-extrabold px-2 py-0.5 rounded-lg border border-blue-100 uppercase">광고매체사</span>
                       </div>
                    </div>
                    
                    <div className="space-y-4 pt-4 border-t border-gray-50">
                       <div className="flex justify-between items-center text-[14px] font-bold">
                          <span className="text-gray-600">담당자</span>
                          <span className="text-gray-900">{product.managerName || '홍길동 팀장'}</span>
                       </div>
                       <div className="flex justify-between items-center text-[14px] font-bold">
                          <span className="text-gray-600">연락처</span>
                          <span className="text-gray-900">010-****-****</span>
                       </div>
                       <div className="flex justify-between items-center text-[14px] font-bold">
                          <span className="text-gray-600">이메일</span>
                          <span className="text-gray-900">{product.managerEmail || 'prime@****.com'}</span>
                       </div>
                    </div>

                    <button className="w-full py-5 bg-gray-50 text-gray-600 rounded-lg font-bold text-[14px] hover:bg-gray-100 transition-all flex items-center justify-center gap-3">
                       <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                       매체사 홈페이지 방문
                    </button>
                 </div>

                 <div className="bg-white rounded-lg border border-gray-100 p-5 flex items-center gap-5 group cursor-pointer hover:border-blue-200 transition-all shadow-sm">
                    <div className="w-14 h-14 bg-red-50 rounded-lg flex items-center justify-center text-red-500 border border-red-50">
                       <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
                    </div>
                    <div className="flex-1">
                       <p className="text-[14px] font-bold text-gray-900 truncate">상품소개서.pdf</p>
                       <p className="text-[11px] font-bold text-gray-600">상세 소개서 PDF</p>
                    </div>
                    <svg className="w-5 h-5 text-gray-200 group-hover:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7-7-7" /></svg>
                 </div>
              </div>
           </div>
        </div>
      </main>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl border-t border-gray-200 p-5 z-50">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center md:flex-row md:items-center justify-between gap-4 md:gap-6 px-4 md:px-6">
          <div className="hidden md:block min-w-[300px]">
            {selectedForComparison.length > 0 && (
              <div className="flex items-center gap-5 animate-in fade-in slide-in-from-left-4 duration-300">
                <span className="text-[18px] font-bold text-gray-900">비교함</span>
                <div className="flex -space-x-2">
                  {selectedForComparison.map((p) => (
                    <div key={p.id} className="w-10 h-10 rounded-lg border-2 border-white overflow-hidden bg-gray-100 shadow-sm">
                      <img src={p.imageUrl} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                  {[...Array(Math.max(0, 3 - selectedForComparison.length))].map((_, i) => (
                    <div key={i} className="w-10 h-10 rounded-lg border-2 border-white border-dashed bg-gray-50 flex items-center justify-center text-gray-300">
                      <span className="text-lg">+</span>
                    </div>
                  ))}
                </div>
                <span className="text-[15px] font-bold text-gray-600">
                  {selectedForComparison.length} / 3개 선택됨
                </span>
              </div>
            )}
          </div>
          
          <div className="md:hidden w-full text-center pb-2">
            <p className="text-[10px] font-bold text-gray-400 leading-relaxed">
              한눈에 들어오는 리포트로 비교하고 싶다면?<br/>
              <span className="text-blue-600 font-extrabold">PC 버전의 '상품 비교 대시보드'</span>를 활용해 보세요!
            </p>
          </div>

          <div className="flex w-full md:w-auto gap-3">
            {selectedForComparison.length > 0 && (
              <button 
                onClick={onCompare}
                disabled={selectedForComparison.length < 2}
                className={`hidden md:flex flex-1 md:w-40 font-bold py-4 rounded-lg transition-all text-sm active:scale-95 items-center justify-center ${
                  selectedForComparison.length >= 2 
                    ? 'bg-gray-900 text-white hover:bg-black shadow-lg shadow-gray-200' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                비교하기
              </button>
            )}
            <button 
              onClick={onToggleComparison} 
              className={`hidden md:flex flex-1 md:w-48 bg-white border font-bold py-4 rounded-lg transition-all text-sm active:scale-95 items-center justify-center ${
                isCompared 
                  ? 'border-gray-200 text-gray-400 bg-gray-50' 
                  : 'border-blue-600 text-blue-600 hover:bg-blue-50'
              }`}
            >
              {isCompared ? '비교함 담김' : '비교함 담기'}
            </button>
            <button 
              onClick={onOpenRequest} 
              className="flex-1 md:w-56 bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition-all text-sm active:scale-95"
            >
              제안 요청하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
