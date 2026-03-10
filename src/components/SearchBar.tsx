import React, { useState, useRef, useEffect } from 'react';
import { CampaignFilter } from '../types';
import SearchPopoverContent from './SearchPopoverContent';

interface SearchBarProps {
  onSearch: (filters: CampaignFilter) => void;
  isCompact?: boolean;
  initialTab?: string | null;
  onTabOpened?: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isCompact, initialTab, onTabOpened }) => {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<CampaignFilter>({
    brandName: '',
    objective: '목적 설정',
    minBudget: '0',
    maxBudget: '5000',
    schedule: '일정 추가',
    scheduleType: 'FIX'
  });

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
      setIsExpanded(true);
      onTabOpened?.();
    }
  }, [initialTab]);

  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setActiveTab(null);
        if (isCompact) setIsExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCompact]);

  const handleSearch = () => {
    onSearch(filters);
    setActiveTab(null);
    setIsExpanded(false);
  };

  const handleTabClick = (tab: string) => {
    setActiveTab(activeTab === tab ? null : tab);
    setIsExpanded(true);
  };

  return (
    <div className={`relative mx-auto transition-all w-full px-4 md:px-0 ${isCompact ? 'max-w-4xl' : 'max-w-5xl mt-8 mb-16'}`} ref={searchRef}>
      {!isExpanded && (
        <div 
          onClick={() => setIsExpanded(true)}
          className="md:hidden flex items-center bg-white border border-gray-200 rounded-full p-1.5 px-4 gap-3 cursor-pointer transition-all active:scale-[0.98] shadow-lg"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shrink-0">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="text-[11px] font-bold text-gray-900 truncate">
              {filters.objective} • {filters.maxBudget}만 • {filters.schedule.split(' — ')[0]}
            </div>
            <div className="text-[9px] text-gray-400 font-bold">어떤 광고를 찾으시나요?</div>
          </div>
        </div>
      )}

      <div className={`
        bg-white border border-gray-100 rounded-full flex flex-col md:flex-row items-stretch md:items-center p-2 hover:border-gray-200 transition-all relative z-[101]
        ${!isExpanded ? 'hidden md:flex shadow-xl' : 'flex shadow-2xl md:shadow-xl animate-in slide-in-from-top-2 duration-300'}
      `}>
        {isExpanded && (
          <div className="md:hidden flex items-center justify-between px-5 pt-4 pb-2">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">검색 상세 설정</h3>
            <button onClick={() => {setActiveTab(null); setIsExpanded(false);}} className="flex items-center gap-1.5 text-gray-500 hover:text-gray-900 transition-colors">
              <span className="text-[11px] font-bold">닫기</span>
              <div className="w-6 h-6 bg-gray-100 rounded-lg flex items-center justify-center">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </button>
          </div>
        )}

        <div className={`flex-1 px-5 py-3 md:py-2.5 rounded-full cursor-pointer transition-colors ${activeTab === 'objective' ? 'bg-blue-50/70 md:bg-blue-50/50 z-10' : 'hover:bg-gray-50/80'}`} onClick={() => handleTabClick('objective')}>
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">캠페인 목적</p>
          <p className={`text-[13px] font-bold truncate ${filters.objective !== '목적 설정' ? 'text-blue-600' : 'text-gray-800'}`}>{filters.objective}</p>
        </div>

        <div className="hidden md:block w-[1px] h-6 bg-gray-100"></div>

        <div className={`flex-1 px-5 py-3 md:py-2.5 rounded-full cursor-pointer transition-colors ${activeTab === 'budget' ? 'bg-blue-50/70 md:bg-blue-50/50 z-10' : 'hover:bg-gray-50/80'}`} onClick={() => handleTabClick('budget')}>
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">캠페인 예산</p>
          <p className={`text-[13px] font-bold ${filters.minBudget !== '0' ? 'text-blue-600' : 'text-gray-800'}`}>
            {filters.minBudget !== '0' ? `₩${filters.minBudget}만 — ₩${filters.maxBudget}만` : '예산 설정'}
          </p>
        </div>

        <div className="hidden md:block w-[1px] h-6 bg-gray-100"></div>

        <div className={`flex-1 px-5 py-3 md:py-2.5 rounded-full cursor-pointer transition-colors ${activeTab === 'schedule' ? 'bg-blue-50/70 md:bg-blue-50/50 z-10' : 'hover:bg-gray-50/80'}`} onClick={() => handleTabClick('schedule')}>
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">캠페인 일정</p>
          <p className={`text-[13px] font-bold truncate ${filters.schedule !== '일정 추가' ? 'text-blue-600' : 'text-gray-800'}`}>{filters.schedule}</p>
        </div>

        <button onClick={handleSearch} className="bg-blue-600 mt-2 md:mt-0 p-4 md:p-3.5 md:mr-3 rounded-full text-white hover:bg-blue-700 transition-all flex items-center justify-center md:justify-start gap-2 group md:px-7 active:scale-95">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="text-[13px] md:text-xs font-bold">검색</span>
        </button>
      </div>

      {activeTab && (
        <div className="relative z-[200]">
          <div className={`absolute top-2 ${activeTab === 'objective' ? 'left-0 md:left-[5%]' : activeTab === 'budget' ? 'left-0 md:left-[25%]' : 'left-0 md:right-0 md:left-auto'}`}>
            <SearchPopoverContent activeTab={activeTab as any} filters={filters} setFilters={setFilters} onClose={() => setActiveTab(null)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
