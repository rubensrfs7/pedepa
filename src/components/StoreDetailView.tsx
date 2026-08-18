import React, { useState } from 'react';
import { ArrowLeft, Star, Clock, DollarSign, Search, Plus, Check } from 'lucide-react';
import { Store, Product, CartItem } from '../types';
import { MOCK_PRODUCTS } from '../data/mockData';

interface StoreDetailViewProps {
  store: Store;
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
  cartItems: CartItem[];
  onOpenCart: () => void;
  favoriteStoreIds: string[];
  onToggleFavorite: (storeId: string) => void;
}

export const StoreDetailView: React.FC<StoreDetailViewProps> = ({
  store,
  onBack,
  onSelectProduct,
  cartItems,
  onOpenCart,
  favoriteStoreIds,
  onToggleFavorite,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const products = MOCK_PRODUCTS[store.id] || [];
  const isFavorite = favoriteStoreIds.includes(store.id);
  
  // Extract unique categories from products
  const categories = ['todos', ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'todos' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const storeCartItems = cartItems.filter((i) => i.storeId === store.id);
  const totalItemsCount = storeCartItems.reduce((acc, i) => acc + i.quantity, 0);
  const totalCartValue = storeCartItems.reduce((acc, i) => acc + i.product.price * i.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-24 animate-fade-in max-w-md mx-auto relative">
      {/* Banner & Header */}
      <div className="relative h-48 w-full bg-slate-900">
        <img
          src={store.banner}
          alt={store.name}
          className="w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-white/90 text-gray-800 p-2 rounded-full shadow-md hover:bg-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => onToggleFavorite(store.id)}
          className="absolute top-4 right-4 bg-white/90 text-gray-800 p-2 rounded-full shadow-md hover:bg-white transition-colors z-10"
          title={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
        >
          <Star className={`w-5 h-5 ${isFavorite ? 'text-amber-500 fill-current' : 'text-gray-400'}`} />
        </button>

        {/* Store floating card info */}
        <div className="absolute -bottom-10 left-4 right-4 bg-white rounded-2xl p-4 shadow-lg border border-gray-100 flex items-center space-x-3.5">
          <img
            src={store.logo}
            alt={store.name}
            className="w-16 h-16 rounded-xl object-cover shadow-md shrink-0 border border-gray-100"
          />
          <div className="overflow-hidden flex-1">
            <h1 className="text-base font-bold text-gray-900 truncate">{store.name}</h1>
            <p className="text-xs text-gray-500 mb-1">{store.category}</p>
            <div className="flex items-center space-x-3 text-xs font-semibold text-gray-700">
              <span className="flex items-center text-amber-500">
                <Star className="w-3.5 h-3.5 fill-current mr-1" />
                {store.rating} <span className="text-gray-400 font-normal ml-0.5">({store.ratingCount})</span>
              </span>
              <span className="flex items-center text-gray-500">
                <Clock className="w-3.5 h-3.5 mr-1 text-gray-400" />
                {store.deliveryTime}
              </span>
              <span className="flex items-center text-gray-500">
                <DollarSign className="w-3.5 h-3.5 mr-0.5 text-gray-400" />
                {store.deliveryFee === 0 ? 'Grátis' : `R$ ${store.deliveryFee.toFixed(2).replace('.', ',')}`}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Spacing for floating card */}
      <div className="h-12" />

      {/* Search within store */}
      <div className="px-4 mt-2">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Buscar em ${store.name}...`}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-amber-400 text-gray-900 placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-4 px-4 overflow-x-auto no-scrollbar flex space-x-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 transition-all ${
              activeCategory === cat
                ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Menu Products List */}
      <div className="mt-4 px-4 space-y-4">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm">
            Nenhum produto encontrado nesta categoria.
          </div>
        ) : (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="bg-white rounded-2xl p-3.5 shadow-xs border border-gray-100 flex items-center space-x-3.5 hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex-1 overflow-hidden">
                {product.popular && (
                  <span className="inline-block bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-md mb-1">
                    Mais pedido 🔥
                  </span>
                )}
                <h3 className="text-sm font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2 mt-1 mb-2">
                  {product.description}
                </p>
                <p className="text-sm font-extrabold text-gray-900">
                  R$ {product.price.toFixed(2).replace('.', ',')}
                </p>
              </div>

              <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProduct(product);
                  }}
                  className="absolute bottom-2 right-2 bg-white/90 hover:bg-amber-400 text-slate-900 w-7 h-7 rounded-full flex items-center justify-center shadow-md transition-colors"
                >
                  <Plus className="w-4 h-4 font-bold" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating View Cart bar for this store */}
      {totalItemsCount > 0 && (
        <div className="fixed bottom-16 left-0 right-0 z-30 px-4 max-w-md mx-auto">
          <button
            onClick={onOpenCart}
            className="w-full bg-slate-900 text-white rounded-2xl p-4 shadow-xl flex items-center justify-between hover:bg-slate-800 transition-colors animate-bounce"
          >
            <div className="flex items-center space-x-3">
              <span className="bg-amber-400 text-slate-900 text-xs font-black w-6 h-6 rounded-full flex items-center justify-center">
                {totalItemsCount}
              </span>
              <div className="text-left">
                <p className="text-xs font-semibold text-gray-300">Ver sacola</p>
                <p className="text-sm font-bold">{store.name}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-sm font-black text-amber-400">
                R$ {totalCartValue.toFixed(2).replace('.', ',')}
              </span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
