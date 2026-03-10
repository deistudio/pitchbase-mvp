import React, { useState, useEffect } from 'react';
import { AdProduct, CampaignFilter } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import CalendarPopover from './CalendarPopover';
import { X, Info, ChevronDown, Calendar, Mail, Phone, Building2, User, Check, ArrowLeft } from 'lucide-react';

interface RequestProposalProps {
  products: AdProduct[];
  filters: CampaignFilter;
  onBack: () => void;
  onSuccess: () => void;
}

const RequestProposal: React.FC<RequestProposalProps> = ({ products: initialProducts, filters, onBack, onSuccess }) => {
  const [products, setProducts] = useState<AdProduct[]>(initialProducts);
  const [formData, setFormData] = useState({
    goal: '',
    budget: `${filters.minBudget}만원 ~ ${filters.maxBudget}만원`,
    schedule: filters.schedule,
    company: '피치컴퍼니',
    name: '김마케터',
    email: '',
    contactMethod: 'EMAIL', // 'EMAIL' | 'PHONE'
    kpi: 'BRANDING', // 'BRANDING' | 'TRAFFIC' | 'CONVERSION' | 'LEAD' | 'RETENTION'
    targets: ['관심사/행동'],
    industries: [] as string[],
    otherIndustry: '',
    otherQuestion: '',
    questions: ['상세 견적서(단가표)를 받아보고 싶습니다.', '유사 업종의 성공 레퍼런스를 확인하고 싶습니다.']
  });

  const [isBudgetOpen, setIsBudgetOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const budgetOptions = [
    '100만원 미만',
    '100만원 ~ 500만원',
    '500만원 ~ 1,000만원',
    '1,000만원 ~ 3,000만원',
    '3,000만원 ~ 5,000만원',
    '5,000만원 이상',
    '협의 필요'
  ];

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRemoveProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (products.length === 0) {
      alert('요청할 상품이 없습니다.');
      return;
    }
    if (!formData.email || !formData.goal) {
      alert('필수 항목을 모두 입력해주세요.');
      return;
    }
    
    setIsSubmitting(true);
    
    // MVP Simulation: 0.5s loading then success
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
  };

  const toggleItem = (list: string[], item: string, field: 'targets' | 'questions' | 'industries') => {
    setFormData(prev => ({
      ...prev,
      [field]: list.includes(item) 
        ? list.filter(t => t !== item) 
        : [...list, item]
    }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-8 relative">
          <Check className="w-12 h-12 text-blue-600 relative z-10" strokeWidth={3} />
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-blue-100 rounded-full"
          />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-10 tracking-tight">제안 요청이 성공적으로 전달되었습니다!</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onSuccess} 
            className="px-10 py-5 bg-gray-900 text-white font-bold rounded-2xl hover:bg-gray-800 transition-all active:scale-95"
          >
            홈으로 돌아가기
          </button>
          <button 
            className="px-10 py-5 bg-white border-2 border-gray-100 text-gray-600 font-bold rounded-2xl hover:bg-gray-50 transition-all active:scale-95"
          >
            요청 내역 확인하기
          </button>
        </div>
      </div>
    );
  }

  if (products.length === 0 && initialProducts.length > 0) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <X className="w-10 h-10 text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">요청 대상 상품이 없습니다.</h2>
        <p className="text-gray-500 mb-8">상품을 다시 선택한 후 제안 요청을 진행해주세요.</p>
        <button onClick={onBack} className="px-8 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all">
          돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] animate-in fade-in duration-500">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-[110]">
        <div className="max-w-[1440px] mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <button onClick={onBack} className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-all active:scale-95">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">제안 요청서 작성</h1>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <div className="flex -space-x-2">
              {products.slice(0, 3).map(p => (
                <div key={p.id} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-gray-100">
                  <img src={p.imageUrl} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
              {products.length > 3 && (
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-900 text-white text-[10px] font-bold flex items-center justify-center">
                  +{products.length - 3}
                </div>
              )}
            </div>
            <span className="text-sm font-bold text-gray-400 ml-2">총 {products.length}개 상품 요청 중</span>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-6 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-8 space-y-8">
            {/* High Intent Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-blue-50 border border-blue-100 rounded-2xl p-4 md:p-5 flex items-center relative overflow-hidden"
            >
              <div className="relative z-10 flex items-center gap-3">
                <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">High Intent</span>
                <p className="text-base font-bold text-blue-900">고의도 리드로 분류되어 우선 처리됩니다.</p>
              </div>
              {/* Abstract background elements */}
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-200/10 rounded-full blur-3xl" />
              <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-200/10 rounded-full blur-3xl" />
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Section 1: Campaign Info */}
              <section className="bg-white rounded-2xl border border-gray-100 p-8 md:p-10">
                <div className="flex items-center gap-4 mb-10">
                  <span className="w-8 h-8 rounded-full bg-gray-900 text-white text-[12px] font-bold flex items-center justify-center">1</span>
                  <h3 className="text-xl font-bold text-gray-900">캠페인 기본 정보</h3>
                </div>
                
                <div className="space-y-10">
                  <div>
                    <label className="block text-[16px] font-bold text-gray-900 tracking-normal mb-3">캠페인 한 줄 목표 <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <input 
                        type="text" 
                        required 
                        placeholder="예: 2030 여성 대상 신규 기초화장품 런칭 및 구매 전환"
                        value={formData.goal} 
                        onChange={e => setFormData({...formData, goal: e.target.value})} 
                        className="w-full px-6 py-5 bg-gray-50 border border-transparent rounded-xl text-[15px] font-bold text-gray-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-gray-300" 
                      />
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300">
                        <Info className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="relative">
                      <label className="block text-[16px] font-bold text-gray-900 tracking-normal mb-3">예산 규모 <span className="text-red-500">*</span></label>
                      <button 
                        type="button"
                        onClick={() => setIsBudgetOpen(!isBudgetOpen)}
                        className="w-full px-6 py-5 bg-gray-50 border border-transparent rounded-xl text-[15px] font-bold text-gray-800 flex justify-between items-center hover:bg-gray-100 transition-all"
                      >
                        <span>{formData.budget}</span>
                        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isBudgetOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      <AnimatePresence>
                        {isBudgetOpen && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-xl z-50 overflow-hidden"
                          >
                            {budgetOptions.map(option => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => {
                                  setFormData({...formData, budget: option});
                                  setIsBudgetOpen(false);
                                }}
                                className="w-full px-6 py-4 text-left text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all border-b border-gray-50 last:border-0"
                              >
                                {option}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-[16px] font-bold text-gray-900 tracking-normal mb-3">희망 일정 <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <button 
                          type="button"
                          onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                          className="w-full px-6 py-5 bg-gray-50 border border-transparent rounded-xl text-[15px] font-bold text-gray-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-left"
                        >
                          {formData.schedule || '일정 추가'}
                        </button>
                        <Calendar className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                        {isCalendarOpen && (
                          <CalendarPopover 
                            onSelect={(date) => {
                              setFormData({...formData, schedule: date});
                              setIsCalendarOpen(false);
                            }}
                            onClose={() => setIsCalendarOpen(false)}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 2: Targets */}
              <section className="bg-white rounded-2xl border border-gray-100 p-8 md:p-10">
                <div className="flex items-center gap-4 mb-10">
                  <span className="w-8 h-8 rounded-full bg-gray-900 text-white text-[12px] font-bold flex items-center justify-center">2</span>
                  <h3 className="text-xl font-bold text-gray-900">타겟 및 핵심 요건</h3>
                </div>

                <div className="space-y-12">
                  <div>
                    <label className="block text-[16px] font-bold text-gray-900 tracking-normal mb-6">주요 타겟 (복수 선택) <span className="text-red-500">*</span></label>
                    <div className="bg-gray-50/50 rounded-2xl p-6 md:p-8 border border-gray-100">
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-5 gap-x-8">
                        {[
                          '성별/연령', '지역 기반', '관심사/행동', 
                          '리타겟팅', '키워드', '디바이스/기술',
                          'B2B/산업군', '맞춤타겟', '기타'
                        ].map(target => (
                          <label key={target} className="flex items-center gap-3 cursor-pointer group">
                            <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${formData.targets.includes(target) ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-200 group-hover:border-blue-300'}`}>
                              {formData.targets.includes(target) && (
                                <Check className="w-3.5 h-3.5 text-white" strokeWidth={4} />
                              )}
                            </div>
                            <span className={`text-[15px] font-bold transition-colors ${formData.targets.includes(target) ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-700'}`}>{target}</span>
                            <input 
                              type="checkbox" 
                              className="sr-only" 
                              checked={formData.targets.includes(target)}
                              onChange={() => toggleItem(formData.targets, target, 'targets')}
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[16px] font-bold text-gray-900 tracking-normal mb-6">최종 전환 목표 (KPI) <span className="text-red-500">*</span></label>
                    <div className="bg-gray-50/50 rounded-2xl p-6 md:p-8 border border-gray-100">
                      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-y-5 gap-x-4">
                        {[
                          { id: 'BRANDING', label: '브랜딩/인지도' },
                          { id: 'TRAFFIC', label: '트래픽/유입' },
                          { id: 'CONVERSION', label: '전환/구매' },
                          { id: 'LEAD', label: '리드/DB 확보' },
                          { id: 'RETENTION', label: '리텐션/재방문' }
                        ].map(item => (
                          <label key={item.id} className="flex items-center gap-3 cursor-pointer group">
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${formData.kpi === item.id ? 'border-blue-600' : 'border-gray-200 group-hover:border-blue-300'}`}>
                              {formData.kpi === item.id && (
                                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />
                              )}
                            </div>
                            <span className={`text-[15px] font-bold transition-colors ${formData.kpi === item.id ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-700'}`}>{item.label}</span>
                            <input 
                              type="radio" 
                              name="kpi" 
                              checked={formData.kpi === item.id} 
                              onChange={() => setFormData({...formData, kpi: item.id})}
                              className="sr-only" 
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <label className="block text-[16px] font-bold text-gray-900 tracking-normal">궁금한 점을 체크해주세요 <span className="text-red-500">*</span></label>
                      <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-[10px] font-bold border border-blue-100 uppercase tracking-wider">공급자 답변 필수</span>
                    </div>
                    <div className="bg-gray-50/50 rounded-2xl p-6 md:p-8 border border-gray-100 space-y-4">
                      {[
                        '상세 견적서(단가표)를 받아보고 싶습니다.',
                        '유사 업종의 성공 레퍼런스를 확인하고 싶습니다.',
                        '운영 대행(소재 제작, 세팅) 범위가 궁금합니다.',
                        '정확한 타겟팅 옵션과 예상 모수를 알고 싶습니다.',
                        '기타'
                      ].map(q => (
                        <div key={q} className="space-y-3">
                          <label className="flex items-center gap-4 cursor-pointer group">
                            <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${formData.questions.includes(q) ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-200 group-hover:border-blue-300'}`}>
                              {formData.questions.includes(q) && (
                                <Check className="w-4 h-4 text-white" strokeWidth={4} />
                              )}
                            </div>
                            <span className={`text-[15px] font-bold transition-colors ${formData.questions.includes(q) ? 'text-gray-700' : 'text-gray-400 group-hover:text-gray-600'}`}>{q}</span>
                            <input 
                              type="checkbox" 
                              className="sr-only"
                              checked={formData.questions.includes(q)}
                              onChange={() => toggleItem(formData.questions, q, 'questions')}
                            />
                          </label>
                          {q === '기타' && formData.questions.includes('기타') && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="pl-10"
                            >
                              <textarea 
                                placeholder="궁금하신 내용을 자유롭게 입력해주세요."
                                value={formData.otherQuestion}
                                onChange={e => setFormData({...formData, otherQuestion: e.target.value})}
                                className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-500 transition-all min-h-[100px] resize-none"
                              />
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 3: Contact Info */}
              <section className="bg-white rounded-2xl border border-gray-100 p-8 md:p-10">
                <div className="flex items-center gap-4 mb-10">
                  <span className="w-8 h-8 rounded-full bg-gray-900 text-white text-[12px] font-bold flex items-center justify-center">3</span>
                  <h3 className="text-xl font-bold text-gray-900">담당자 및 회신 정보</h3>
                </div>

                <div className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[16px] font-bold text-gray-900 tracking-normal mb-3">회사명 <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <input type="text" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-xl text-[15px] font-bold focus:outline-none focus:border-blue-500 focus:bg-white transition-all" />
                        <Building2 className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[16px] font-bold text-gray-900 tracking-normal mb-3">담당자명 <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-xl text-[15px] font-bold focus:outline-none focus:border-blue-500 focus:bg-white transition-all" />
                        <User className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-[16px] font-bold text-gray-900 tracking-normal mb-3">이메일 (제안서 수신용) <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <input 
                        type="email" 
                        required 
                        placeholder="example@company.com"
                        value={formData.email} 
                        onChange={e => setFormData({...formData, email: e.target.value})} 
                        className="w-full px-6 py-5 bg-gray-50 border border-transparent rounded-xl text-[15px] font-bold focus:outline-none focus:border-blue-500 focus:bg-white transition-all" 
                      />
                      <Mail className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[16px] font-bold text-gray-900 tracking-normal mb-5">선호하는 회신 방식 <span className="text-red-500">*</span></label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <label className={`flex items-center gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all ${formData.contactMethod === 'EMAIL' ? 'border-blue-600 bg-blue-50/50' : 'border-gray-100 bg-white hover:border-blue-100'}`}>
                        <input type="radio" checked={formData.contactMethod === 'EMAIL'} onChange={() => setFormData({...formData, contactMethod: 'EMAIL'})} className="sr-only" />
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${formData.contactMethod === 'EMAIL' ? 'border-blue-600' : 'border-gray-200'}`}>
                          {formData.contactMethod === 'EMAIL' && <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />}
                        </div>
                        <div className="flex flex-col">
                          <span className={`text-[15px] font-bold ${formData.contactMethod === 'EMAIL' ? 'text-gray-900' : 'text-gray-400'}`}>이메일로 제안서 수신</span>
                          <span className="text-[11px] text-gray-400 font-medium">가장 빠르고 정확한 회신 방식</span>
                        </div>
                      </label>
                      <label className={`flex items-center gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all ${formData.contactMethod === 'PHONE' ? 'border-blue-600 bg-blue-50/50' : 'border-gray-100 bg-white hover:border-blue-100'}`}>
                        <input type="radio" checked={formData.contactMethod === 'PHONE'} onChange={() => setFormData({...formData, contactMethod: 'PHONE'})} className="sr-only" />
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${formData.contactMethod === 'PHONE' ? 'border-blue-600' : 'border-gray-200'}`}>
                          {formData.contactMethod === 'PHONE' && <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />}
                        </div>
                        <div className="flex flex-col">
                          <span className={`text-[15px] font-bold ${formData.contactMethod === 'PHONE' ? 'text-gray-900' : 'text-gray-400'}`}>전화 상담 필요</span>
                          <span className="text-[11px] text-gray-400 font-medium">상세 요건 협의가 필요한 경우</span>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              </section>
            </form>
          </div>

          {/* Right Column: Sticky Sidebar (Product List) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">요청 대상 상품</h4>
                <span className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg text-[11px] font-bold">{products.length}건</span>
              </div>
              
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence mode="popLayout">
                  {products.map(p => (
                    <motion.div 
                      key={p.id} 
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="group bg-gray-50/50 rounded-xl p-4 border border-gray-100 flex items-center gap-4 relative"
                    >
                      <div className="w-14 h-14 rounded-lg overflow-hidden border border-gray-100 shrink-0 bg-white">
                        <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5 truncate">{p.category}</div>
                        <div className="text-[14px] font-bold text-gray-900 tracking-tight truncate">{p.title}</div>
                      </div>
                      <button 
                        onClick={() => handleRemoveProduct(p.id)}
                        className="w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-300 hover:text-red-500 hover:border-red-100 transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100 space-y-4">
                <div className="flex justify-between items-center text-sm font-bold">
                  <span className="text-gray-400">총 요청 건수</span>
                  <span className="text-gray-900">{products.length}건</span>
                </div>
                <button 
                  onClick={handleSubmit} 
                  disabled={products.length === 0 || isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>요청 중...</span>
                    </>
                  ) : (
                    ` ${products.length}개 상품에 일괄 요청하기`
                  )}
                </button>
                <p className="text-[11px] text-gray-400 text-center leading-relaxed">
                  제안 요청 시 공급자에게 담당자 정보가 전달되며,<br />
                  영업일 기준 24시간 이내에 회신이 시작됩니다.
                </p>
              </div>
            </div>

            {/* Help Card */}
            <div className="bg-gray-900 rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h5 className="text-sm font-bold mb-2">작성이 어려우신가요?</h5>
                <p className="text-[12px] text-gray-400 leading-relaxed mb-4">전문 컨설턴트가 캠페인 목적에 맞는 최적의 상품 구성을 도와드립니다.</p>
                <button className="text-[12px] font-bold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
                  1:1 전문가 상담 신청하기
                  <ChevronDown className="-rotate-90 w-4 h-4" />
                </button>
              </div>
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-600/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Button */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 z-[120]">
        <button 
          onClick={handleSubmit} 
          disabled={products.length === 0 || isSubmitting}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>요청 중...</span>
            </>
          ) : (
            `${products.length}개 상품 일괄 요청`
          )}
        </button>
      </div>
    </div>
  );
};

export default RequestProposal;
