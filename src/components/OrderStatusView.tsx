import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowLeft,
  MessageSquare,
  Phone,
  Clock,
  Bike,
  CheckCircle2,
  ChefHat,
  ChevronRight,
  FileText,
  MapPin,
  ArrowLeftRight,
  Ban,
  Pencil,
  Send,
  Check,
  Sparkles,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderStatusViewProps {
  order: Order;
  isOpen: boolean;
  onClose: () => void;
  onUpdateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
}

type ContactTopic =
  | 'observation'
  | 'address'
  | 'exchange_item'
  | 'cancel'
  | 'other'
  | null;

export const OrderStatusView: React.FC<OrderStatusViewProps> = ({
  order,
  isOpen,
  onClose,
  onUpdateOrderStatus,
}) => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<ContactTopic>(null);
  const [customMessage, setCustomMessage] = useState('');
  const [messageSentFeedback, setMessageSentFeedback] = useState<string | null>(null);
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [minutesElapsed, setMinutesElapsed] = useState(1);

  // Dynamic timer to simulate realistic time elapsed
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setMinutesElapsed((prev) => prev + 1);
    }, 60000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  // Segmented progress helper (4 steps: 1 = Recebido/Esperando, 2 = Em preparo, 3 = Saiu p/ entrega, 4 = Entregue)
  const getStepProgress = (status: OrderStatus): number => {
    switch (status) {
      case 'recebido':
        return 1;
      case 'preparacao':
        return 2;
      case 'caminho':
        return 3;
      case 'entregue':
        return 4;
      default:
        return 1;
    }
  };

  const currentStepNumber = getStepProgress(order.status);

  // Status Titles & Subtitles matching Pedepá style
  const getStatusInfo = () => {
    switch (order.status) {
      case 'recebido':
        return {
          title: 'Esperando a loja confirmar',
          subtitle: `Enviado há ${minutesElapsed} minuto${minutesElapsed > 1 ? 's' : ''}`,
          badgeIcon: Clock,
          badgeText: 'Pendente',
          badgeColor: 'bg-amber-100 text-amber-800',
        };
      case 'preparacao':
        return {
          title: 'Seu pedido está em preparo',
          subtitle: `Pedido feito há ${minutesElapsed + 4} minutos`,
          badgeIcon: ChefHat,
          badgeText: 'Em Preparo',
          badgeColor: 'bg-orange-100 text-orange-800',
        };
      case 'caminho':
        return {
          title: 'Saiu para entrega',
          subtitle: `Pedido feito há ${minutesElapsed + 25} minutos • A caminho`,
          badgeIcon: Bike,
          badgeText: 'Em Rota',
          badgeColor: 'bg-blue-100 text-blue-800',
        };
      case 'entregue':
        return {
          title: 'Pedido Entregue',
          subtitle: 'Pedido finalizado com sucesso • Bom apetite!',
          badgeIcon: CheckCircle2,
          badgeText: 'Entregue',
          badgeColor: 'bg-emerald-100 text-emerald-800',
        };
    }
  };

  const statusInfo = getStatusInfo();
  const BadgeIcon = statusInfo.badgeIcon;

  // Cashback or discount calculation for visual richness
  const discountAmount = order.total > 50 ? 5.0 : 0;
  const finalSubtotal = order.subtotal;
  const finalDelivery = order.deliveryFee;
  const finalTotal = Math.max(0, finalSubtotal + finalDelivery - discountAmount);

  const handleSendMessage = () => {
    if (!customMessage.trim() && !selectedTopic) return;
    setMessageSentFeedback('Sua mensagem foi enviada para o restaurante! Eles responderão em instantes.');
    setTimeout(() => {
      setMessageSentFeedback(null);
      setSelectedTopic(null);
      setCustomMessage('');
      setIsContactModalOpen(false);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4 animate-fade-in">
      <div className="bg-slate-50 w-full sm:max-w-md h-[94vh] sm:h-[90vh] rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col relative">
        
        {/* TOP HEADER - PEDEPÁ THEME */}
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 text-slate-900 px-4 pt-4 pb-3 flex items-center justify-between shrink-0 shadow-sm">
          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-black/10 active:scale-95 transition-all cursor-pointer"
              title="Voltar"
            >
              <ArrowLeft className="w-5 h-5 text-slate-900" />
            </button>
            <div className="flex items-center space-x-2">
              <span className="text-base font-extrabold text-slate-900 tracking-tight">
                Pedido {order.protocol}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="w-9 h-9 rounded-full bg-white/30 hover:bg-white/50 flex items-center justify-center transition-all relative cursor-pointer active:scale-95"
              title="Falar com a loja"
            >
              <MessageSquare className="w-4 h-4 text-slate-900" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full ring-2 ring-amber-400 animate-pulse" />
            </button>

            <button
              onClick={() => setIsPhoneModalOpen(true)}
              className="w-9 h-9 rounded-full bg-white/30 hover:bg-white/50 flex items-center justify-center transition-all cursor-pointer active:scale-95"
              title="Ligar para a loja"
            >
              <Phone className="w-4 h-4 text-slate-900" />
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-black/10 flex items-center justify-center transition-all cursor-pointer"
              title="Fechar"
            >
              <X className="w-5 h-5 text-slate-900" />
            </button>
          </div>
        </div>

        {/* SCROLLABLE BODY */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4 no-scrollbar pb-24">
          
          {/* STORE DETAILS CARD */}
          <div className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-xs flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img
                  src={order.storeLogo}
                  alt={order.storeName}
                  className="w-12 h-12 rounded-xl object-cover border border-gray-100 shadow-xs"
                />
                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center border-2 border-white shadow-xs">
                  <BadgeIcon className="w-3 h-3" />
                </span>
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-gray-900">{order.storeName}</h3>
                <p className="text-[11px] text-gray-500 font-medium">
                  Pedido {order.protocol} • {order.createdAt}
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>

          {/* MAIN STATUS CARD */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-3.5">
            <div>
              <h2 className="text-lg font-black text-gray-900 tracking-tight">
                {statusInfo.title}
              </h2>
              <p className="text-xs font-semibold text-gray-500 mt-0.5">
                {statusInfo.subtitle}
              </p>
            </div>

            {/* 4-SEGMENT PROGRESS BAR */}
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {[1, 2, 3, 4].map((stepIdx) => {
                const isActive = stepIdx <= currentStepNumber;
                return (
                  <div
                    key={stepIdx}
                    className="h-2 rounded-full overflow-hidden bg-gray-200 relative transition-all"
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isActive
                          ? 'bg-gradient-to-r from-amber-500 to-yellow-400 w-full shadow-xs'
                          : 'w-0'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* STEP LABELS */}
            <div className="flex justify-between text-[10px] font-bold text-gray-400 pt-0.5">
              <span className={currentStepNumber >= 1 ? 'text-amber-600' : ''}>Confirmando</span>
              <span className={currentStepNumber >= 2 ? 'text-amber-600' : ''}>Preparo</span>
              <span className={currentStepNumber >= 3 ? 'text-amber-600' : ''}>A Caminho</span>
              <span className={currentStepNumber >= 4 ? 'text-emerald-600' : ''}>Entregue</span>
            </div>

            {/* CONTEXTUAL ACTIONS */}
            <div className="pt-2">
              {order.status === 'caminho' ? (
                <div className="space-y-2.5">
                  <button
                    onClick={() => onUpdateOrderStatus(order.id, 'entregue')}
                    className="w-full py-3.5 px-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-extrabold rounded-2xl shadow-md hover:from-amber-500 hover:to-yellow-600 active:scale-98 transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer"
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Já recebi meu pedido</span>
                  </button>

                  <button
                    onClick={() => setIsContactModalOpen(true)}
                    className="w-full py-3 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold rounded-2xl border border-gray-200 transition-all text-xs flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
                    <span>Falar com a loja</span>
                  </button>
                </div>
              ) : order.status === 'entregue' ? (
                <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-3.5 text-center space-y-1">
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 mb-0.5">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-extrabold text-emerald-900">Pedido Entregue e Concluído!</h4>
                  <p className="text-[11px] text-emerald-700">Obrigado por pedir com o PedePá.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setIsContactModalOpen(true)}
                    className="py-3 px-3 bg-white hover:bg-gray-50 text-gray-800 font-bold rounded-2xl border border-gray-200 transition-all text-xs flex items-center justify-center space-x-1.5 shadow-xs cursor-pointer active:scale-98"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
                    <span>Falar com a loja</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedTopic('cancel');
                      setIsContactModalOpen(true);
                    }}
                    className="py-3 px-3 bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-600 font-bold rounded-2xl border border-gray-200 hover:border-red-200 transition-all text-xs flex items-center justify-center space-x-1.5 cursor-pointer active:scale-98"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    <span>Pedir cancelamento</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* "SEU PEDIDO" SECTION WITH ACCENT BAR */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="w-1 h-4 bg-amber-500 rounded-full" />
              <h3 className="text-sm font-extrabold text-gray-900 tracking-tight">Seu pedido</h3>
            </div>

            {/* ORDER ITEMS LIST */}
            <div className="space-y-2.5">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-xs flex items-start justify-between space-x-3"
                >
                  <div className="flex items-start space-x-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 border border-gray-100 shadow-xs"
                    />
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-gray-900 leading-tight">
                        {item.product.name}
                      </h4>
                      {/* Product options or observation */}
                      <div className="space-y-0.5 text-[11px] text-gray-500">
                        {item.observation ? (
                          <p className="text-amber-700 font-medium bg-amber-50 px-2 py-0.5 rounded-md inline-block">
                            Obs: {item.observation}
                          </p>
                        ) : (
                          <>
                            <p className="text-gray-400">Padrão da loja</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end shrink-0 space-y-1">
                    <span className="bg-amber-100 text-amber-900 text-[11px] font-extrabold px-2 py-0.5 rounded-md">
                      x{item.quantity}
                    </span>
                    <span className="text-xs font-extrabold text-gray-900">
                      R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* FINANCIAL BREAKDOWN CARD */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-2 text-xs">
              <div className="flex justify-between text-gray-600">
                <span className="font-medium">SubTotal</span>
                <span className="font-bold text-gray-800">
                  R$ {finalSubtotal.toFixed(2).replace('.', ',')}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span className="font-medium">Entrega</span>
                <span className="font-bold text-gray-800">
                  R$ {finalDelivery.toFixed(2).replace('.', ',')}
                </span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Cashback / Cupom aplicado</span>
                  <span>-R$ {discountAmount.toFixed(2).replace('.', ',')}</span>
                </div>
              )}

              <div className="border-t border-gray-100 pt-2.5 flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-gray-900">Total pago</span>
                  <p className="text-[10px] text-gray-400">{order.paymentMethod.details}</p>
                </div>
                <span className="text-base font-black text-amber-600">
                  R$ {finalTotal.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>

            {/* ADDRESS SUMMARY */}
            <div className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-xs flex items-center space-x-3 text-xs">
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="font-bold text-gray-900 truncate">
                  {order.address.street}, {order.address.number}
                </p>
                <p className="text-[11px] text-gray-500 truncate">
                  {order.address.neighborhood} - {order.address.city}
                </p>
              </div>
            </div>
          </div>

          {/* SIMULATOR BAR (To easily preview all 3 screens) */}
          <div className="bg-amber-50/80 border border-amber-200/60 rounded-2xl p-3 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-extrabold text-amber-900">
              <span className="flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Alternar Telas / Status do Pedido</span>
              </span>
              <RotateCcw
                onClick={() => onUpdateOrderStatus(order.id, 'recebido')}
                className="w-3.5 h-3.5 cursor-pointer text-amber-700 hover:rotate-180 transition-transform"
                title="Reiniciar para tela 1"
              />
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => onUpdateOrderStatus(order.id, 'recebido')}
                className={`py-1.5 px-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                  order.status === 'recebido'
                    ? 'bg-amber-500 text-slate-900 shadow-xs'
                    : 'bg-white text-gray-600 hover:bg-amber-100'
                }`}
              >
                1. Esperando Loja
              </button>

              <button
                onClick={() => onUpdateOrderStatus(order.id, 'preparacao')}
                className={`py-1.5 px-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                  order.status === 'preparacao'
                    ? 'bg-amber-500 text-slate-900 shadow-xs'
                    : 'bg-white text-gray-600 hover:bg-amber-100'
                }`}
              >
                2. Em Preparo
              </button>

              <button
                onClick={() => onUpdateOrderStatus(order.id, 'caminho')}
                className={`py-1.5 px-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                  order.status === 'caminho'
                    ? 'bg-amber-500 text-slate-900 shadow-xs'
                    : 'bg-white text-gray-600 hover:bg-amber-100'
                }`}
              >
                3. Saiu p/ Entrega
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM SHEET MODAL: "FALAR COM A LOJA" (SCREEN 3) */}
        {isContactModalOpen && (
          <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-end justify-center animate-fade-in">
            <div className="bg-white w-full sm:max-w-md rounded-t-3xl p-5 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto animate-slide-up relative">
              
              {/* Drag Handle & Close Button */}
              <div className="flex items-center justify-between pb-1">
                <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto -mr-2" />
                <button
                  onClick={() => {
                    setIsContactModalOpen(false);
                    setSelectedTopic(null);
                  }}
                  className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 flex items-center justify-center transition-all cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="text-lg font-black text-gray-900">
                  Falar com {order.storeName}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Escolha o assunto — a loja responde no chat do pedido.
                </p>
              </div>

              {messageSentFeedback ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center space-y-2 animate-scale-up">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <p className="text-xs font-bold text-emerald-900">{messageSentFeedback}</p>
                </div>
              ) : selectedTopic ? (
                /* Sub-form to type note or send reason */
                <div className="space-y-3 pt-1 animate-fade-in">
                  <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200/70">
                    <p className="text-xs font-bold text-amber-900">
                      {selectedTopic === 'observation' && '📝 Observação para Entrega'}
                      {selectedTopic === 'address' && '📍 Corrigir Endereço'}
                      {selectedTopic === 'exchange_item' && '🔄 Trocar ou Tirar Item'}
                      {selectedTopic === 'cancel' && '🚫 Solicitação de Cancelamento'}
                      {selectedTopic === 'other' && '✏️ Mensagem para a Loja'}
                    </p>
                  </div>

                  <textarea
                    rows={3}
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder={
                      selectedTopic === 'observation'
                        ? 'Ex: Deixar na portaria com Seu João, interfone 204...'
                        : selectedTopic === 'address'
                        ? 'Ex: Número correto é 420, complemento Bloco B apto 12...'
                        : selectedTopic === 'exchange_item'
                        ? 'Ex: Gostaria de trocar o refrigerante por suco...'
                        : selectedTopic === 'cancel'
                        ? 'Motivo do cancelamento...'
                        : 'Digite sua mensagem para o restaurante...'
                    }
                    className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
                  />

                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedTopic(null)}
                      className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs transition-all cursor-pointer"
                    >
                      Voltar
                    </button>
                    <button
                      onClick={handleSendMessage}
                      className="flex-2 py-2.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-extrabold rounded-xl text-xs shadow-md hover:from-amber-500 hover:to-yellow-600 transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Enviar para a Loja</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* 5 Topic Options List */
                <div className="space-y-2 pt-1">
                  {/* 1. Observação */}
                  <button
                    onClick={() => setSelectedTopic('observation')}
                    className="w-full p-3.5 rounded-2xl border border-gray-100 hover:border-amber-300 hover:bg-amber-50/30 transition-all flex items-center justify-between group text-left cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-gray-900">
                          Deixar uma observação para a entrega
                        </h4>
                        <p className="text-[11px] text-gray-500">
                          Portão, interfone, ponto de referência
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all" />
                  </button>

                  {/* 2. Endereço */}
                  <button
                    onClick={() => setSelectedTopic('address')}
                    className="w-full p-3.5 rounded-2xl border border-gray-100 hover:border-amber-300 hover:bg-amber-50/30 transition-all flex items-center justify-between group text-left cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-gray-900">
                          Corrigir o endereço
                        </h4>
                        <p className="text-[11px] text-gray-500">
                          Rua, número ou complemento errado
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all" />
                  </button>

                  {/* 3. Trocar item */}
                  <button
                    onClick={() => setSelectedTopic('exchange_item')}
                    className="w-full p-3.5 rounded-2xl border border-gray-100 hover:border-amber-300 hover:bg-amber-50/30 transition-all flex items-center justify-between group text-left cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <ArrowLeftRight className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-gray-900">
                          Trocar ou tirar um item
                        </h4>
                        <p className="text-[11px] text-gray-500">
                          Mudou de ideia sobre algum produto
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all" />
                  </button>

                  {/* 4. Pedir cancelamento */}
                  <button
                    onClick={() => setSelectedTopic('cancel')}
                    className="w-full p-3.5 rounded-2xl border border-gray-100 hover:border-red-300 hover:bg-red-50/30 transition-all flex items-center justify-between group text-left cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <Ban className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-gray-900">
                          Pedir cancelamento à loja
                        </h4>
                        <p className="text-[11px] text-gray-500">
                          Só a loja pode cancelar a partir daqui
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-red-500 group-hover:translate-x-0.5 transition-all" />
                  </button>

                  {/* 5. Escrever outra coisa */}
                  <button
                    onClick={() => setSelectedTopic('other')}
                    className="w-full p-3.5 rounded-2xl border border-gray-100 hover:border-amber-300 hover:bg-amber-50/30 transition-all flex items-center justify-between group text-left cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <Pencil className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-gray-900">
                          Escrever outra coisa
                        </h4>
                        <p className="text-[11px] text-gray-500">
                          Abre a conversa para você escrever
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* PHONE CALL MODAL */}
        {isPhoneModalOpen && (
          <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white w-full max-w-xs rounded-3xl p-5 shadow-2xl space-y-3.5 text-center animate-scale-up">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto shadow-xs">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-gray-900">
                  Ligar para {order.storeName}
                </h4>
                <p className="text-xs text-gray-500 mt-1">Telefone de contato do restaurante:</p>
                <p className="text-sm font-black text-amber-600 mt-1">(11) 98765-4321</p>
              </div>

              <div className="space-y-2 pt-1">
                <a
                  href="tel:+5511987654321"
                  className="block w-full py-2.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-bold rounded-xl text-xs shadow-md hover:from-amber-500 hover:to-yellow-600 transition-all"
                >
                  Fazer Ligação Agora
                </a>
                <button
                  onClick={() => setIsPhoneModalOpen(false)}
                  className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
