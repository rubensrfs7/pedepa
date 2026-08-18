import React from 'react';
import { Home, Search, Star, ReceiptText, User } from 'lucide-react';

interface BottomNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  cartCount: number;
  activeOrdersCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentTab,
  onTabChange,
  cartCount,
  activeOrdersCount,
}) => {
  const tabs = [
    { id: 'home', label: 'Início', icon: Home },
    { id: 'search', label: 'Buscar', icon: Search },
    { id: 'favorites', label: 'Favoritos', icon: Star },
    { id: 'orders', label: 'Pedidos', icon: ReceiptText, badge: activeOrdersCount },
    { id: 'profile', label: 'Perfil', icon: User },
  ];

  return (
    <nav aria-label="Navegação principal" className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] max-w-md mx-auto">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          const isFavorites = tab.id === 'favorites';

          if (isFavorites) {
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`relative flex flex-col items-center justify-center w-16 h-full transition-all duration-200 ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 rounded-t-2xl shadow-sm'
                    : 'bg-amber-100/70 text-amber-950 hover:bg-amber-200/70 rounded-t-2xl'
                }`}
              >
                <div className="relative">
                  <Icon className={`w-6 h-6 transition-transform ${isActive || true ? 'fill-current text-amber-700' : ''} ${isActive ? 'scale-110' : ''}`} />
                  {tab.badge && tab.badge > 0 ? (
                    <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                      {tab.badge}
                    </span>
                  ) : null}
                </div>
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex flex-col items-center justify-center w-16 h-full transition-all duration-200 ${
                isActive
                  ? 'text-amber-500 font-semibold'
                  : 'text-gray-400 hover:text-gray-600 font-normal'
              }`}
            >
              <div className="relative">
                <Icon className={`w-6 h-6 transition-transform ${isActive ? 'scale-110' : ''}`} />
                {tab.badge && tab.badge > 0 ? (
                  <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                    {tab.badge}
                  </span>
                ) : null}
              </div>
              {isActive && (
                <span className="absolute bottom-1 w-6 h-1 bg-amber-400 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
