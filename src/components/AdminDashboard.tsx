import React, { useState } from 'react';
import { AdProduct, CategoryType } from '../types';
import { CATEGORIES } from '../constants';
import PartnerOnboarding from './PartnerOnboarding';

interface AdminDashboardProps {
  products: AdProduct[];
  onSave: (updatedProducts: AdProduct[]) => void;
  onBack: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ products, onSave, onBack }) => {
  const [editingProduct, setEditingProduct] = useState<AdProduct | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const handleAdd = () => {
    setIsAddingNew(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('정말 이 상품을 삭제하시겠습니까?')) {
      onSave(products.filter(p => p.id !== id));
    }
  };

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSaveFromOnboarding = (updatedProduct: AdProduct) => {
    const exists = products.find(p => p.id === updatedProduct.id);
    if (exists) {
      onSave(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    } else {
      onSave([updatedProduct, ...products]);
    }
    setEditingProduct(null);
    setIsAddingNew(false);
  };

  if (editingProduct || isAddingNew) {
    return (
      <PartnerOnboarding 
        initialData={editingProduct || undefined}
        onBack={() => { setEditingProduct(null); setIsAddingNew(false); }}
        onComplete={handleSaveFromOnboarding}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white p-6 md:p-12 animate-in fade-in duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">상품 데이터 관리</h1>
          <div className="flex gap-3">
            <div className="relative">
              <input 
                type="text" 
                placeholder="상품명 또는 카테고리 검색..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white transition-all w-64"
              />
              <svg className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
            <button onClick={handleAdd} className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all">+ 새 상품 추가</button>
            <button onClick={onBack} className="px-6 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-black transition-all">나가기</button>
          </div>
        </div>

        <div className="border border-gray-100 rounded-3xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="px-8 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">상품명 / 카테고리</th>
                <th className="px-8 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-right">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50/30 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden border border-gray-100 shrink-0">
                        <img src={p.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase">{p.category}</span>
                          <span className="text-[10px] font-bold text-gray-300">/ {p.subCategory || '일반'}</span>
                        </div>
                        <div className="font-bold text-gray-800 text-[15px] group-hover:text-blue-600 transition-colors">
                          {p.companyName && <span className="text-gray-400 font-medium mr-2">[{p.companyName}]</span>}
                          {p.companyName ? p.title.replace(`[${p.companyName}]`, '').trim() : p.title}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => {
                          const updated = products.map(item => 
                            item.id === p.id ? { ...item, isVerified: !item.isVerified } : item
                          );
                          onSave(updated);
                        }}
                        className={`px-4 py-2 rounded-lg font-bold text-xs transition-all active:scale-95 ${
                          p.isVerified 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-gray-50 text-gray-400 hover:bg-blue-50 hover:text-blue-600'
                        }`}
                      >
                        인증
                      </button>
                      <button 
                        onClick={() => {
                          const updated = products.map(item => 
                            item.id === p.id ? { ...item, isNew: !item.isNew } : item
                          );
                          onSave(updated);
                        }}
                        className={`px-4 py-2 rounded-lg font-bold text-xs transition-all active:scale-95 ${
                          p.isNew 
                            ? 'bg-emerald-500 text-white' 
                            : 'bg-gray-50 text-gray-400 hover:bg-emerald-50 hover:text-emerald-500'
                        }`}
                      >
                        신규
                      </button>
                      <button 
                        onClick={() => {
                          const updated = products.map(item => 
                            item.id === p.id ? { ...item, isPromotion: !item.isPromotion } : item
                          );
                          onSave(updated);
                        }}
                        className={`px-4 py-2 rounded-lg font-bold text-xs transition-all active:scale-95 ${
                          p.isPromotion 
                            ? 'bg-orange-500 text-white' 
                            : 'bg-gray-50 text-gray-400 hover:bg-orange-50 hover:text-orange-500'
                        }`}
                      >
                        프로모션
                      </button>
                      <button 
                        onClick={() => setEditingProduct(p)} 
                        className="px-4 py-2 bg-gray-50 text-gray-500 rounded-lg font-bold text-xs hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                      >
                        수정
                      </button>
                      <button 
                        onClick={() => handleDelete(p.id)} 
                        className="px-4 py-2 bg-gray-50 text-gray-300 rounded-lg font-bold text-xs hover:bg-red-500 hover:text-white transition-all active:scale-95"
                      >
                        삭제
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
