import React, { useState } from 'react';
import { getMarketingAdvisorStrategy, CampaignRecommendationResponse } from '../services/geminiService';
import { CampaignFilter } from '../types';
import { Sparkles, X, Globe, MessageSquare, ArrowRight, Zap } from 'lucide-react';

interface AIChatBotProps {
    currentFilters: CampaignFilter;
}

const AIChatBot: React.FC<AIChatBotProps> = ({ currentFilters }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<CampaignRecommendationResponse | string | null>(null);
  const [situation, setSituation] = useState('');
  const [url, setUrl] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!situation.trim()) {
      alert('상황을 입력해주세요.');
      return;
    }

    setLoading(true);
    const result = await getMarketingAdvisorStrategy(situation, url);
    setResponse(result);
    setIsSubmitted(true);
    setLoading(false);
  };

  const resetForm = () => {
    setResponse(null);
    setIsSubmitted(false);
    setSituation('');
    setUrl('');
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center py-16 text-blue-600">
          <div className="relative mb-6">
            <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
            <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-blue-400" fill="currentColor" />
          </div>
          <p className="text-[15px] font-bold text-gray-900 mb-1">AI가 전략을 수립 중입니다</p>
          <p className="text-[13px] text-gray-500">잠시만 기다려 주세요...</p>
        </div>
      );
    }

    if (isSubmitted && response) {
      return (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-100/50">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" fill="currentColor" />
              </div>
              <h4 className="font-bold text-gray-900 text-[16px]">마케팅 전략 브리핑</h4>
            </div>
            <p className="text-gray-700 text-[14px] leading-[1.7] font-medium">
              {typeof response === 'string' ? response : response.summary}
            </p>
          </div>
          
          {typeof response !== 'string' && (
            <div className="space-y-4">
              <h4 className="text-[12px] font-bold text-gray-400 uppercase tracking-wider ml-1">추천 광고 상품</h4>
              <div className="space-y-3">
                {response.recommendations.map((rec, idx) => (
                  <div key={idx} className="bg-blue-50/30 border border-blue-100/50 rounded-lg p-5 shadow-sm hover:border-blue-300 transition-all group">
                    <div className="flex items-center gap-3 mb-2.5">
                      <span className="w-6 h-6 bg-blue-600 text-white text-[11px] font-bold rounded-md flex items-center justify-center shadow-sm">
                        {idx + 1}
                      </span>
                      <h5 className="font-bold text-gray-900 text-[15px]">{rec.type}</h5>
                    </div>
                    <p className="text-gray-600 text-[13px] leading-relaxed font-medium">
                      {rec.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 space-y-3">
            <button 
              className="w-full py-3.5 bg-gray-900 text-white rounded-lg font-bold text-[14px] hover:bg-black transition-all flex items-center justify-center gap-2 group opacity-50 cursor-not-allowed"
              disabled
            >
              추천 상품 리스트 보기
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={resetForm}
              className="w-full py-3.5 bg-white border border-gray-200 text-gray-500 rounded-lg font-bold text-[14px] hover:bg-gray-50 transition-all"
            >
              다시 제안받기
            </button>
          </div>
        </div>
      );
    }

    return (
      <form onSubmit={handleConsult} className="space-y-8 animate-in fade-in duration-500">
        <div className="space-y-2">
          <h3 className="text-[18px] font-bold text-gray-900 leading-tight">
            어떤 광고를 해야 할지 걱정되시나요?
          </h3>
          <p className="text-[14px] text-gray-500 font-medium leading-relaxed">
            현재 상황을 편하게 입력해 주세요.<br />
            AI가 당신에게 딱 맞는 광고 전략을 제안해 드립니다.
          </p>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-[13px] font-bold text-gray-700 ml-1">
              <MessageSquare className="w-4 h-4 text-blue-500" />
              나의 상황 설명 <span className="text-red-500">*</span>
            </label>
            <textarea 
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              placeholder="예: 이번에 AI 이미지 합성 플랫폼 'ImageBaker'를 오픈했습니다. 중소기업 실무자들을 대상으로 홍보하고 싶은데 어떻게 시작해야 할까요?"
              className="w-full h-32 px-5 py-4 bg-gray-50 border border-transparent rounded-xl text-[14px] font-medium focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none placeholder:text-gray-300"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-2 text-[13px] font-bold text-gray-700 ml-1">
              <Globe className="w-4 h-4 text-blue-500" />
              홈페이지 URL (선택)
            </label>
            <input 
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-xl text-[14px] font-medium focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-gray-300"
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-[16px] hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group"
        >
          AI 전략 제안받기
          <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" fill="currentColor" />
        </button>
      </form>
    );
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
      {isOpen && (
        <div className="w-[380px] md:w-[420px] bg-white rounded-2xl border border-gray-100 overflow-hidden mb-4 animate-in fade-in slide-in-from-bottom-8 duration-500 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]">
          <div className="bg-blue-50 border-b border-blue-100 px-8 py-5 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <div>
                <span className="font-bold text-[16px] text-gray-900 block">AI 마케팅 어드바이저</span>
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">Beta Service</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-50 transition-colors text-gray-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-8 max-h-[600px] overflow-y-auto custom-scrollbar">
            {renderContent()}
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all active:scale-95 group relative ${
          isOpen ? 'bg-gray-900 shadow-2xl' : 'bg-blue-600 hover:bg-blue-700'
        }`}
      >
        {isOpen ? (
          <X className="w-8 h-8 text-white" />
        ) : (
          <Zap className="w-8 h-8 text-white group-hover:rotate-12 transition-transform" fill="white" />
        )}
        
        {!isOpen && (
          <div className="absolute right-20 bg-gray-900 text-white px-5 py-3 rounded-2xl text-[14px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 pointer-events-none shadow-2xl flex items-center gap-2">
            광고가 처음이신가요? <span className="text-blue-400">AI가 전략을 짜드립니다</span>
          </div>
        )}
      </button>
    </div>
  );
};

export default AIChatBot;
