import React, { useState } from 'react';
import { ArrowLeft, MapPin, CreditCard, CheckCircle2, ChevronRight, Plus, Banknote, QrCode } from 'lucide-react';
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
  const [step, setStep] = useState<'address' | 'payment' | 'review'>('address');
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    addresses.find((a) => a.isDefault)?.id || addresses[0]?.id || ''
  );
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

  if (!isOpen) return null;

  const storeId = cartItems.length > 0 ? cartItems[0].storeId : null;
  const store = stores.find((s) => s.id === storeId);
  const storeName = store ? store.name : (cartItems[0]?.storeName || 'Loja');
  const storeLogo = store ? store.logo : 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&auto=format&fit=crop&q=80';

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = store ? store.deliveryFee : 5.99;
  const total = subtotal + deliveryFee;

  const currentAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];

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
    setNewTitle('');
    setNewStreet('');
    setNewNumber('');
    setNewComplement('');
    setNewNeighborhood('');
    setNewReference('');
  };

  const handleConfirmOrder = () => {
    const randomSeq = Math.floor(100000 + Math.random() * 900000);
    const protocol = `#PDP-2026-${randomSeq}`;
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
      <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                if (step === 'payment') setStep('address');
                else if (step === 'review') setStep('payment');
                else onClose();
              }}
              className="p-1 rounded-full text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-base font-bold text-gray-900">
              {step === 'address' && 'Endereço de Entrega'}
              {step === 'payment' && 'Forma de Pagamento'}
              {step === 'review' && 'Revisar e Finalizar'}
            </h2>
          </div>
          <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
            {step === 'address' && 'Passo 1 de 3'}
            {step === 'payment' && 'Passo 2 de 3'}
            {step === 'review' && 'Passo 3 de 3'}
          </span>
        </div>

        {/* Body Content */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4">
          {/* STEP 1: ADDRESS */}
          {step === 'address' && (
            <div className="space-y-4">
              {!isAddingAddress ? (
                <>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Endereços salvos</h3>
                    <button
                      onClick={() => setIsAddingAddress(true)}
                      className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center space-x-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Novo endereço</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {addresses.map((addr) => (
                      <div
                        key={addr.id}
                        onClick={() => setSelectedAddressId(addr.id)}
                        className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start space-x-3 ${
                          selectedAddressId === addr.id
                            ? 'border-amber-400 bg-amber-50/50 shadow-xs'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full border flex items-center justify-center mt-0.5 shrink-0 ${
                            selectedAddressId === addr.id
                              ? 'border-amber-500 bg-amber-500 text-slate-900'
                              : 'border-gray-300'
                          }`}
                        >
                          {selectedAddressId === addr.id && <CheckCircle2 className="w-3.5 h-3.5 text-slate-900 fill-amber-400" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-xs font-bold text-gray-900">{addr.title}</span>
                            {addr.isDefault && (
                              <span className="text-[10px] bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded font-medium">
                                Principal
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-600">
                            {addr.street}, {addr.number} {addr.complement ? `- ${addr.complement}` : ''}
                          </p>
                          <p className="text-xs text-gray-500">
                            {addr.neighborhood} • {addr.city}
                          </p>
                          {addr.reference && (
                            <p className="text-[11px] text-gray-400 italic mt-1">Ref: {addr.reference}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setStep('payment')}
                    className="w-full mt-4 py-3.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-bold rounded-xl shadow-md hover:from-amber-500 hover:to-yellow-600 transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Continuar para Pagamento</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <form onSubmit={handleSaveNewAddress} className="space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Adicionar novo endereço</h3>
                    <button
                      type="button"
                      onClick={() => setIsAddingAddress(false)}
                      className="text-xs text-gray-500 hover:text-gray-700 font-semibold"
                    >
                      Voltar aos salvos
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">Apelido (ex.: Casa, Trabalho, Mãe)</label>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Ex: Casa da Praia"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-amber-400 text-gray-900"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">Rua / Avenida *</label>
                      <input
                        type="text"
                        required
                        value={newStreet}
                        onChange={(e) => setNewStreet(e.target.value)}
                        placeholder="Nome da rua"
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-amber-400 text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">Número *</label>
                      <input
                        type="text"
                        required
                        value={newNumber}
                        onChange={(e) => setNewNumber(e.target.value)}
                        placeholder="123"
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-amber-400 text-gray-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">Complemento</label>
                      <input
                        type="text"
                        value={newComplement}
                        onChange={(e) => setNewComplement(e.target.value)}
                        placeholder="Apto 42, Bloco B"
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-amber-400 text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">Bairro *</label>
                      <input
                        type="text"
                        required
                        value={newNeighborhood}
                        onChange={(e) => setNewNeighborhood(e.target.value)}
                        placeholder="Nome do bairro"
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-amber-400 text-gray-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">Ponto de Referência</label>
                    <input
                      type="text"
                      value={newReference}
                      onChange={(e) => setNewReference(e.target.value)}
                      placeholder="Próximo à praça, mercado..."
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-amber-400 text-gray-900"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-3 py-3.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-bold rounded-xl shadow-md hover:from-amber-500 hover:to-yellow-600 transition-all text-xs"
                  >
                    Salvar e Usar Endereço
                  </button>
                </form>
              )}
            </div>
          )}

          {/* STEP 2: PAYMENT */}
          {step === 'payment' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Escolha a forma de pagamento</h3>

              <div className="space-y-3">
                <div
                  onClick={() => {
                    setPaymentType('pix');
                    setPaymentDetail('PIX (Aprovação imediata)');
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center space-x-3.5 ${
                    paymentType === 'pix' ? 'border-amber-400 bg-amber-50/50 shadow-xs' : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <QrCode className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-900">PIX</h4>
                    <p className="text-xs text-gray-500">Aprovação imediata • QR Code gerado no final</p>
                  </div>
                </div>

                <div
                  onClick={() => {
                    setPaymentType('card');
                    setPaymentDetail('Cartão de Crédito •••• 4892');
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center space-x-3.5 ${
                    paymentType === 'card' ? 'border-amber-400 bg-amber-50/50 shadow-xs' : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-900">Cartão de Crédito</h4>
                    <p className="text-xs text-gray-500">Mastercard •••• 4892</p>
                  </div>
                </div>

                <div
                  onClick={() => {
                    setPaymentType('cash');
                    setPaymentDetail('Dinheiro na entrega');
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center space-x-3.5 ${
                    paymentType === 'cash' ? 'border-amber-400 bg-amber-50/50 shadow-xs' : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <Banknote className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-900">Dinheiro</h4>
                    <p className="text-xs text-gray-500">Pagamento ao entregador</p>
                  </div>
                </div>
              </div>

              {paymentType === 'cash' && (
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 space-y-1.5">
                  <label className="block text-xs font-bold text-gray-700">Precisa de troco para quanto?</label>
                  <input
                    type="text"
                    value={changeFor}
                    onChange={(e) => setChangeFor(e.target.value)}
                    placeholder="Ex: R$ 50,00 (ou deixe em branco se não precisar)"
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs text-gray-900 bg-white"
                  />
                </div>
              )}

              <button
                onClick={() => setStep('review')}
                className="w-full mt-4 py-3.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-bold rounded-xl shadow-md hover:from-amber-500 hover:to-yellow-600 transition-all flex items-center justify-center space-x-2"
              >
                <span>Revisar Pedido</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* STEP 3: REVIEW */}
          {step === 'review' && (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-2xl p-4 space-y-3 border border-gray-100">
                <div className="flex items-center space-x-3 pb-3 border-b border-gray-200">
                  <img src={storeLogo} alt={storeName} className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase">Estabelecimento</p>
                    <h4 className="text-sm font-bold text-gray-900">{storeName}</h4>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-gray-700">Endereço de entrega:</p>
                  <p className="text-xs text-gray-600">
                    {currentAddress.street}, {currentAddress.number} {currentAddress.complement ? `- ${currentAddress.complement}` : ''}, {currentAddress.neighborhood}
                  </p>
                </div>

                <div className="space-y-1.5 pt-1">
                  <p className="text-xs font-bold text-gray-700">Forma de pagamento:</p>
                  <p className="text-xs text-gray-600">{paymentDetail}</p>
                  {paymentType === 'cash' && changeFor && (
                    <p className="text-xs text-amber-600 font-semibold">Troco para: {changeFor}</p>
                  )}
                </div>

                <div className="space-y-1.5 pt-1">
                  <p className="text-xs font-bold text-gray-700">Resumo dos itens ({cartItems.length}):</p>
                  <div className="space-y-1 max-h-32 overflow-y-auto pr-1">
                    {cartItems.map((item) => (
                      <div key={item.product.id} className="flex justify-between text-xs text-gray-600">
                        <span>{item.quantity}x {item.product.name}</span>
                        <span className="font-semibold">R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-3 space-y-1 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Taxa de entrega</span>
                    <span>R$ {deliveryFee.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-gray-900 pt-1">
                    <span>Total a pagar</span>
                    <span className="text-amber-600">R$ {total.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleConfirmOrder}
                className="w-full py-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-extrabold rounded-xl shadow-lg hover:from-amber-500 hover:to-yellow-600 transition-all flex items-center justify-center space-x-2 text-sm"
              >
                <span>Fazer pedido e pagar</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
