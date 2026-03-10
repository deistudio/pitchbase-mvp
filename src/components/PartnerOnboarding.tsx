import React, { useState, useRef } from 'react';
import { AdProduct } from '../types';

interface PartnerOnboardingProps {
  onBack: () => void;
  onComplete: (product: AdProduct) => void;
  initialData?: AdProduct;
}

const categoryMap: Record<string, string> = {
  'SNS': 'SNS',
  'APP_PLATFORM': '앱/플랫폼',
  'ONLINE_CONTENT': '온라인 콘텐츠',
  'DOOH_OFFLINE': 'DOOH/오프라인',
  'ETC': '기타'
};

const reverseCategoryMap: Record<string, string> = {
  'SNS': 'SNS',
  '앱/플랫폼': 'APP_PLATFORM',
  '온라인 콘텐츠': 'ONLINE_CONTENT',
  'DOOH/오프라인': 'DOOH_OFFLINE',
  '기타': 'ETC'
};

const billingOptions = [
  { id: 'CPM', main: 'CPM', sub: '(노출당 과금)' },
  { id: 'CPC', main: 'CPC', sub: '(클릭당 과금)' },
  { id: 'CPV', main: 'CPV', sub: '(조회당 과금)' },
  { id: 'CPD', main: 'CPD', sub: '(기간 고정)' },
  { id: 'Flat', main: 'Flat', sub: '(건당 고정)' }
];

const materialOptions = [
  { id: '텍스트', label: '텍스트' },
  { id: '이미지', label: '이미지' },
  { id: '동영상', label: '동영상' },
  { id: '오디오/음성', label: '오디오' },
  { id: '기타', label: '기타' }
];

const targetOptions = [
  { id: '성별/연령', label: '성별/연령' },
  { id: '지역 기반', label: '지역 기반' },
  { id: '관심사/행동', label: '관심사/행동' },
  { id: '리타겟팅', label: '리타겟팅' },
  { id: '기타', label: '기타 : 직접입력' }
];

const areaOptions = [
  '국내 전국 단위',
  '서울 SEOUL',
  '부산 BUSAN',
  '대구 DAEGU',
  '인천 INCHEON',
  '대전 DAEJEON'
];

const recyclingOptions = [
  '가능',
  '불가능',
  '협의 필요'
];

