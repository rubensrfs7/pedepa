import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Sparkles, ChevronRight } from 'lucide-react';
import { Product, Store } from '../types';
import { MOCK_PRODUCTS } from '../data/mockData';

interface ProductModalProps {
  product: Product | null;
  store: Store | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, observation: string) => void;
  onSelectProduct?: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  store,
  isOpen,
  onClose,
  onAddToCart,
  onSelectProduct,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [observation, setObservation] = useState('');

  if (!isOpen || !product || !store) return null;

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const totalPrice = product.price * quantity;

  const handleAdd = () => {
    onAddToCart(product, quantity, observation);
    setQuantity(1);
    setObservation('');
    onClose();
  };

  // Get related products from the same store (excluding the currently opened product)
  const storeProducts = MOCK_PRODUCTS[store.id] || [];
  const relatedProducts = storeProducts.filter((p) => p.id !== product.id);

  const handleSwitchProduct = (newProd: Product) => {
    setQuantity(1);
    setObservation('');
    if (onSelectProduct) {
      onSelectProduct(newProd);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4 animate-fade-in">
      <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Header Image */}
        <div className="relative h-56 sm:h-64 w-full bg-gray-100 shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 text-gray-700 hover:text-gray-900 p-2 rounded-full shadow-md backdrop-blur-sm transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full font-medium">
            {store.name}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1 no-scrollbar">
          {/* Main Product Info */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h2>
            <p className="text-lg font-extrabold text-amber-600 mb-2">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {/* Observations */}
          <div className="border-t border-gray-100 pt-4">
            <label className="block text-sm font-bold text-gray-900 mb-1.5">
              Observações para o estabelecimento
            </label>
            <p className="text-xs text-gray-500 mb-2">Ex.: sem cebola, ponto da carne mal passado, molho à parte...</p>
            <textarea
              value={observation}
              onChange={(e) => setObservation(e.target.value)}
              placeholder="Adicione observações ao produto..."
              rows={2}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 text-gray-900 placeholder:text-gray-400"
            />
          </div>

          {/* Related Products from the Same Store */}
          {relatedProducts.length > 0 && (
            <div className="border-t border-gray-100 pt-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <h3 className="text-sm font-extrabold text-gray-900">
                    Peça também desta loja
                  </h3>
                </div>
                <span className="text-[11px] font-bold text-amber-600">
                  {relatedProducts.length} opções
                </span>
              </div>

              <div className="space-y-2.5">
                {relatedProducts.map((relProduct) => (
                  <div
                    key={relProduct.id}
                    onClick={() => handleSwitchProduct(relProduct)}
                    className="p-2.5 rounded-2xl border border-gray-100 hover:border-amber-300 hover:bg-amber-50/20 bg-gray-50/50 transition-all flex items-center justify-between cursor-pointer group shadow-2xs"
                  >
                    <div className="flex items-center space-x-3 overflow-hidden">
                      <img
                        src={relProduct.image}
                        alt={relProduct.name}
                        className="w-13 h-13 rounded-xl object-cover shrink-0 border border-gray-100 group-hover:scale-105 transition-transform"
                      />
                      <div className="overflow-hidden pr-2">
                        <h4 className="text-xs font-bold text-gray-900 truncate group-hover:text-amber-600 transition-colors">
                          {relProduct.name}
                        </h4>
                        <p className="text-[11px] text-gray-500 line-clamp-1">
                          {relProduct.description}
                        </p>
                        <p className="text-xs font-black text-amber-600 mt-0.5">
                          R$ {relProduct.price.toFixed(2).replace('.', ',')}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(relProduct, 1, '');
                      }}
                      className="shrink-0 py-1.5 px-3 bg-white hover:bg-amber-500 hover:text-slate-900 text-amber-700 font-extrabold text-[11px] rounded-xl border border-amber-200 shadow-2xs transition-all flex items-center space-x-1 cursor-pointer"
                      title="Adicionar direto ao carrinho"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      <span>Adicionar</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Quantity & Add */}
        <div className="p-4 border-t border-gray-100 bg-white flex items-center space-x-4 shrink-0 shadow-lg">
          <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden shrink-0">
            <button
              onClick={handleDecrement}
              disabled={quantity <= 1}
              className="p-3 text-gray-600 hover:bg-gray-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-bold text-gray-900 text-sm">{quantity}</span>
            <button
              onClick={handleIncrement}
              className="p-3 text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleAdd}
            className="flex-1 py-3.5 px-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-bold rounded-xl shadow-md hover:from-amber-500 hover:to-yellow-600 flex items-center justify-center space-x-2 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>+ R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
