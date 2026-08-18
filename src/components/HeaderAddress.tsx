import React from 'react';
import { MapPin, ChevronDown, ShoppingBag } from 'lucide-react';
import { Address, CartItem } from '../types';

interface HeaderAddressProps {
  currentAddress: Address;
  onOpenAddressModal: () => void;
  cartItems: CartItem[];
  onOpenCart: () => void;
}

export const HeaderAddress: React.FC<HeaderAddressProps> = ({
  currentAddress,
  onOpenAddressModal,
  cartItems,
  onOpenCart,
}) => {
  const totalCartItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-b from-amber-500 to-amber-400 text-slate-900 pt-3 pb-8 px-4 relative overflow-hidden">
      <div className="flex items-center justify-between relative z-10">
        <button
          onClick={onOpenAddressModal}
          className="flex items-center space-x-1.5 text-left group max-w-[75%]"
        >
          <div className="bg-white/20 p-1.5 rounded-full text-slate-900 shrink-0">
            <MapPin className="w-4 h-4 fill-slate-900 text-amber-400" />
          </div>
          <div className="overflow-hidden">
            <div className="flex items-center space-x-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-800 opacity-90">Entrega</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-800 group-hover:translate-y-0.5 transition-transform" />
            </div>
            <p className="text-xs font-semibold truncate text-slate-900">
              {currentAddress.street}, {currentAddress.number} - {currentAddress.neighborhood}
            </p>
          </div>
        </button>

        {/* Floating Mini Cart Button if items exist */}
        {cartItems.length > 0 && (
          <button
            onClick={onOpenCart}
            className="flex items-center space-x-2 bg-slate-900 text-white px-3 py-1.5 rounded-full shadow-lg hover:bg-slate-800 transition-colors animate-bounce"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <span className="absolute -top-2 -right-2 bg-amber-500 text-slate-900 text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                {totalCartItems}
              </span>
            </div>
            <span className="text-xs font-bold">
              R$ {cartSubtotal.toFixed(2).replace('.', ',')}
            </span>
          </button>
        )}
      </div>

      {/* Wavy bottom border */}
      <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg
          className="relative block w-full h-8 text-white"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C150,140 300,-20 500,80 C700,160 950,10 1200,40 L1200,120 L0,120 Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>
    </header>
  );
};
