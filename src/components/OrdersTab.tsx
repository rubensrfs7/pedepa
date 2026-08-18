import React from 'react';
import { ReceiptText, ChevronRight, Clock, CheckCircle2, Bike, Package } from 'lucide-react';
import { Order } from '../types';

interface OrdersTabProps {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
}

export const OrdersTab: React.FC<OrdersTabProps> = ({ orders, onSelectOrder }) => {
  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'recebido':
      case 'preparacao':
        return <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">Em Preparação</span>;
      case 'caminho':
        return <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1"><Bike className="w-3 h-3 mr-0.5"/> A Caminho</span>;
      case 'entregue':
        return <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1"><CheckCircle2 className="w-3 h-3 mr-0.5"/> Entregue</span>;
      default:
        return null;
    }
  };

  return (
    <div className="pb-24 pt-3 max-w-md mx-auto space-y-4 animate-fade-in px-4">
      <h2 className="text-base font-extrabold text-gray-900 mb-2">Meus Pedidos</h2>

      {orders.length === 0 ? (
        <div className="text-center py-20 space-y-3">
          <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-500">
            <ReceiptText className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold text-gray-900">Nenhum pedido realizado ainda</h3>
          <p className="text-xs text-gray-500 max-w-xs mx-auto">
            Assim que você fizer um pedido, ele aparecerá aqui para acompanhamento em tempo real.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              onClick={() => onSelectOrder(order)}
              className="bg-white rounded-2xl p-4 shadow-xs border border-gray-100 hover:shadow-md transition-all cursor-pointer space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img src={order.storeLogo} alt={order.storeName} className="w-12 h-12 rounded-xl object-cover border border-gray-100" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">{order.storeName}</h4>
                    <p className="text-[11px] text-gray-500 font-medium">{order.protocol}</p>
                  </div>
                </div>
                {getStatusBadge(order.status)}
              </div>

              <div className="border-t border-gray-100 pt-2.5 flex items-center justify-between text-xs">
                <span className="text-gray-500">
                  {order.createdAt} • {order.items.length} {order.items.length === 1 ? 'item' : 'itens'}
                </span>
                <span className="font-black text-gray-900">
                  R$ {order.total.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
