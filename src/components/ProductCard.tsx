import React from 'react';
import { AdProduct } from '../types';
import { Heart, Users, Target } from 'lucide-react';

interface ProductCardProps {
  product: AdProduct;
  onClick?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 transition-all duration-300 cursor-pointer flex flex-col h-full hover:shadow-xl hover:shadow-gray-100/50"
    >
      {/* Image Area */}
      <div className="relative aspect-[1.4/1] overflow-hidden bg-gray-50">
        <img 
          src={product.imageUrl} 
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800';
          }}
        />
        
        {/* Certification & Tags */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
          <div className="flex gap-2">
            {product.isVerified && (
              <span className="bg-blue-600 text-white text-[11px] font-bold px-2 py-1 rounded-md shadow-lg">
                인증
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1.5 items-start">
            {product.tags.slice(0, 3).map(tag => (
              <span key={tag} className="bg-white/90 backdrop-blur-sm text-[10px] font-bold text-gray-700 px-2 py-1 rounded-md shadow-sm border border-white/20">
                #{tag.replace(/^#/, '')}
              </span>
            ))}
          </div>
        </div>

        {/* Heart Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); }}
          className="absolute top-4 right-4 w-10 h-10 bg-black/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-white hover:text-red-500 transition-all active:scale-90"
        >
          <Heart className="w-5 h-5" />
        </button>
      </div>

      {/* Content Area */}
      <div className="px-5 pt-4 pb-5 flex flex-col flex-1">
        {/* Category Chip & Promotion Badge */}
        <div className="mb-3 flex items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold tracking-tight">
            {product.category === 'SNS' ? 'SNS / 인플루언서 협업' : 
             product.category === 'APP_PLATFORM' ? '앱 / 플랫폼 광고' : 
             product.category === 'ONLINE_CONTENT' ? '온라인 / 콘텐츠 광고' : 
             product.category === 'DOOH_OFFLINE' ? 'DOOH / 오프라인 광고' : 
             product.category === 'ETC' ? '기타 광고 상품' : 
             product.category === 'NEW' ? '신규 광고 상품' :
             product.category === 'PROMO' ? '프로모션 상품' : '기타 광고 상품'}
          </span>
          {product.isPromotion && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-orange-500 text-white text-[9px] font-bold tracking-tight">
              프로모션
            </span>
          )}
        </div>

        {/* Title & Company */}
        <div className="mb-3">
          <h3 className="text-[16px] font-bold text-gray-900 mb-1 line-clamp-1 leading-tight tracking-tight">
            {product.title}
          </h3>
          <p className="text-[11px] font-bold mb-1 text-gray-400">
            [공급사] {product.companyName}
          </p>
        </div>

        {/* Summary */}
        <p className="text-[12px] text-gray-500 leading-relaxed mb-4 line-clamp-2 min-h-[2.4rem]">
          {product.summary}
        </p>

        {/* Details (Target & Purpose) */}
        <div className="py-3 mb-3.5 border-y border-gray-100">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-gray-600">
              <Users className="w-4 h-4 text-gray-400" />
              <span className="text-[12px] font-bold">{product.targetOptions}</span>
            </div>
            <div className="flex items-center gap-2.5 text-gray-600">
              <Target className="w-4 h-4 text-gray-400" />
              <span className="text-[12px] font-bold">{product.purposes}</span>
            </div>
          </div>
        </div>

        {/* Budget */}
        <div className="mt-auto">
          <p className="text-[13px] font-bold text-blue-600">
            최소 예산 {product.minBudget}만 원~
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