const PartnerOnboarding: React.FC<PartnerOnboardingProps> = ({ onBack, onComplete, initialData }) => {

  const [step, setStep] = useState(1);
  const [isPreview, setIsPreview] = useState(false);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(initialData?.imageUrl || null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [proposalFile, setProposalFile] = useState<File | null>(null);
  const thumbnailInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const proposalInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    companyName: initialData?.companyName || (initialData?.title.includes(']') ? initialData.title.split(']')[0].replace('[', '') : ''),
    businessType: '광고매체사',
    website: '',
    managerName: '담당자 성함',
    managerContact: '010-0000-0000',
    managerEmail: 'contact@company.com',
    productName: initialData?.companyName 
      ? initialData.title.replace(`[${initialData.companyName}]`, '').trim() 
      : (initialData?.title.includes(']') ? initialData.title.split(']')[1]?.trim() : initialData?.title || ''),
    category: initialData ? (categoryMap[initialData.category] || initialData.category) : 'SNS',
    subCategories: initialData?.subCategory 
      ? (initialData.subCategory === '인플루언서 협업' ? ['인플루언서'] : 
         initialData.subCategory === '플랫폼 광고' ? ['앱설치'] : 
         initialData.subCategory === '일반 광고' ? (
           initialData.category === 'ONLINE_CONTENT' ? ['기획 기사'] :
           initialData.category === 'DOOH_OFFLINE' ? ['대형 옥외 스크린'] :
           initialData.category === 'ETC' ? ['기타'] : []
         ) :
         [initialData.subCategory]) 
      : [],
    keywords: initialData?.objectives || [],
    minBudget: initialData?.priceRange.replace(/[^0-9]/g, '') || '100',
    maxBudget: '2000',
    scheduleType: '상시 진행',
    summary: initialData?.summary || initialData?.recommendationReason || '',
    tags: initialData?.tags || [],
    description: initialData?.description || '',
    billingMethod: initialData?.billingMethod || '',
    materials: initialData?.creativeDetail 
      ? (initialData.creativeDetail.includes(',') 
          ? initialData.creativeDetail.split(',').map(s => s.trim())
          : materialOptions.filter(opt => initialData.creativeDetail.includes(opt.label)).map(opt => opt.id))
      : [],
    targets: initialData?.targetDetail 
      ? (initialData.targetDetail.includes(',') 
          ? initialData.targetDetail.split(',').map(s => s.trim())
          : targetOptions.filter(opt => initialData.targetDetail.includes(opt.label)).map(opt => opt.id))
      : [],
    targetOther: initialData?.targetDetail || '',
    executionArea: initialData?.executionArea || '국내 전국 단위',
    recyclingAvailable: initialData?.recyclingAvailable || '가능 (사전 협의 필요)',
    industries: [] as string[],
    industryOther: '',
    scenarioDetail: initialData?.scenarioDetail || '',
    cautionDetail: initialData?.cautionDetail || '',
    pricingDetailDesc: initialData?.pricingDetailDesc || '',
    isNew: initialData?.isNew || false,
    isPromotion: initialData?.isPromotion || false,
    isVerified: initialData?.isVerified || false,
  });

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('이미지 크기는 5MB를 초과할 수 없습니다.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnailPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('로고 크기는 2MB를 초과할 수 없습니다.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProposalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 30 * 1024 * 1024) {
        alert('파일 크기는 30MB를 초과할 수 없습니다.');
        return;
      }
      setProposalFile(file);
    }
  };

  const categoryData: Record<string, string[]> = {
    'SNS': ['인플루언서', '숏폼시딩/체험단', '참여형 캠페인', '브랜드채널'],
    '앱/플랫폼': ['앱설치', 'DSP/애드네트워크', '전문매체', '리워드/미션형', '메시징/알림'],
    '온라인 콘텐츠': ['기획 기사', '리뷰/리포트 형', '영상 콘텐츠', '콘텐츠 패키지'],
    'DOOH/오프라인': ['대형 옥외 스크린', '교통 매체', '생활 동선', '매장 내부', '이벤트/체험', '지역 패키지'],
    '기타': ['어필리에이트', '커머스 연계', '글로벌', '기타']
  };

  const categories = Object.keys(categoryData);
  const keywordOptions = ['브랜딩 / 인지도', '트래픽 / 유입', '전환 / 구매', '리드 / DB 확보', '리텐션 / 재방문'];
  const tagOptions = [
    '전환최적화', '빠른집행', '지역타겟', 'MZ세대', '고효율성과',
    '뷰티', '금융', '게임', '커머스', '2030여성', '직장인', 'B2B',
    '브랜딩', '전환', '앱설치', '숏폼', '영상', '이미지',
    '모바일', '웹', '오프라인', '리타겟팅', '글로벌', '바이럴'
  ];

  const budgetPresets = [100, 300, 500, 1000];

  const formatPhoneNumber = (value: string) => {
    const raw = value.replace(/[^0-9]/g, '');
    if (raw.length < 4) return raw;
    if (raw.length < 7) return raw.replace(/(\d{3})(\d{1,3})/, '$1-$2');
    if (raw.length < 11) return raw.replace(/(\d{3})(\d{3})(\d{1,4})/, '$1-$2-$3');
    return raw.replace(/(\d{3})(\d{4})(\d{1,4})/, '$1-$2-$3').slice(0, 13);
  };

  const toggleList = (list: string[], item: string, limit?: number) => {
    if (list.includes(item)) {
      return list.filter(i => i !== item);
    }
    if (limit && list.length >= limit) {
      return list;
    }
    return [...list, item];
  };

  const handleCategoryChange = (val: string) => {
    setFormData(prev => ({
      ...prev,
      category: val,
      subCategories: []
    }));
  };

  const handleShowPreview = () => {
    setIsPreview(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalSubmit = () => {
    if (!formData.productName || !formData.category || formData.subCategories.length === 0) {
      alert('필수 정보를 모두 입력해주세요. (상품명, 카테고리, 세부 유형)');
      return;
    }

    alert(initialData ? '상품 정보가 성공적으로 수정되었습니다!' : '상품 등록 신청이 성공적으로 완료되었습니다!');
    onComplete({ 
      id: initialData?.id || String(Date.now()), 
      title: formData.productName, 
      companyName: formData.companyName || '프라임모드',
      category: reverseCategoryMap[formData.category] || formData.category, 
      rating: initialData?.rating || 5, 
      tags: formData.tags, 
      priceRange: `${formData.minBudget}만원 ~`, 
      minBudget: Number(formData.minBudget) || 100,
      imageUrl: thumbnailPreview || '', 
      isVerified: formData.isVerified, 
      summary: formData.summary,
      description: formData.description,
      targetOptions: formData.targetOther || formData.targets.join(', ') || '2030 여성, 뷰티',
      purposes: formData.keywords.join(' + ') || '브랜딩 + 전환 보조',
      subCategory: formData.subCategories[0] || '',
      billingMethod: formData.billingMethod,
      objectives: formData.keywords,
      recommendationReason: formData.summary,
      targetDetail: formData.targetOther || formData.targets.join(', '),
      creativeDetail: formData.materials.join(', '),
      executionArea: formData.executionArea,
      recyclingAvailable: formData.recyclingAvailable,
      scenarioDetail: formData.scenarioDetail,
      cautionDetail: formData.cautionDetail,
      pricingDetailDesc: formData.pricingDetailDesc,
      referenceDetail: formData.industries.length > 0 ? formData.industries : ['뷰티', '커머스', '패션'],
      isNew: formData.isNew,
      isPromotion: formData.isPromotion,
      managerName: formData.managerName,
      managerContact: formData.managerContact,
      managerEmail: formData.managerEmail,
      website: formData.website
    });
  };

  const labelStyle = "text-[15px] font-bold text-gray-900 mb-3 block flex items-center gap-1";
  const inputStyle = "w-full px-5 h-[44px] bg-white border border-gray-200 rounded-lg text-[13px] font-medium text-gray-800 placeholder:text-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all flex items-center";
  const cardStyle = "bg-white rounded-lg border border-gray-100 p-8 md:p-12 shadow-none";
  const sectionTitleStyle = "text-[24px] font-bold text-gray-900";
  
  const formMaxWidthClass = "max-w-[920px]";
  const previewMaxWidthClass = "max-w-[1440px]";

  const previewLabelStyle = "block text-[11px] font-bold text-gray-600 uppercase tracking-widest mb-1";
  const previewSpecLabelStyle = "block text-[13px] font-bold text-gray-800 uppercase tracking-normal mb-2";

  if (isPreview) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] pb-40">
        {/* Breadcrumb Header */}
        <div className="bg-white border-b border-gray-100 py-6">
          <div className={`${previewMaxWidthClass} mx-auto px-12 flex items-center gap-3`}>
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
             </div>
             <span className="text-gray-600 font-bold text-[13px]">전체 광고상품</span>
             <svg className="w-4 h-4 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
             <span className="text-gray-600 font-bold text-[13px]">{categoryMap[formData.category] || formData.category}</span>
          </div>
        </div>

        <main className={`${previewMaxWidthClass} mx-auto px-12 py-16 space-y-16`}>
          {/* Top Info Section */}
          <section>
             <div className="flex flex-col lg:flex-row gap-16 items-start">
                {/* Image Container - Size reduced to ~70% (380px) as requested */}
                <div className="w-full lg:w-[380px] shrink-0">
                   <div className="aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden shadow-inner border border-gray-100">
                      {thumbnailPreview ? (
                        <img src={thumbnailPreview} className="w-full h-full object-cover" />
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
                            {categoryMap[formData.category] || formData.category} {formData.subCategories.length > 0 && `/ ${formData.subCategories.join(', ')}`}
                         </div>
                         <h1 className="text-[36px] font-bold text-gray-900 mb-1.5 leading-[1.15] tracking-tighter">{formData.productName}</h1>
                         <p className="text-gray-500 text-[17px] font-medium leading-relaxed mb-6 max-w-3xl line-clamp-2">{formData.summary}</p>
                      </div>
                      
                      <div className="flex-1 flex items-center pb-3">
                         <div className="flex gap-2">
                            {(formData.tags.length > 0 ? formData.tags : ['숏폼', '2030']).map(tag => (
                               <span key={tag} className="px-4 py-2 bg-blue-50 border border-blue-100 text-blue-600 font-bold text-[13px] rounded-lg hover:bg-blue-100 transition-colors">#{tag.replace(/^#/, '')}</span>
                            ))}
                         </div>
                      </div>
                      
                      {/* Metrics Box */}
                      <div className="bg-white rounded-lg border border-gray-100 shadow-sm grid grid-cols-[18%_18%_32%_32%] overflow-hidden">
                         <div className="p-6 border-r border-gray-50 flex flex-col justify-center">
                            <span className={previewLabelStyle}>최소 집행 예산</span>
                            <span className="text-[17px] font-bold text-gray-900 whitespace-nowrap">{Number(formData.minBudget).toLocaleString()}만원</span>
                         </div>
                         <div className="p-6 border-r border-gray-50 flex flex-col justify-center">
                            <span className={previewLabelStyle}>과금 방식</span>
                            <span className="text-[17px] font-bold text-gray-900 whitespace-nowrap">{formData.billingMethod || '협의'}</span>
                         </div>
                         <div className="p-6 border-r border-gray-50 flex flex-col justify-center">
                            <span className={previewLabelStyle}>캠페인 목적</span>
                            <span className="text-[17px] font-bold text-gray-900 whitespace-nowrap truncate block">
                               {(formData.keywords.length > 0 ? formData.keywords : ['브랜딩', '유입']).join(' + ')}
                            </span>
                         </div>
                         <div className="p-6 flex flex-col justify-center">
                            <span className={previewLabelStyle}>주요 타겟</span>
                            <span className="text-[17px] font-bold text-gray-900 whitespace-nowrap truncate block">{formData.targetOther || formData.targets.join(', ') || '2030 여성, 뷰티 관심자'}</span>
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
                      {formData.description || '상세 설명을 입력해주세요.'}
                   </div>
                </section>

                <section className="animate-in fade-in duration-500">
                   <h2 className="text-[26px] font-bold text-gray-900 mb-10">운영 및 기술 스팩</h2>
                   <div className="bg-white rounded-lg border border-gray-50 p-12 space-y-12 shadow-sm">
                      <div className="grid grid-cols-2 gap-x-20 gap-y-12">
                         <div className="space-y-1">
                            <span className={previewSpecLabelStyle}>노출 매체</span>
                            <p className="text-[18px] font-bold text-gray-900">{categoryMap[formData.category] || formData.category} {formData.subCategories.length > 0 ? `/ ${formData.subCategories.join(', ')}` : ''}</p>
                         </div>
                         <div className="space-y-1">
                            <span className={previewSpecLabelStyle}>집행 지역/범위</span>
                            <p className="text-[18px] font-bold text-gray-900">{formData.executionArea || '국내 전국 단위'}</p>
                         </div>
                         <div className="space-y-1">
                            <span className={previewSpecLabelStyle}>타겟팅 옵션</span>
                            <p className="text-[18px] font-bold text-gray-900">{formData.targets.join(', ') || '성별, 연령, 관심사, 행동 데이터'}</p>
                         </div>
                         <div className="space-y-1">
                            <span className={previewSpecLabelStyle}>소재 정보</span>
                            <p className="text-[18px] font-bold text-gray-900">{formData.materials.join(', ') || '동영상 (9:16 세로형)'}</p>
                         </div>
                      </div>
                      <div className="pt-10 border-t border-gray-50">
                         <div className="space-y-4">
                            <span className={previewSpecLabelStyle}>광고 재활용 가능 여부</span>
                            <div className="flex items-center gap-3 text-blue-600 font-bold text-lg">
                               <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                               </div>
                               <span className="text-[17px] font-bold">{formData.recyclingAvailable || '가능 (사전 협의 필요)'}</span>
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
                         <p className="text-[17px] font-medium text-gray-700 leading-relaxed">{formData.pricingDetailDesc || '-'}</p>
                      </div>
                      <div className="space-y-1">
                         <span className={previewSpecLabelStyle}>추천 시나리오</span>
                         <p className="text-[17px] font-medium text-gray-700 leading-relaxed whitespace-pre-wrap">{formData.scenarioDetail || '-'}</p>
                      </div>
                      <div className="space-y-1">
                         <span className={previewSpecLabelStyle}>진행전 체크사항</span>
                         <p className="text-[17px] font-medium text-gray-700 leading-relaxed">{formData.cautionDetail || '-'}</p>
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
                            {logoPreview ? (
                              <img src={logoPreview} className="w-full h-full object-contain p-2" />
                            ) : (
                              <svg className="w-8 h-8 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                            )}
                         </div>
                         <div>
                            <h5 className="text-[22px] font-bold text-gray-900">{formData.companyName || '프라임모드'}</h5>
                            <span className="inline-block mt-2 bg-blue-50 text-blue-600 text-[10px] font-extrabold px-2 py-0.5 rounded-lg border border-blue-100 uppercase">{formData.businessType}</span>
                         </div>
                      </div>
                      
                      <div className="space-y-4 pt-4 border-t border-gray-50">
                         <div className="flex justify-between items-center text-[14px] font-bold">
                            <span className="text-gray-600">담당자</span>
                            <span className="text-gray-900">{formData.managerName || '홍길동 팀장'}</span>
                         </div>
                         <div className="flex justify-between items-center text-[14px] font-bold">
                            <span className="text-gray-600">연락처</span>
                            <span className="text-gray-900">{formData.managerContact || '010-****-****'}</span>
                         </div>
                         <div className="flex justify-between items-center text-[14px] font-bold">
                            <span className="text-gray-600">이메일</span>
                            <span className="text-gray-900">{formData.managerEmail || 'prime@****.com'}</span>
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
                         <p className="text-[14px] font-bold text-gray-900 truncate">{proposalFile ? proposalFile.name : '제안서 파일 없음'}</p>
                         <p className="text-[11px] font-bold text-gray-600">상세 소개서 PDF</p>
                      </div>
                      <svg className="w-5 h-5 text-gray-200 group-hover:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7-7-7" /></svg>
                   </div>
                </div>
             </div>
          </div>
        </main>

        {/* Floating Action Bar */}
        <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl border-t border-gray-100 py-6 z-[140] shadow-lg">
           <div className={`${previewMaxWidthClass} mx-auto px-12 flex items-center justify-between gap-10`}>
              <div className="hidden lg:block">
                 <p className="text-sm font-bold text-gray-600">상품명: <span className="text-gray-900 font-extrabold">{formData.productName || '미정'}</span></p>
                 <p className="text-[11px] font-bold text-blue-500 mt-1">이 페이지는 파트너십 관리자의 최종 승인 후에 서비스에 공개됩니다.</p>
              </div>
              <div className="flex gap-4 w-full lg:w-auto">
                 <button onClick={() => setIsPreview(false)} className="flex-1 lg:w-64 py-4 bg-[#F8F9FA] text-gray-600 rounded-lg font-bold hover:bg-gray-100 transition-all text-sm shadow-none">정보 수정하러 가기</button>
                 <button onClick={handleFinalSubmit} className="flex-[2] lg:w-96 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all active:scale-95 text-sm shadow-none">위 내용으로 최종 등록 신청</button>
              </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-40 animate-in fade-in duration-500">
      <div className="bg-white border-b border-gray-100 py-5">
        <div className={`${formMaxWidthClass} mx-auto px-4`}>
          <div className="relative w-full mx-auto">
            <div className="absolute top-[20px] left-[20px] right-[20px] h-[1.5px] bg-gray-100 z-0"></div>
            
            <div className="flex items-start justify-between relative z-10">
              {[
                { id: 1, label: '정보 입력' },
                { id: 2, label: '운영자 검토' },
                { id: 3, label: '등록 완료' }
              ].map((s) => (
                <div key={s.id} className="flex flex-col items-center gap-2.5 bg-white px-2 first:pl-0 last:pr-0">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 shadow-none ${step === s.id ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-200 text-gray-300'}`}>
                    {s.id}
                  </div>
                  <span className={`text-[11px] font-bold transition-colors duration-300 ${step === s.id ? 'text-blue-600' : 'text-gray-300'}`}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className={`${formMaxWidthClass} mx-auto px-4 py-12 space-y-10`}>
        <section className={cardStyle}>
          <div className="mb-8 border-b border-gray-100 pb-3">
            <h3 className={sectionTitleStyle}>STEP 1. &nbsp; 회사 기본 정보</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            <div className="space-y-1">
              <label className={labelStyle}>회사명 <span className="text-red-500 text-sm">*</span></label>
              <input type="text" placeholder="사업자등록증 상의 상호명" className={inputStyle} value={formData.companyName} onChange={(e) => setFormData({...formData, companyName: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className={labelStyle}>사업자 유형 <span className="text-red-500 text-sm">*</span></label>
              <div className="relative">
                <select className={`${inputStyle} appearance-none pr-12`} value={formData.businessType} onChange={(e) => setFormData({...formData, businessType: e.target.value})}>
                  <option value="광고매체사">광고매체사</option>
                  <option value="광고솔루션">광고솔루션</option>
                  <option value="광고대행사">광고대행사</option>
                  <option value="기타">기타</option>
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
            </div>
            <div className="md:col-span-2 space-y-1">
              <label className={labelStyle}>홈페이지 URL</label>
              <input type="url" placeholder="https://" className={inputStyle} value={formData.website} onChange={(e) => setFormData({...formData, website: e.target.value})} />
            </div>
            <div className="md:col-span-2 bg-[#F8F9FA] p-8 rounded-lg border border-gray-100 space-y-6 shadow-none">
               <label className={labelStyle}>담당자 정보 <span className="text-red-500 text-sm">*</span></label>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input type="text" placeholder="이름" className={inputStyle} value={formData.managerName} onChange={(e) => setFormData({...formData, managerName: e.target.value})} />
                  <input type="text" placeholder="연락처" className={inputStyle} value={formData.managerContact} onChange={(e) => setFormData({...formData, managerContact: formatPhoneNumber(e.target.value)})} />
                  <input type="email" placeholder="이메일" className={inputStyle} value={formData.managerEmail} onChange={(e) => setFormData({...formData, managerEmail: e.target.value})} />
               </div>
            </div>
          </div>
        </section>

        <section className={cardStyle}>
          <div className="mb-8 border-b border-gray-100 pb-3 flex justify-between items-end">
            <h3 className={sectionTitleStyle}>STEP 2. &nbsp; 상품 핵심 정보 (필수)</h3>
            <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100 mb-1">노출 메뉴의 핵심 데이터</span>
          </div>
          <div className="space-y-10">
            <div className="space-y-1">
              <label className={labelStyle}>상품명 <span className="text-red-500 text-sm">*</span></label>
              <input type="text" placeholder="체험단" className={inputStyle} value={formData.productName} onChange={(e) => setFormData({...formData, productName: e.target.value})} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-1">
                <label className={labelStyle}>광고 카테고리 <span className="text-red-500 text-sm">*</span></label>
                <div className="relative">
                  <select className={`${inputStyle} appearance-none pr-12`} value={formData.category} onChange={(e) => handleCategoryChange(e.target.value)}>
                    <option value="">광고 카테고리 선택</option>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
              
              <div className="space-y-1">
                <label className={labelStyle}>세부 유형 (자동 노출) <span className="text-red-500 text-sm">*</span></label>
                <div className={`${inputStyle} h-auto min-h-[44px] flex flex-wrap items-center gap-x-6 gap-y-3 py-3 bg-white shadow-none`}>
                  {(categoryData[formData.category] || []).length > 0 ? (
                    (categoryData[formData.category] || []).map(sub => (
                      <label key={sub} className="flex items-center gap-2 cursor-pointer group">
                        <div onClick={() => setFormData(prev => ({...prev, subCategories: toggleList(prev.subCategories, sub)}))} className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${formData.subCategories.includes(sub) ? 'bg-blue-50 border-blue-600' : 'bg-white border-gray-200 group-hover:border-blue-300'}`}>
                          {formData.subCategories.includes(sub) && <svg className="w-3.5 h-3.5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                        </div>
                        <span className={`text-[13px] font-bold ${formData.subCategories.includes(sub) ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-900'}`}>{sub}</span>
                      </label>
                    ))
                  ) : (
                    <span className="text-gray-300 text-[12px] font-medium">카테고리를 먼저 선택해주세요.</span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className={labelStyle}>대표 활용 목적 (최대 2개) <span className="text-red-500 text-sm">*</span></label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {keywordOptions.map(k => (
                  <button 
                    key={k} 
                    type="button" 
                    onClick={() => setFormData(prev => ({ ...prev, keywords: toggleList(prev.keywords, k, 2) }))} 
                    className={`h-[38px] rounded-lg text-[12px] font-medium border transition-all flex items-center justify-center shadow-none ${formData.keywords.includes(k) ? 'bg-blue-50 border-blue-600 text-blue-600' : 'bg-white border-gray-200 text-gray-500 hover:border-blue-300'}`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
              <div className="space-y-1">
                <label className={labelStyle}>최소 집행 예산 <span className="text-red-500 text-sm">*</span></label>
                <div className="px-5 h-[44px] bg-white border border-gray-200 rounded-lg flex items-center justify-between shadow-none">
                  <input type="number" placeholder="0" value={formData.minBudget} onChange={(e) => setFormData({...formData, minBudget: e.target.value})} className="bg-transparent font-medium text-[13px] flex-1 outline-none text-gray-800" />
                  <span className="text-gray-400 text-[11px] font-bold ml-2 shrink-0 whitespace-nowrap">만원</span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {budgetPresets.map(val => (
                  <button key={val} type="button" onClick={() => setFormData({...formData, minBudget: String(val)})} className={`w-full h-[44px] rounded-lg text-[13px] font-medium border transition-all flex items-center justify-center whitespace-nowrap shadow-none ${formData.minBudget === String(val) ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-200 bg-white text-gray-500 hover:border-blue-300 hover:text-blue-600'}`}>
                    {val.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-center mb-3">
                <label className="text-[15px] font-bold text-gray-900 flex items-center gap-1">상품 한 줄 요약 <span className="text-red-500 text-sm">*</span></label>
                <span className="text-[11px] font-bold text-gray-300">{formData.summary.length} / 60자</span>
              </div>
              <input type="text" placeholder="노출극대화" className={inputStyle} value={formData.summary} onChange={(e) => setFormData({...formData, summary: e.target.value.slice(0, 60)})} />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className={labelStyle}>핵심 태그 (최대 5개) <span className="text-red-500 text-sm">*</span></label>
                <span className="text-[11px] font-bold text-gray-300">{formData.tags.length} / 5</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                {tagOptions.map(tag => (
                  <button 
                    key={tag} 
                    type="button" 
                    onClick={() => setFormData(prev => ({ ...prev, tags: toggleList(prev.tags, tag, 5) }))} 
                    className={`h-[38px] px-3 rounded-lg text-[12px] font-medium border transition-all flex items-center justify-center shadow-none ${
                      formData.tags.includes(tag) 
                        ? 'bg-blue-50 border-blue-600 text-blue-600 font-bold' 
                        : 'bg-[#F8F9FA] border-gray-100 text-gray-500 hover:border-blue-200'
                    }`}
                  >
                    #{tag.replace(/^#/, '')}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-12">
                <div className="space-y-4">
                  <label className={labelStyle}>대표 이미지 (썸네일) <span className="text-red-500 text-sm">*</span></label>
                  <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div 
                      onClick={() => thumbnailInputRef.current?.click()}
                      className={`w-64 h-40 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-gray-100 transition-all group overflow-hidden relative ${thumbnailPreview ? 'bg-white' : 'bg-[#F8F9FA]'}`}
                    >
                      <input 
                        type="file" 
                        ref={thumbnailInputRef}
                        accept="image/*"
                        onChange={handleThumbnailChange}
                        className="hidden" 
                      />
                      {thumbnailPreview ? (
                        <>
                          <img src={thumbnailPreview} alt="Preview" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-white text-xs font-bold">이미지 변경</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-none">
                            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                          </div>
                          <span className="text-[11px] font-extrabold text-gray-400">이미지 선택</span>
                        </>
                      )}
                    </div>
                    <div className="pt-2 space-y-2">
                      <p className="text-[13px] font-bold text-gray-900">썸네일용 이미지 1장</p>
                      <ul className="text-[11px] font-bold text-gray-400 space-y-1">
                        <li>• 권장 사이즈: 1,200 * 1,500</li>
                        <li>• 5MB 이하</li>
                      </ul>
                      {thumbnailPreview && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); setThumbnailPreview(null); }}
                          className="text-[11px] font-bold text-red-400 hover:text-red-600 transition-colors"
                        >
                          이미지 삭제
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className={labelStyle}>회사 로고 (선택)</label>
                  <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div 
                      onClick={() => logoInputRef.current?.click()}
                      className={`w-40 h-40 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-gray-100 transition-all group overflow-hidden relative ${logoPreview ? 'bg-white' : 'bg-[#F8F9FA]'}`}
                    >
                      <input 
                        type="file" 
                        ref={logoInputRef}
                        accept="image/*"
                        onChange={handleLogoChange}
                        className="hidden" 
                      />
                      {logoPreview ? (
                        <>
                          <img src={logoPreview} alt="Logo Preview" className="w-full h-full object-contain p-4" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-white text-[10px] font-bold">로고 변경</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-none">
                            <svg className="w-5 h-5 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                          </div>
                          <span className="text-[11px] font-extrabold text-gray-400">로고 선택</span>
                        </>
                      )}
                    </div>
                    <div className="pt-2 space-y-2">
                      <p className="text-[13px] font-bold text-gray-900">CI / BI 로고</p>
                      <ul className="text-[11px] font-bold text-gray-400 space-y-1">
                        <li>• 권장 사이즈: 500 * 500</li>
                        <li>• PNG 권장 (배경 투명)</li>
                        <li>• 2MB 이하</li>
                      </ul>
                      {logoPreview && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); setLogoPreview(null); }}
                          className="text-[11px] font-bold text-red-400 hover:text-red-600 transition-colors"
                        >
                          로고 삭제
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={cardStyle}>
          <div className="mb-8 border-b border-gray-100 pb-3">
            <h3 className={sectionTitleStyle}>STEP 3. &nbsp; 상세 부가 정보 (매칭 확률 UP)</h3>
          </div>
          <div className="space-y-10">
            <div className="space-y-1">
              <label className={labelStyle}>상품 상세 설명 (300~500자) <span className="text-red-500 text-sm">*</span></label>
              <textarea rows={6} placeholder="상품의 구체적인 방식과 장점을 서술해주세요." className={`${inputStyle} h-auto min-h-[144px] py-4 resize-none leading-relaxed shadow-none`} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-1">
                  <label className={labelStyle}>집행 지역 / 범위 <span className="text-red-500 text-sm">*</span></label>
                  <select 
                    className={`${inputStyle} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20stroke%3D%22%236b7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22m6%208%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25rem_1.25rem] bg-[right_0.5rem_center] bg-no-repeat pr-10`}
                    value={formData.executionArea} 
                    onChange={(e) => setFormData({...formData, executionArea: e.target.value})}
                  >
                    {areaOptions.map(area => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
               </div>
               <div className="space-y-1">
                  <label className={labelStyle}>광고 재활용 가능 여부 <span className="text-red-500 text-sm">*</span></label>
                  <select 
                    className={`${inputStyle} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20stroke%3D%22%236b7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22m6%208%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25rem_1.25rem] bg-[right_0.5rem_center] bg-no-repeat pr-10`}
                    value={formData.recyclingAvailable} 
                    onChange={(e) => setFormData({...formData, recyclingAvailable: e.target.value})}
                  >
                    {recyclingOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
               </div>
            </div>

            <div className="space-y-4">
              <label className={labelStyle}>과금 방식 <span className="text-red-500 text-sm">*</span></label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {billingOptions.map(opt => (
                  <button 
                    key={opt.id} 
                    type="button"
                    onClick={() => setFormData({
                      ...formData, 
                      billingMethod: formData.billingMethod === opt.id ? '' : opt.id
                    })}
                    className={`h-[38px] rounded-lg font-medium border transition-all flex flex-col items-center justify-center leading-tight shadow-none ${formData.billingMethod === opt.id ? 'bg-blue-50 border-blue-600 text-blue-600' : 'bg-white border-gray-200 text-gray-500 hover:border-blue-300'}`}
                  >
                    <span className="text-[12px]">{opt.main}</span>
                    <span className={`text-[9px] ${formData.billingMethod === opt.id ? 'text-blue-600/70' : 'text-gray-400'} mt-0.5 tracking-normal`}>{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className={labelStyle}>필요 소재 정보 (복수 선택) <span className="text-red-500 text-sm">*</span></label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {materialOptions.map(opt => (
                  <button 
                    key={opt.id} 
                    type="button"
                    onClick={() => setFormData({...formData, materials: toggleList(formData.materials, opt.id)})}
                    className={`h-[38px] rounded-lg text-[12px] font-medium border transition-all flex items-center justify-center leading-tight shadow-none ${formData.materials.includes(opt.id) ? 'bg-blue-50 border-blue-600 text-blue-600' : 'bg-white border-gray-200 text-gray-500 hover:border-blue-300'}`}
                  >
                    <span className="font-medium text-[12px]">{opt.label}</span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] font-bold text-gray-300 mt-1">* 마케터가 준비해야 할 소재 형식을 선택해주세요.</p>
            </div>

            <div className="space-y-4">
              <label className={labelStyle}>주요 타깃 옵션 (복수 선택) <span className="text-red-500 text-sm">*</span></label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {targetOptions.map(opt => (
                  <button 
                    key={opt.id} 
                    type="button"
                    onClick={() => setFormData({...formData, targets: toggleList(formData.targets, opt.id)})}
                    className={`h-[38px] rounded-lg text-[12px] font-medium border transition-all flex items-center justify-center leading-tight shadow-none ${formData.targets.includes(opt.id) ? 'bg-blue-50 border-blue-600 text-blue-600' : 'bg-white border-gray-200 text-gray-500 hover:border-blue-300'}`}
                  >
                    <span className="font-medium text-[12px]">{opt.label}</span>
                  </button>
                ))}
              </div>
              {formData.targets.includes('기타') && (
                <div className="mt-4 flex items-center gap-4 animate-in slide-in-from-top-1 duration-200">
                  <span className="text-[14px] font-medium text-gray-900 shrink-0">기타 타깃:</span>
                  <input 
                    type="text" 
                    placeholder="예: 2030 여성, 뷰티 관심자"
                    value={formData.targetOther}
                    onChange={e => setFormData({...formData, targetOther: e.target.value})}
                    className="flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-[14px] font-medium text-gray-800 focus:outline-none focus:border-blue-500 transition-all placeholder:text-gray-300"
                  />
                </div>
              )}
            </div>

            <div className="space-y-6 pt-4">
              <label className={labelStyle}>주요 레퍼런스 업종 (복수 선택)</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
                {[
                  '이커머스/쇼핑몰', '뷰티', '게임', '패션/라이프스타일',
                  '모바일앱/플랫폼', '금융/보험', 'IT/가전', '블록체인',
                  'B2B 솔루션', '로컬/매장', '교육/채용', '의료/헬스',
                  '부동산/자동차', '식품/F&B', '엔터테인먼트', '공공/NGO'
                ].map(industry => (
                  <label key={industry} className="flex items-center gap-3 cursor-pointer group">
                    <div 
                      onClick={() => setFormData({...formData, industries: toggleList(formData.industries, industry)})}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${formData.industries.includes(industry) ? 'bg-blue-50 border-blue-600' : 'bg-white border-gray-200 group-hover:border-blue-300'}`}
                    >
                      {formData.industries.includes(industry) && (
                        <svg className="w-3.5 h-3.5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-[14px] font-medium ${formData.industries.includes(industry) ? 'text-gray-900' : 'text-gray-500'}`}>{industry}</span>
                  </label>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-4">
                <span className="text-[14px] font-medium text-gray-900 shrink-0">기타:</span>
                <input 
                  type="text" 
                  placeholder="직접 입력"
                  value={formData.industryOther}
                  onChange={e => setFormData({...formData, industryOther: e.target.value})}
                  className="flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-[14px] font-medium text-gray-800 focus:outline-none focus:border-blue-500 transition-all placeholder:text-gray-300"
                />
              </div>
            </div>
          </div>
        </section>

        <section className={cardStyle}>
          <div className="mb-8 border-b border-gray-100 pb-3">
            <h3 className={sectionTitleStyle}>STEP 4. &nbsp; 상품비교 추가정보</h3>
          </div>
          <div className="space-y-10">
            <div className="space-y-1">
              <label className={labelStyle}>과금 상세 설명</label>
              <input type="text" placeholder="예 : 신규광고주는 시딩 5건 무료 진행 됩니다." className={inputStyle} value={formData.pricingDetailDesc} onChange={(e) => setFormData({...formData, pricingDetailDesc: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className={labelStyle}>추천 시나리오</label>
              <textarea rows={3} placeholder="예: 신제품 런칭 초기, 대세감을 형성하고 싶을 때 추천합니다." className={`${inputStyle} h-auto min-h-[80px] py-4 resize-none shadow-none`} value={formData.scenarioDetail} onChange={(e) => setFormData({...formData, scenarioDetail: e.target.value})}></textarea>
            </div>
            <div className="space-y-1">
              <label className={labelStyle}>진행전 체크사항</label>
              <input type="text" placeholder="예: 정밀 타겟팅 시 할증 발생 가능" className={inputStyle} value={formData.cautionDetail} onChange={(e) => setFormData({...formData, cautionDetail: e.target.value})} />
            </div>
          </div>
        </section>

        <section className={cardStyle}>
           <div className="mb-8 border-b border-gray-100 pb-3">
            <h3 className={sectionTitleStyle}>STEP 5. &nbsp; 상품 소개서 업로드</h3>
          </div>
          <div 
            onClick={() => proposalInputRef.current?.click()}
            className="border-2 border-dashed border-blue-100 rounded-lg p-16 bg-blue-50/20 flex flex-col items-center justify-center gap-6 group hover:bg-blue-50/40 transition-all cursor-pointer shadow-none"
          >
              <input 
                type="file" 
                ref={proposalInputRef}
                accept=".pdf,.ppt,.pptx"
                onChange={handleProposalChange}
                className="hidden" 
              />
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-none">
                  {proposalFile ? (
                    <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  ) : (
                    <svg className="w-8 h-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                  )}
              </div>
              <div className="text-center space-y-2">
                <p className="text-lg font-bold text-gray-900">
                  {proposalFile ? proposalFile.name : '파일을 드래그하거나 클릭하여 업로드'}
                </p>
                <p className="text-sm font-bold text-gray-400">PDF, PPT, PPTX 형식 지원 (최대 30MB)</p>
              </div>
              <button className="px-8 py-3 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-50 transition-all shadow-none">
                {proposalFile ? '파일 변경' : '파일 선택'}
              </button>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl border-t border-gray-100 py-6 px-4 z-[120] shadow-none">
        <div className={`${formMaxWidthClass} mx-auto flex items-center justify-between gap-6`}>
          <div className="hidden md:block">
             <p className="text-[12px] font-bold text-gray-400">* 필수 항목을 모두 입력해야 등록 신청이 가능합니다.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button className="flex-1 md:w-36 py-4 bg-[#F8F9FA] text-gray-400 rounded-lg font-bold hover:bg-gray-100 transition-all text-sm shadow-none">임시 저장</button>
            <button onClick={handleShowPreview} className="flex-[2] md:w-72 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all active:scale-95 text-sm shadow-none">상품 등록 미리보기</button>
          </div>
        </div>
      </div>
    </div>
  );


}

export default PartnerOnboarding;
