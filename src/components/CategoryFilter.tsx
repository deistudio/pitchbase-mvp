import React from 'react';
import { CATEGORIES } from '../constants';
import { CategoryType } from '../types';

interface CategoryFilterProps {
  activeCategory: CategoryType;
  onCategoryChange: (id: CategoryType) => void;
  isCompact?: boolean;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ activeCategory, onCategoryChange, isCompact }) => {
  return (
    <div className={`flex justify-center overflow-x-auto scrollbar-hide`}>
      <div className={`flex items-center gap-1 ${isCompact ? 'bg-gray-50 border border-gray-100 p-1.5 rounded-xl' : 'bg-white/60 backdrop-blur-md rounded-lg p-2 border border-gray-100'}`}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id as CategoryType)}
            className={`
              flex items-center gap-2 px-5 transition-all duration-300
              ${isCompact ? 'py-3.5 rounded-lg' : 'flex-col min-w-[110px] py-4 rounded-lg'}
              ${activeCategory === cat.id 
                ? 'text-blue-600' 
                : 'text-gray-400 hover:text-gray-600'}
            `}
          >
            <div className={`transition-transform duration-300 ${activeCategory === cat.id ? 'scale-110' : ''}`}>
              <cat.icon className={isCompact ? "w-4 h-4" : "w-5 h-5"} />
            </div>
            <span className={`${isCompact ? 'text-[12px]' : 'text-[11px]'} font-bold tracking-tight whitespace-nowrap`}>
              {cat.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
