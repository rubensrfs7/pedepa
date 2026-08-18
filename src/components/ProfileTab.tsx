import React, { useState, useEffect } from 'react';
import {
  User,
  MapPin,
  CreditCard,
  LogOut,
  ChevronRight,
  Sparkles,
  Phone,
  Mail,
  Smartphone,
  Download,
  Share2,
  PlusSquare,
  CheckCircle2,
  X
} from 'lucide-react';
import { UserProfile, Address } from '../types';

interface ProfileTabProps {
  user: UserProfile;
  addresses: Address[];
  onResetDemoData: () => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({ user, addresses, onResetDemoData }) => {
  const [showPwaModal, setShowPwaModal] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if running as standalone PWA
    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone) {
      setIsInstalled(true);
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowPwaModal(true);
    }
  };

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

      {/* PWA Install Card for Android & iPhone */}
      <div className="bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-900 rounded-2xl p-4 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Smartphone className="w-5 h-5 text-slate-900" />
            <h4 className="text-xs font-black uppercase tracking-wider">
              App PWA PedePá no Celular
            </h4>
          </div>
          <span className="bg-slate-900 text-amber-400 text-[10px] font-black px-2 py-0.5 rounded-full">
            {isInstalled ? 'Instalado' : 'Disponível'}
          </span>
        </div>
        <p className="text-xs text-slate-900 font-medium leading-relaxed">
          Instale o app direto no seu Android ou iPhone sem precisar da App Store ou Google Play.
        </p>
        <button
          onClick={handleInstallClick}
          className="w-full py-2.5 bg-slate-900 hover:bg-black text-amber-400 text-xs font-extrabold rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-xs cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>{isInstalled ? 'Ver Como Usar PWA' : 'Instalar no Android ou iPhone'}</span>
        </button>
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
          className="w-full py-3 px-4 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 font-semibold text-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Reiniciar Dados de Demonstração</span>
        </button>
      </div>

      {/* PWA INSTALL INSTRUCTIONS MODAL */}
      {showPwaModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl space-y-4 animate-scale-up">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                  📱
                </div>
                <h3 className="text-sm font-extrabold text-gray-900">Instalar PedePá PWA</h3>
              </div>
              <button
                onClick={() => setShowPwaModal(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* iOS Steps */}
            <div className="bg-gray-50 rounded-2xl p-3.5 border border-gray-100 space-y-2">
              <h4 className="text-xs font-black text-gray-900 flex items-center space-x-1.5">
                <span>🍎</span>
                <span>No iPhone (Safari):</span>
              </h4>
              <ol className="text-[11px] text-gray-600 space-y-1.5 list-decimal list-inside pl-1">
                <li>Abra o app no navegador Safari.</li>
                <li>Toque no botão de <strong>Compartilhar <Share2 className="w-3 h-3 inline text-blue-500" /></strong> na barra inferior.</li>
                <li>Role e selecione <strong>"Adicionar à Tela de Início" <PlusSquare className="w-3 h-3 inline text-gray-700" /></strong>.</li>
                <li>Toque em <strong>Adicionar</strong> no topo direito.</li>
              </ol>
            </div>

            {/* Android Steps */}
            <div className="bg-amber-50/60 rounded-2xl p-3.5 border border-amber-200/60 space-y-2">
              <h4 className="text-xs font-black text-amber-900 flex items-center space-x-1.5">
                <span>🤖</span>
                <span>No Android (Chrome):</span>
              </h4>
              <ol className="text-[11px] text-amber-900 space-y-1.5 list-decimal list-inside pl-1">
                <li>Toque nos <strong>3 pontinhos (⋮)</strong> no topo do Chrome.</li>
                <li>Selecione <strong>"Instalar aplicativo"</strong> ou <strong>"Adicionar à tela inicial"</strong>.</li>
                <li>Confirme a instalação para ter o app com ícone e tela cheia.</li>
              </ol>
            </div>

            <button
              onClick={() => setShowPwaModal(false)}
              className="w-full py-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-extrabold rounded-xl text-xs cursor-pointer shadow-sm"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
