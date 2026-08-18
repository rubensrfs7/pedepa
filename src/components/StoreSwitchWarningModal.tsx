import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface StoreSwitchWarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  currentStoreName: string;
  newStoreName: string;
}

export const StoreSwitchWarningModal: React.FC<StoreSwitchWarningModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  currentStoreName,
  newStoreName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-gray-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4 text-amber-600">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Trocar de loja?
        </h3>

        <p className="text-sm text-gray-600 mb-6">
          Seu carrinho já contém itens de <strong className="text-gray-900">{currentStoreName}</strong>. Deseja limpar o carrinho atual e adicionar itens de <strong className="text-gray-900">{newStoreName}</strong>?
        </p>

        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-xl border border-gray-300 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-bold text-sm shadow-md hover:from-amber-500 hover:to-yellow-600 transition-colors"
          >
            Sim, esvaziar e trocar
          </button>
        </div>
      </div>
    </div>
  );
};
