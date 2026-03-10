import React, { useState } from 'react';
import { motion } from 'motion/react';

interface CalendarPopoverProps {
  onSelect: (date: string) => void;
  onClose: () => void;
}

const CalendarPopover: React.FC<CalendarPopoverProps> = ({ onSelect, onClose }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [scheduleType, setScheduleType] = useState<'FIX' | 'FLEX'>('FIX');

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

    const isSelected = (day: number) => {
      const d = new Date(year, month, day);
      return (startDate && d.getTime() === startDate.getTime()) || (endDate && d.getTime() === endDate.getTime());
    };

    const isInRange = (day: number) => {
      if (!startDate || !endDate) return false;
      const d = new Date(year, month, day);
      return d > startDate && d < endDate;
    };

    const handleDateClick = (day: number) => {
      const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      if (!startDate || (startDate && endDate)) {
        setStartDate(clickedDate);
        setEndDate(null);
      } else if (startDate && !endDate) {
        if (clickedDate < startDate) {
          setEndDate(startDate);
          setStartDate(clickedDate);
        } else {
          setEndDate(clickedDate);
        }
      }
    };

    return (
      <div className="w-full">
        <div className="flex items-center justify-between mb-4 px-2">
          <button type="button" onClick={() => setCurrentDate(new Date(year, month - 1))} className="p-1 hover:bg-gray-100 rounded-lg">
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <span className="font-bold text-sm text-gray-800">{year}년 {month + 1}월</span>
          <button type="button" onClick={() => setCurrentDate(new Date(year, month + 1))} className="p-1 hover:bg-gray-100 rounded-lg">
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
        <div className="grid grid-cols-7 mb-2">
          {weekdays.map(d => <span key={d} className="text-center text-[10px] font-bold text-gray-300 py-1">{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-y-1">
          {Array(firstDay).fill(null).map((_, i) => <div key={`empty-${i}`} />)}
          {days.map(day => (
            <button
              key={day}
              type="button"
              onClick={() => handleDateClick(day)}
              className={`
                relative h-9 flex items-center justify-center text-xs font-bold transition-all
                ${isSelected(day) ? 'bg-blue-600 text-white rounded-lg z-10 scale-105' : 'text-gray-700 hover:bg-blue-50 hover:rounded-lg'}
                ${isInRange(day) ? 'bg-blue-50 text-blue-600' : ''}
              `}
            >
              {day}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-lg border border-gray-100 p-6 shadow-2xl shadow-blue-900/20 z-50">
      <div className="flex bg-gray-50 p-1 rounded-lg mb-6">
        <button type="button" onClick={() => setScheduleType('FIX')} className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${scheduleType === 'FIX' ? 'bg-white border border-gray-100 text-gray-800 shadow-sm' : 'text-gray-400'}`}>날짜 지정</button>
        <button type="button" onClick={() => setScheduleType('FLEX')} className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${scheduleType === 'FLEX' ? 'bg-white border border-gray-100 text-gray-800 shadow-sm' : 'text-gray-400'}`}>유연한 일정</button>
      </div>
      {scheduleType === 'FLEX' ? (
        <div className="grid grid-cols-3 gap-2">
          {['하루', '일주일', '한달'].map(s => (
            <button key={s} type="button" onClick={() => { onSelect(s); onClose(); }} className="p-4 rounded-lg border border-gray-100 font-bold text-xs transition-all hover:bg-blue-50 hover:border-blue-500">{s}</button>
          ))}
        </div>
      ) : (
        <div className="px-2">
          {renderCalendar()}
          <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
              <div className="text-[10px] font-bold text-gray-400">{startDate && !endDate ? "종료일 선택" : startDate && endDate ? "선택 완료" : "시작일 선택"}</div>
              <button type="button" onClick={() => {
                if (startDate && endDate) {
                    const startStr = `${startDate.getFullYear()}.${String(startDate.getMonth() + 1).padStart(2, '0')}.${String(startDate.getDate()).padStart(2, '0')}`;
                    const endStr = `${endDate.getFullYear()}.${String(endDate.getMonth() + 1).padStart(2, '0')}.${String(endDate.getDate()).padStart(2, '0')}`;
                    onSelect(`${startStr} — ${endStr}`);
                    onClose();
                }
              }} disabled={!startDate || !endDate} className="px-6 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg disabled:opacity-30 transition-all">확인</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarPopover;
