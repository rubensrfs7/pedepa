import React, { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  CheckCircle2,
  ChevronRight,
  Plus,
  Banknote,
  QrCode,
  Store as StoreIcon,
  Clock,
  ShoppingBag,
  ShieldCheck,
  Edit3
} from 'lucide-react';
import { Address, CartItem, Store, Order } from '../types';

interface CheckoutFlowProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  stores: Store[];
  addresses: Address[];
  onAddAddress: (address: Omit<Address, 'id'>) => void;
  onCompleteOrder: (order: Order) => void;
}

export const CheckoutFlow: React.FC<CheckoutFlowProps> = ({
  isOpen,
  onClose,
  cartItems,
  stores,
  addresses,
  onAddAddress,
  onCompleteOrder,
}) => {
  // Steps: 'overview' (Geral de todos os itens e resumo) -> 'payment' (Forma de pagamento)
  const [step, setStep] = useState<'overview' | 'payment'>('overview');
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    addresses.find((a) => a.isDefault)?.id || addresses[0]?.id || ''
  );
  const [isChangingAddress, setIsChangingAddress] = useState(false);
  const [isAddingAddress, setIsAddingAddress] = useState(false);

  // New address form state
  const [newTitle, setNewTitle] = useState('');
  const [newStreet, setNewStreet] = useState('');
  const [newNumber, setNewNumber] = useState('');
  const [newComplement, setNewComplement] = useState('');
  const [newNeighborhood, setNewNeighborhood] = useState('');
  const [newCity, setNewCity] = useState('São Paulo - SP');
  const [newReference, setNewReference] = useState('');

  // Payment state
  const [paymentType, setPaymentType] = useState<'pix' | 'card' | 'cash'>('pix');
  const [paymentDetail, setPaymentDetail] = useState('PIX (Aprovação imediata)');
  const [changeFor, setChangeFor] = useState('');

  if (!isOpen || cartItems.length === 0) return null;

  const storeId = cartItems.length > 0 ? cartItems[0].storeId : null;
  const store = stores.find((s) => s.id === storeId);
  const storeName = store ? store.name : (cartItems[0]?.storeName || 'Loja');
  const storeLogo = store ? store.logo : 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&auto=format&fit=crop&q=80';

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = store ? store.deliveryFee : 5.99;
  const total = subtotal + deliveryFee;

  const currentAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0] || {
    id: 'default',
    title: 'Casa',
    street: 'Alameda dos Anjos',
    number: '420',
    neighborhood: 'Jardim Paulista',
    city: 'São Paulo - SP',
  };

  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStreet || !newNumber || !newNeighborhood) return;
    onAddAddress({
      title: newTitle || 'Outro',
      street: newStreet,
      number: newNumber,
      complement: newComplement,
      neighborhood: newNeighborhood,
      city: newCity,
      reference: newReference,
    });
    setIsAddingAddress(false);
    setIsChangingAddress(false);
    setNewTitle('');
    setNewStreet('');
    setNewNumber('');
    setNewComplement('');
    setNewNeighborhood('');
    setNewReference('');
  };

  const handleConfirmOrder = () => {
    const randomSeq = Math.floor(100000 + Math.random() * 900000);
    const protocol = `PDP-${randomSeq}`;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      protocol,
      storeId: storeId || 'store-1',
      storeName,
      storeLogo,
      items: [...cartItems],
      subtotal,
      deliveryFee,
      total,
      address: {
        street: currentAddress.street,
        number: currentAddress.number,
        complement: currentAddress.complement,
        neighborhood: currentAddress.neighborhood,
        city: currentAddress.city,
        reference: currentAddress.reference,
      },
      paymentMethod: {
        type: paymentType,
        details: paymentDetail,
        changeFor: paymentType === 'cash' && changeFor ? parseFloat(changeFor) : undefined,
      },
      status: 'recebido',
      createdAt: timeStr,
      estimatedDeliveryTime: store ? store.deliveryTime : '30-40 min',
    };

    onCompleteOrder(newOrder);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4 animate-fade-in">
      <div className="bg-slate-50 w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        
        {/* TOP HEADER */}
        <div className="p-4 bg-white border-b border-gray-100 flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                if (isChangingAddress || isAddingAddress) {
                  setIsChangingAddress(false);
                  setIsAddingAddress(false);
                } else if (step === 'payment') {
                  setStep('overview');
                } else {
                  onClose();
                }
              }}
              className="p-1.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h2 className="text-base font-black text-gray-900">
                {step === 'overview' ? 'Geral do Pedido' : 'Forma de Pagamento'}
              </h2>
              <p className="text-[11px] text-gray-500 font-medium">{storeName}</p>
            </div>
          </div>
          <span className="text-[11px] font-extrabold text-amber-700 bg-amber-100/70 px-2.5 py-1 rounded-full">
            {step === 'overview' ? 'Etapa 1 de 2' : 'Etapa 2 de 2'}
          </span>
        </div>

        {/* BODY CONTENT */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4 no-scrollbar">

          {/* STEP 1: GERAL DE TODOS OS PEDIDOS (REVISÃO COMPLETA) */}
          {step === 'overview' && (
            <div className="space-y-4">
              
              {/* STORE INFO & DELIVERY ESTIMATE */}
              <div className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-xs flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={storeLogo}
                    alt={storeName}
                    className="w-11 h-11 rounded-xl object-cover border border-gray-100"
                  />
                  <div>
                    <h3 className="text-xs font-black text-gray-900">{storeName}</h3>
                    <div className="flex items-center space-x-1.5 text-[11px] text-gray-500 font-medium mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      <span>Previsão: {store ? store.deliveryTime : '30-45 min'}</span>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full">
                  Loja Aberta
                </span>
              </div>

              {/* DELIVERY ADDRESS SELECTION */}
              <div className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-gray-800">
                    <MapPin className="w-4 h-4 text-amber-500" />
                    <span>Entregar em:</span>
                  </div>
                  <button
                    onClick={() => setIsChangingAddress(!isChangingAddress)}
                    className="text-xs font-extrabold text-amber-600 hover:text-amber-700 flex items-center space-x-1 cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>{isChangingAddress ? 'Fechar' : 'Trocar'}</span>
                  </button>
                </div>

                {!isChangingAddress ? (
                  <div className="bg-amber-50/50 p-2.5 rounded-xl border border-amber-100/70">
                    <p className="text-xs font-bold text-gray-900">
                      {currentAddress.title} • {currentAddress.street}, {currentAddress.number}
                    </p>
                    <p className="text-[11px] text-gray-600">
                      {currentAddress.neighborhood} - {currentAddress.city}
                      {currentAddress.complement ? ` (${currentAddress.complement})` : ''}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2 pt-1">
                    {!isAddingAddress ? (
                      <>
                        <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                          {addresses.map((addr) => (
                            <div
                              key={addr.id}
                              onClick={() => {
                                setSelectedAddressId(addr.id);
                                setIsChangingAddress(false);
                              }}
                              className={`p-2.5 rounded-xl border cursor-pointer text-xs transition-all flex items-center justify-between ${
                                selectedAddressId === addr.id
                                  ? 'border-amber-400 bg-amber-50 font-bold text-amber-900'
                                  : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                              }`}
                            >
                              <div>
                                <p className="font-bold">{addr.title}</p>
                                <p className="text-[11px] text-gray-500">{addr.street}, {addr.number}</p>
                              </div>
                              {selectedAddressId === addr.id && (
                                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                              )}
                            </div>
                          ))}
                        </div>

                        <button
                          onClick={() => setIsAddingAddress(true)}
                          className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs flex items-center justify-center space-x-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Adicionar Outro Endereço</span>
                        </button>
                      </>
                    ) : (
                      <form onSubmit={handleSaveNewAddress} className="space-y-2">
                        <input
                          type="text"
                          required
                          value={newStreet}
                          onChange={(e) => setNewStreet(e.target.value)}
                          placeholder="Rua / Avenida *"
                          className="w-full text-xs p-2.5 rounded-xl border border-gray-200 bg-white"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            required
                            value={newNumber}
                            onChange={(e) => setNewNumber(e.target.value)}
                            placeholder="Número *"
                            className="w-full text-xs p-2.5 rounded-xl border border-gray-200 bg-white"
                          />
                          <input
                            type="text"
                            required
                            value={newNeighborhood}
                            onChange={(e) => setNewNeighborhood(e.target.value)}
                            placeholder="Bairro *"
                            className="w-full text-xs p-2.5 rounded-xl border border-gray-200 bg-white"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2 bg-amber-500 text-slate-900 font-bold rounded-xl text-xs cursor-pointer"
                        >
                          Salvar Endereço
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>

              {/* LIST OF ALL CART ITEMS (GERAL DE PEDIDOS) */}
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <div className="flex items-center space-x-2">
                    <ShoppingBag className="w-4 h-4 text-amber-500" />
                    <h3 className="text-xs font-black text-gray-900">
                      Itens do Pedido ({cartItems.length})
                    </h3>
                  </div>
                </div>

                <div className="space-y-3">
                  {cartItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between space-x-3 pb-2.5 border-b border-gray-50 last:border-0 last:pb-0"
                    >
                      <div className="flex items-start space-x-3">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-12 h-12 rounded-xl object-cover shrink-0 border border-gray-100"
                        />
                        <div className="space-y-0.5">
                          <h4 className="text-xs font-bold text-gray-900 leading-tight">
                            {item.product.name}
                          </h4>
                          <p className="text-[11px] text-gray-500 font-medium">
                            R$ {item.product.price.toFixed(2).replace('.', ',')} un.
                          </p>
                          {item.observation && (
                            <p className="text-[10px] text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded inline-block font-medium">
                              Obs: {item.observation}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col items-end shrink-0 space-y-1">
                        <span className="bg-amber-100 text-amber-900 text-[10px] font-black px-2 py-0.5 rounded-full">
                          x{item.quantity}
                        </span>
                        <span className="text-xs font-black text-gray-900">
                          R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FINANCIAL BREAKDOWN */}
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-800">
                    R$ {subtotal.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Taxa de entrega</span>
                  <span className="font-bold text-gray-800">
                    R$ {deliveryFee.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <div className="border-t border-gray-100 pt-2.5 flex justify-between items-center text-sm font-black">
                  <span className="text-gray-900">Total a Pagar</span>
                  <span className="text-amber-600 text-base">
                    R$ {total.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              {/* BUTTON: ADVANCE TO PAYMENT */}
              <button
                onClick={() => setStep('payment')}
                className="w-full py-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-black rounded-2xl shadow-lg hover:from-amber-500 hover:to-yellow-600 active:scale-98 transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer"
              >
                <span>Avançar para Forma de Pagamento</span>
                <ChevronRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          )}

          {/* STEP 2: FORMA DE PAGAMENTO */}
          {step === 'payment' && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Escolha como deseja pagar
              </h3>

              <div className="space-y-3">
                {/* PIX */}
                <div
                  onClick={() => {
                    setPaymentType('pix');
                    setPaymentDetail('PIX (Aprovação imediata)');
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center space-x-3.5 ${
                    paymentType === 'pix'
                      ? 'border-amber-400 bg-amber-50 shadow-xs ring-2 ring-amber-400/20'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <QrCode className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-bold text-gray-900">PIX</h4>
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Mais rápido
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">Aprovação imediata • Chave e QR Code</p>
                  </div>
                  {paymentType === 'pix' && (
                    <CheckCircle2 className="w-5 h-5 text-amber-500" />
                  )}
                </div>

                {/* CARTÃO */}
                <div
                  onClick={() => {
                    setPaymentType('card');
                    setPaymentDetail('Cartão de Crédito •••• 4892');
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center space-x-3.5 ${
                    paymentType === 'card'
                      ? 'border-amber-400 bg-amber-50 shadow-xs ring-2 ring-amber-400/20'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="w-11 h-11 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-900">Cartão de Crédito / Débito</h4>
                    <p className="text-xs text-gray-500">Mastercard •••• 4892</p>
                  </div>
                  {paymentType === 'card' && (
                    <CheckCircle2 className="w-5 h-5 text-amber-500" />
                  )}
                </div>

                {/* DINHEIRO */}
                <div
                  onClick={() => {
                    setPaymentType('cash');
                    setPaymentDetail('Dinheiro na entrega');
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center space-x-3.5 ${
                    paymentType === 'cash'
                      ? 'border-amber-400 bg-amber-50 shadow-xs ring-2 ring-amber-400/20'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <Banknote className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-900">Dinheiro na Entrega</h4>
                    <p className="text-xs text-gray-500">Pague diretamente ao entregador</p>
                  </div>
                  {paymentType === 'cash' && (
                    <CheckCircle2 className="w-5 h-5 text-amber-500" />
                  )}
                </div>
              </div>

              {/* TROCO SE FOR DINHEIRO */}
              {paymentType === 'cash' && (
                <div className="bg-white p-3.5 rounded-2xl border border-gray-200 space-y-1.5 animate-fade-in">
                  <label className="block text-xs font-bold text-gray-800">Precisa de troco para quanto?</label>
                  <input
                    type="text"
                    value={changeFor}
                    onChange={(e) => setChangeFor(e.target.value)}
                    placeholder="Ex.: R$ 100,00 (ou deixe em branco se não precisar)"
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-amber-400 text-gray-900 bg-gray-50"
                  />
                </div>
              )}

              {/* TOTAL SUMMARY CARD */}
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-1.5">
                <div className="flex justify-between items-center text-xs text-gray-600">
                  <span>Forma selecionada:</span>
                  <span className="font-bold text-gray-900">{paymentDetail}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-black pt-1 border-t border-gray-100">
                  <span>Total do Pedido:</span>
                  <span className="text-amber-600 text-base">
                    R$ {total.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              {/* CONFIRM BUTTON -> TRANSITIONS TO REAL-TIME WAITING SCREEN */}
              <button
                onClick={handleConfirmOrder}
                className="w-full py-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-black rounded-2xl shadow-lg hover:from-amber-500 hover:to-yellow-600 active:scale-98 transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>Confirmar e Fazer Pedido</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
