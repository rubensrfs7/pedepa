import React from 'react';
import { Store } from '../types';
import { MOCK_STORES } from '../data/mockData';
import { Star, Clock, MapPin, ChevronRight } from 'lucide-react';

interface FavoritesTabProps {
  favoriteStoreIds: string[];
  onSelectStore: (store: Store) => void;
  onToggleFavorite: (storeId: string) => void;
  onGoHome: () => void;
}

export const FavoritesTab: React.FC<FavoritesTabProps> = ({
  favoriteStoreIds,
  onSelectStore,
  onToggleFavorite,
  onGoHome,
}) => {
  const favoriteStores = MOCK_STORES.filter((store) => favoriteStoreIds.includes(store.id));

  return (
    <div className="p-4 pb-24">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">Meus Favoritos</h1>
          <p className="text-xs text-gray-500">Restaurantes salvos para pedir mais rápido</p>
        </div>
        <div className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full flex items-center space-x-1">
          <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
          <span>{favoriteStores.length} favoritos</span>
        </div>
      </div>

      {favoriteStores.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8 shadow-xs mt-6">
          <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="w-8 h-8 text-amber-400 fill-current" />
          </div>
          <h2 className="text-base font-bold text-gray-900 mb-1">Nenhum restaurante favorito ainda</h2>
          <p className="text-xs text-gray-500 mb-6 max-w-xs mx-auto">
            Explore os restaurantes disponíveis e toque no ícone de estrela na página do estabelecimento para salvá-los aqui.
          </p>
          <button
            onClick={onGoHome}
            className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-xs px-6 py-3 rounded-2xl shadow-md transition-all"
          >
            Explorar Restaurantes
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {favoriteStores.map((store) => (
            <div
              key={store.id}
              onClick={() => onSelectStore(store)}
              className="bg-white rounded-2xl p-3.5 shadow-xs border border-gray-100 flex items-center space-x-3.5 hover:shadow-md transition-all cursor-pointer relative group"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(store.id);
                }}
                className="absolute top-3 right-3 p-2 bg-amber-50 hover:bg-amber-100 text-amber-500 rounded-full transition-colors z-10 shadow-xs"
                title="Remover dos favoritos"
              >
                <Star className="w-4 h-4 fill-current" />
              </button>

              <div className="relative shrink-0">
                <img
                  src={store.logo}
                  alt={store.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-gray-100"
                />
                {!store.isOpen && (
                  <div className="absolute inset-0 bg-black/60 rounded-2xl flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">Fechado</span>
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0 pr-6">
                <h3 className="text-sm font-bold text-gray-900 truncate group-hover:text-amber-600 transition-colors">
                  {store.name}
                </h3>
                <p className="text-xs text-gray-500 truncate mb-1.5">
                  {store.category} • {store.distance}
                </p>

                <div className="flex items-center space-x-3 text-xs text-gray-600">
                  <div className="flex items-center space-x-1 font-semibold text-amber-600">
                    <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                    <span>{store.rating}</span>
                    <span className="text-gray-400 font-normal">({store.ratingCount})</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{store.deliveryTime}</span>
                  </div>
                  <span>•</span>
                  <span className={store.deliveryFee === 0 ? 'text-emerald-600 font-bold' : 'text-gray-500'}>
                    {store.deliveryFee === 0 ? 'Grátis' : `R$ ${store.deliveryFee.toFixed(2).replace('.', ',')}`}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
