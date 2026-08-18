import React, { useState } from 'react';
import { Search, Star, Clock, Flame, Utensils, Sandwich, Pizza, Fish, CupSoda, Wine, Croissant, Cake, Sparkles } from 'lucide-react';
import { Store } from '../types';
import { CATEGORIES, MOCK_STORES } from '../data/mockData';

interface HomeTabProps {
  onSelectStore: (store: Store) => void;
  onGoToSearch: (categorySlug?: string) => void;
  favoriteStoreIds: string[];
  onToggleFavorite: (storeId: string) => void;
}

const iconMap: Record<string, React.ElementType> = {
  Utensils,
  Sandwich,
  Pizza,
  Fish,
  CupSoda,
  Wine,
  Croissant,
  Flame,
  Cake,
};

export const HomeTab: React.FC<HomeTabProps> = ({ onSelectStore, onGoToSearch, favoriteStoreIds, onToggleFavorite }) => {
  const [activeFilter, setActiveFilter] = useState<'todos' | 'abertos' | 'mais_votados' | 'favoritos'>('todos');
  const [currentBanner, setCurrentBanner] = useState(0);

  const banners = [
    {
      tag: 'SUPER DESCONTO',
      title: 'Entrega Grátis nos Melhores Lanches',
      subtitle: 'Peça agora no Burger do Pá e ganhe taxa zero.',
      buttonText: 'Pedir Agora',
      storeIndex: 0,
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80',
    },
    {
      tag: 'PIZZA EM DOBRO',
      title: 'Terça da Pizza na Bella Napoli',
      subtitle: 'Peça uma pizza grande e ganhe brinde especial.',
      buttonText: 'Aproveitar',
      storeIndex: 1,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80',
    },
    {
      tag: 'FDS JAPONÊS',
      title: 'Sushi House Master com 20% OFF',
      subtitle: 'Combinados especiais para o seu fim de semana.',
      buttonText: 'Ver Loja',
      storeIndex: 2,
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop&q=80',
    },
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [banners.length]);

  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollContainerRef.current?.offsetLeft || 0));
    setScrollLeftState(scrollContainerRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (scrollContainerRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 1.5;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollLeftState - walk;
    }
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  const filteredStores = MOCK_STORES.filter((store) => {
    if (activeFilter === 'abertos') return store.isOpen;
    if (activeFilter === 'mais_votados') return store.rating >= 4.8;
    if (activeFilter === 'favoritos') return favoriteStoreIds.includes(store.id);
    return true;
  });

  return (
    <div className="pb-24 pt-2 max-w-md mx-auto space-y-6 animate-fade-in">
      {/* App Logo & Header */}
      <div className="px-4 flex items-center justify-center pt-1 pb-1">
        <img
          src="https://v4d.mz-css.net/d4b0d116488644965266fa221f0c0404/e6e493ba173d7653103ed03998807975/logo-05-pedepa.png"
          alt="Pé de Pă Logo"
          className="h-10 object-contain drop-shadow-xs"
        />
      </div>

      {/* Search Bar Shortcut */}
      <div className="px-4">
        <button
          onClick={() => onGoToSearch()}
          className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-xs flex items-center space-x-3 text-gray-400 hover:border-amber-400 transition-colors"
        >
          <Search className="w-5 h-5 text-amber-500" />
          <span className="text-sm font-medium text-gray-700">Buscar item ou loja...</span>
        </button>
      </div>

      {/* Categories Horizontal Scroll */}
      <div className="w-full">
        <div className="flex items-center justify-between px-4 mb-3">
          <h2 className="text-sm font-extrabold text-gray-900 tracking-tight">Categorias</h2>
        </div>
        <div
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className="overflow-x-auto no-scrollbar flex space-x-4 px-4 pb-2 scroll-smooth cursor-grab active:cursor-grabbing select-none"
        >
          <div className="flex space-x-4 pr-4 min-w-full">
            {CATEGORIES.map((cat) => {
              const IconComponent = iconMap[cat.icon] || Utensils;
              return (
                <button
                  key={cat.id}
                  onClick={() => onGoToSearch(cat.id === 'todos' ? undefined : cat.id)}
                  className="flex flex-col items-center shrink-0 group focus:outline-none cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-2xl bg-amber-50 group-hover:bg-amber-100 flex items-center justify-center text-amber-600 shadow-xs border border-amber-100/60 transition-all group-hover:scale-105 active:scale-95">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-semibold text-gray-700 mt-2 group-hover:text-amber-600 transition-colors">
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Promotional Banner Carousel */}
      <div className="px-4">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-slate-900 to-slate-800 p-5 text-white shadow-lg min-h-[160px] flex flex-col justify-between transition-all duration-500">
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-30 mix-blend-overlay">
            <img
              key={currentBanner}
              src={banners[currentBanner].image}
              alt="Banner"
              className="w-full h-full object-cover transition-opacity duration-700 animate-fade-in"
            />
          </div>
          <div className="relative z-10 max-w-[70%]">
            <div className="inline-flex items-center space-x-1 bg-amber-400 text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full mb-2">
              <Sparkles className="w-3 h-3" />
              <span>{banners[currentBanner].tag}</span>
            </div>
            <h3 className="text-base font-extrabold mb-1">{banners[currentBanner].title}</h3>
            <p className="text-xs text-gray-300 mb-3">{banners[currentBanner].subtitle}</p>
            <button
              onClick={() => onSelectStore(MOCK_STORES[banners[currentBanner].storeIndex] || MOCK_STORES[0])}
              className="bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 text-xs font-bold px-4 py-2 rounded-xl shadow-md hover:from-amber-500 hover:to-yellow-600 transition-colors cursor-pointer"
            >
              {banners[currentBanner].buttonText}
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="relative z-10 flex items-center justify-center space-x-1.5 mt-3">
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentBanner(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  currentBanner === idx ? 'w-6 bg-amber-400' : 'w-1.5 bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`Ir para banner ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stores Section Header & Filters */}
      <div className="px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
          <h2 className="text-base font-extrabold text-gray-900">Lojas e Restaurantes</h2>
          <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar py-0.5">
            <button
              onClick={() => setActiveFilter('todos')}
              className={`text-xs px-3 py-1 rounded-full font-bold transition-all shrink-0 ${
                activeFilter === 'todos'
                  ? 'bg-slate-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setActiveFilter('favoritos')}
              className={`text-xs px-3 py-1 rounded-full font-extrabold transition-all flex items-center space-x-1 shrink-0 shadow-xs ${
                activeFilter === 'favoritos'
                  ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-400 ring-offset-1'
                  : 'bg-amber-300 text-amber-950 hover:bg-amber-400'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-current text-amber-900" />
              <span>Favoritos</span>
            </button>
            <button
              onClick={() => setActiveFilter('abertos')}
              className={`text-xs px-3 py-1 rounded-full font-bold transition-all shrink-0 ${
                activeFilter === 'abertos'
                  ? 'bg-slate-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Abertas
            </button>
            <button
              onClick={() => setActiveFilter('mais_votados')}
              className={`text-xs px-3 py-1 rounded-full font-bold transition-all shrink-0 ${
                activeFilter === 'mais_votados'
                  ? 'bg-slate-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Top 4.8+
            </button>
          </div>
        </div>

        {/* Stores List */}
        <div className="space-y-3.5">
          {filteredStores.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-2xl border border-gray-100 p-6">
              <Star className="w-10 h-10 text-amber-400 mx-auto mb-2 fill-current opacity-60" />
              <h3 className="text-sm font-bold text-gray-900 mb-1">Nenhum restaurante favorito</h3>
              <p className="text-xs text-gray-500">Toque no ícone de estrela nos restaurantes para adicioná-los aos seus favoritos.</p>
            </div>
          ) : (
            filteredStores.map((store) => {
              return (
                <div
                  key={store.id}
                  onClick={() => onSelectStore(store)}
                  className="bg-white rounded-2xl p-3.5 shadow-xs border border-gray-100 flex items-center space-x-3.5 hover:shadow-md transition-all cursor-pointer relative group"
                >
                  <div className="relative">
                <img
                  src={store.logo}
                  alt={store.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-gray-100 shadow-xs group-hover:scale-105 transition-transform"
                />
                {!store.isOpen && (
                  <div className="absolute inset-0 bg-black/60 rounded-2xl flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">Fechado</span>
                  </div>
                )}
              </div>

              <div className="flex-1 overflow-hidden">
                <div className="flex items-center justify-between mb-0.5">
                  <h3 className="text-sm font-bold text-gray-900 truncate group-hover:text-amber-600 transition-colors">
                    {store.name}
                  </h3>
                  {store.isOpen ? (
                    <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      Aberto
                    </span>
                  ) : (
                    <span className="text-[10px] font-extrabold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                      Fechado
                    </span>
                  )}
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
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-500">
                    {store.deliveryFee === 0 ? 'Entrega Grátis' : `R$ ${store.deliveryFee.toFixed(2).replace('.', ',')}`}
                  </span>
                </div>
              </div>
            </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
