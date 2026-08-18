import React from 'react';
import { User, MapPin, CreditCard, LogOut, ChevronRight, Sparkles, Phone, Mail } from 'lucide-react';
import { UserProfile, Address } from '../types';

interface ProfileTabProps {
  user: UserProfile;
  addresses: Address[];
  onResetDemoData: () => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({ user, addresses, onResetDemoData }) => {
  return (
    <div className="pb-24 pt-3 max-w-md mx-auto space-y-4 animate-fade-in px-4">
      <h2 className="text-base font-extrabold text-gray-900 mb-2">Meu Perfil</h2>

      {/* User Info Card */}
      <div className="bg-white rounded-2xl p-4 shadow-xs border border-gray-100 flex items-center space-x-4">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-16 h-16 rounded-full object-cover border-2 border-amber-400 shadow-sm"
        />
        <div className="overflow-hidden flex-1">
          <h3 className="text-base font-bold text-gray-900 truncate">{user.name}</h3>
          <p className="text-xs text-gray-500 flex items-center mt-0.5">
            <Mail className="w-3.5 h-3.5 mr-1 text-gray-400" /> {user.email}
          </p>
          <p className="text-xs text-gray-500 flex items-center mt-0.5">
            <Phone className="w-3.5 h-3.5 mr-1 text-gray-400" /> {user.phone}
          </p>
        </div>
      </div>

      {/* Saved Addresses Section */}
      <div className="bg-white rounded-2xl p-4 shadow-xs border border-gray-100 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-gray-900">Endereços Salvos</h4>
          </div>
          <span className="text-xs font-semibold text-gray-400">{addresses.length} cadastrados</span>
        </div>

        <div className="space-y-2 pt-1">
          {addresses.map((addr) => (
            <div key={addr.id} className="p-3 rounded-xl bg-gray-50 border border-gray-200/60 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-900">{addr.title}</p>
                <p className="text-[11px] text-gray-600 truncate">
                  {addr.street}, {addr.number} - {addr.neighborhood}
                </p>
              </div>
              {addr.isDefault && (
                <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold">
                  Principal
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods Section */}
      <div className="bg-white rounded-2xl p-4 shadow-xs border border-gray-100 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-gray-900">Formas de Pagamento</h4>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          {user.paymentMethods.map((pm) => (
            <div key={pm.id} className="p-3 rounded-xl bg-gray-50 border border-gray-200/60 flex items-center justify-between text-xs">
              <span className="font-semibold text-gray-900">{pm.name}</span>
              {pm.isDefault && (
                <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-bold">
                  Padrão
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Logout / Reset Demo */}
      <div className="pt-2">
        <button
          onClick={onResetDemoData}
          className="w-full py-3 px-4 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 font-semibold text-xs flex items-center justify-center space-x-2 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Reiniciar Dados de Demonstração</span>
        </button>
      </div>
    </div>
  );
};
