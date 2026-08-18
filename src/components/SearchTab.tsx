import React, { useState } from 'react';
import { Search, Star, Clock, Plus, Utensils } from 'lucide-react';
import { Store, Product } from '../types';
import { MOCK_STORES, MOCK_PRODUCTS, CATEGORIES } from '../data/mockData';

interface SearchTabProps {
  onSelectStore: (store: Store) => void;
  onSelectProduct: (product: Product, store: Store) => void;
  initialCategory?: string;
}

export const SearchTab: React.FC<SearchTabProps> = ({
  onSelectStore,
  onSelectProduct,
  initialCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'todos');

  // Filter stores
  const filteredStores = MOCK_STORES.filter((store) => {
    const matchesCat = selectedCategory === 'todos' || store.categorySlug === selectedCategory;
    const matchesSearch = store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          store.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Filter products across all stores
  const allProductsList: { product: Product; store: Store }[] = [];
  Object.keys(MOCK_PRODUCTS).forEach((storeId) => {
    const store = MOCK_STORES.find((s) => s.id === storeId);
    if (store) {
      MOCK_PRODUCTS[storeId].forEach((prod) => {
        if (
          prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          prod.description.toLowerCase().includes(searchQuery.toLowerCase())
        ) {
          allProductsList.push({ product: prod, store });
        }
      });
    }
  });

  return (
    <div className="pb-24 pt-3 max-w-md mx-auto space-y-4 animate-fade-in px-4">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="O que você quer comer hoje?"
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-gray-200 text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-amber-400 text-gray-900 placeholder:text-gray-400 font-medium"
          autoFocus
        />
      </div>

      {/* Categories filter pills */}
      <div className="overflow-x-auto no-scrollbar flex space-x-2 py-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 transition-all ${
              selectedCategory === cat.id
                ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Results */}
      {searchQuery.trim() !== '' && allProductsList.length > 0 && (
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Produtos encontrados</h3>
          <div className="space-y-2.5">
            {allProductsList.map(({ product, store }) => (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product, store)}
                className="bg-white rounded-2xl p-3 shadow-xs border border-gray-100 flex items-center space-x-3 cursor-pointer hover:shadow-md transition-shadow group"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 rounded-xl object-cover border border-gray-100 shrink-0"
                />
                <div className="flex-1 overflow-hidden">
                  <h4 className="text-sm font-bold text-gray-900 group-hover:text-amber-600 truncate">
                    {product.name}
                  </h4>
                  <p className="text-[11px] text-gray-500 truncate mb-1">{store.name}</p>
                  <p className="text-xs font-extrabold text-gray-900">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 group-hover:bg-amber-400 group-hover:text-slate-900 transition-colors">
                  <Plus className="w-4 h-4 font-bold" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stores list */}
      <div className="space-y-3 pt-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
          Lojas {selectedCategory !== 'todos' ? `(${selectedCategory})` : ''}
        </h3>
        {filteredStores.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm">
            Nenhuma loja encontrada para esta busca.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredStores.map((store) => (
              <div
                key={store.id}
                onClick={() => onSelectStore(store)}
                className="bg-white rounded-2xl p-3.5 shadow-xs border border-gray-100 flex items-center space-x-3.5 hover:shadow-md transition-all cursor-pointer group"
              >
                <img
                  src={store.logo}
                  alt={store.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-gray-100 shadow-xs group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center justify-between mb-0.5">
                    <h3 className="text-sm font-bold text-gray-900 truncate group-hover:text-amber-600 transition-colors">
                      {store.name}
                    </h3>
                    <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      Aberto
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">{store.category}</p>
                  <div className="flex items-center space-x-3 text-xs font-semibold text-gray-700">
                    <span className="flex items-center text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-current mr-1" />
                      {store.rating}
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="flex items-center text-gray-500">
                      <Clock className="w-3.5 h-3.5 mr-1 text-gray-400" />
                      {store.deliveryTime}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
