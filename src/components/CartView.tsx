import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Store as StoreIcon } from 'lucide-react';
import { CartItem, Store } from '../types';

interface CartViewProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  stores: Store[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
}

export const CartView: React.FC<CartViewProps> = ({
  isOpen,
  onClose,
  cartItems,
  stores,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const storeId = cartItems.length > 0 ? cartItems[0].storeId : null;
  const store = stores.find((s) => s.id === storeId);
  const storeName = store ? store.name : (cartItems[0]?.storeName || 'Loja');

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = store ? store.deliveryFee : 5.99;
  const total = subtotal + (cartItems.length > 0 ? deliveryFee : 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4 animate-fade-in">
      <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-bold text-gray-900">Sua Sacola</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-500">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Sua sacola está vazia</h3>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">
                Explore as lojas disponíveis e adicione pratos deliciosos para começar seu pedido.
              </p>
            </div>
          ) : (
            <>
              {/* Store origin header */}
              <div className="bg-amber-50/70 border border-amber-100 rounded-2xl p-3 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center shrink-0">
                    <StoreIcon className="w-4 h-4 font-bold" />
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-500 font-semibold uppercase tracking-wider">Pedido em</p>
                    <p className="text-sm font-extrabold text-gray-900">{storeName}</p>
                  </div>
                </div>
                <button
                  onClick={onClearCart}
                  className="text-xs text-red-500 hover:text-red-700 font-semibold flex items-center space-x-1 p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Esvaziar</span>
                </button>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="bg-white border border-gray-100 rounded-2xl p-3 shadow-xs flex items-center justify-between space-x-3"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 border border-gray-100"
                    />
                    <div className="flex-1 overflow-hidden">
                      <h4 className="text-xs font-bold text-gray-900 truncate">{item.product.name}</h4>
                      {item.observation && (
                        <p className="text-[10px] text-gray-500 italic truncate mt-0.5">
                          Obs: {item.observation}
                        </p>
                      )}
                      <p className="text-xs font-extrabold text-amber-600 mt-1">
                        R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="p-1.5 text-gray-600 hover:bg-gray-200 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-gray-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="p-1.5 text-gray-600 hover:bg-gray-200 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary Bill */}
              <div className="bg-gray-50 rounded-2xl p-4 space-y-2 text-xs border border-gray-100">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal dos itens</span>
                  <span className="font-semibold text-gray-900">
                    R$ {subtotal.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Taxa de entrega</span>
                  <span className="font-semibold text-gray-900">
                    {deliveryFee === 0 ? 'Grátis' : `R$ ${deliveryFee.toFixed(2).replace('.', ',')}`}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-2 flex justify-between text-sm font-black text-gray-900">
                  <span>Total</span>
                  <span className="text-amber-600">
                    R$ {total.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Checkout button */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-white shrink-0 shadow-lg">
            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-bold rounded-xl shadow-md hover:from-amber-500 hover:to-yellow-600 flex items-center justify-center space-x-2 transition-all"
            >
              <span>Finalizar Pedido</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
