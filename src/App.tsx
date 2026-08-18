import React, { useState } from 'react';
import { Store, Product, CartItem, Order, Address, OrderStatus } from './types';
import { MOCK_STORES, INITIAL_USER, MOCK_ORDERS } from './data/mockData';
import { HeaderAddress } from './components/HeaderAddress';
import { BottomNav } from './components/BottomNav';
import { HomeTab } from './components/HomeTab';
import { SearchTab } from './components/SearchTab';
import { FavoritesTab } from './components/FavoritesTab';
import { OrdersTab } from './components/OrdersTab';
import { ProfileTab } from './components/ProfileTab';
import { StoreDetailView } from './components/StoreDetailView';
import { ProductModal } from './components/ProductModal';
import { CartView } from './components/CartView';
import { CheckoutFlow } from './components/CheckoutFlow';
import { OrderStatusView } from './components/OrderStatusView';
import { AddressModal } from './components/AddressModal';
import { StoreSwitchWarningModal } from './components/StoreSwitchWarningModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order | null>(null);
  const [favoriteStoreIds, setFavoriteStoreIds] = useState<string[]>(['store-1', 'store-2']);

  const handleToggleFavorite = (storeId: string) => {
    setFavoriteStoreIds((prev) =>
      prev.includes(storeId) ? prev.filter((id) => id !== storeId) : [...prev, storeId]
    );
  };

  const [userProfile, setUserProfile] = useState(INITIAL_USER);
  const [currentAddressId, setCurrentAddressId] = useState<string>(
    INITIAL_USER.addresses.find((a) => a.isDefault)?.id || INITIAL_USER.addresses[0].id
  );

  const [searchInitialCategory, setSearchInitialCategory] = useState<string | undefined>(undefined);

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [storeSwitchPending, setStoreSwitchPending] = useState<{
    product: Product;
    quantity: number;
    observation: string;
    newStore: Store;
  } | null>(null);

  const currentAddress = userProfile.addresses.find((a) => a.id === currentAddressId) || userProfile.addresses[0];

  const handleSelectStore = (store: Store) => {
    setSelectedStore(store);
  };

  const handleOpenProduct = (product: Product, store?: Store) => {
    setSelectedProduct(product);
    if (store && !selectedStore) {
      // If opened from search where store wasn't active
      // we can keep store context if needed
    }
  };

  const handleAddToCart = (product: Product, quantity: number, observation: string) => {
    const store = MOCK_STORES.find((s) => s.id === product.storeId);
    if (!store) return;

    if (cartItems.length > 0 && cartItems[0].storeId !== product.storeId) {
      const existingStore = MOCK_STORES.find((s) => s.id === cartItems[0].storeId);
      setStoreSwitchPending({
        product,
        quantity,
        observation,
        newStore: store,
      });
      return;
    }

    executeAddToCart(product, quantity, observation, store);
  };

  const executeAddToCart = (product: Product, quantity: number, observation: string, store: Store) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          observation: observation || updated[existingIndex].observation,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            quantity,
            observation,
            storeId: store.id,
            storeName: store.name,
          },
        ];
      }
    });
  };

  const handleConfirmStoreSwitch = () => {
    if (!storeSwitchPending) return;
    const { product, quantity, observation, newStore } = storeSwitchPending;
    setCartItems([
      {
        product,
        quantity,
        observation,
        storeId: newStore.id,
        storeName: newStore.name,
      },
    ]);
    setStoreSwitchPending(null);
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleAddAddress = (newAddr: Omit<Address, 'id'>) => {
    const addrWithId: Address = {
      ...newAddr,
      id: `addr-${Date.now()}`,
      isDefault: userProfile.addresses.length === 0,
    };
    setUserProfile((prev) => ({
      ...prev,
      addresses: [...prev.addresses, addrWithId],
    }));
    setCurrentAddressId(addrWithId.id);
  };

  const handleCompleteOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setIsCheckoutOpen(false);
    setActiveTrackingOrder(newOrder);
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
    if (activeTrackingOrder && activeTrackingOrder.id === orderId) {
      setActiveTrackingOrder((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  const handleResetDemoData = () => {
    setCartItems([]);
    setOrders(MOCK_ORDERS);
    setActiveTrackingOrder(null);
    setUserProfile(INITIAL_USER);
    setCurrentAddressId(INITIAL_USER.addresses[0].id);
    setSelectedStore(null);
    setCurrentTab('home');
  };

  const activeOrdersCount = orders.filter((o) => o.status !== 'entregue').length;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans select-none antialiased">
      {/* Mobile Device Frame Container */}
      <div className="w-full max-w-md mx-auto bg-white min-h-screen shadow-2xl flex flex-col relative overflow-hidden">
        {/* Top Header Address (hidden when inside store detail view) */}
        {!selectedStore && (
          <HeaderAddress
            currentAddress={currentAddress}
            onOpenAddressModal={() => setIsAddressModalOpen(true)}
            cartItems={cartItems}
            onOpenCart={() => setIsCartOpen(true)}
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {selectedStore ? (
            <StoreDetailView
              store={selectedStore}
              onBack={() => setSelectedStore(null)}
              onSelectProduct={(product) => handleOpenProduct(product, selectedStore)}
              cartItems={cartItems}
              onOpenCart={() => setIsCartOpen(true)}
              favoriteStoreIds={favoriteStoreIds}
              onToggleFavorite={handleToggleFavorite}
            />
          ) : (
            <>
              {currentTab === 'home' && (
                <HomeTab
                  onSelectStore={handleSelectStore}
                  onGoToSearch={(catSlug) => {
                    setSearchInitialCategory(catSlug);
                    setCurrentTab('search');
                  }}
                  favoriteStoreIds={favoriteStoreIds}
                  onToggleFavorite={handleToggleFavorite}
                />
              )}
              {currentTab === 'search' && (
                <SearchTab
                  initialCategory={searchInitialCategory}
                  onSelectStore={handleSelectStore}
                  onSelectProduct={(product, store) => {
                    setSelectedStore(store);
                    handleOpenProduct(product, store);
                  }}
                />
              )}
              {currentTab === 'favorites' && (
                <FavoritesTab
                  favoriteStoreIds={favoriteStoreIds}
                  onSelectStore={handleSelectStore}
                  onToggleFavorite={handleToggleFavorite}
                  onGoHome={() => setCurrentTab('home')}
                />
              )}
              {currentTab === 'orders' && (
                <OrdersTab
                  orders={orders}
                  onSelectOrder={(order) => setActiveTrackingOrder(order)}
                />
              )}
              {currentTab === 'profile' && (
                <ProfileTab
                  user={userProfile}
                  addresses={userProfile.addresses}
                  onResetDemoData={handleResetDemoData}
                />
              )}
            </>
          )}
        </main>

        {/* Bottom Navigation */}
        {!selectedStore && (
          <BottomNav
            currentTab={currentTab}
            onTabChange={(tab) => {
              if (tab === 'orders') {
                const ongoingOrder = orders.find((o) => o.status !== 'entregue');
                if (ongoingOrder) {
                  setActiveTrackingOrder(ongoingOrder);
                  return;
                }
              }
              setCurrentTab(tab);
              if (tab !== 'search') setSearchInitialCategory(undefined);
            }}
            cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
            activeOrdersCount={activeOrdersCount}
          />
        )}

        {/* Modals & Overlays */}
        <ProductModal
          product={selectedProduct}
          store={selectedStore || MOCK_STORES.find((s) => s.id === selectedProduct?.storeId) || null}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />

        <CartView
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          stores={MOCK_STORES}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={handleClearCart}
          onProceedToCheckout={() => setIsCheckoutOpen(true)}
        />

        <CheckoutFlow
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          cartItems={cartItems}
          stores={MOCK_STORES}
          addresses={userProfile.addresses}
          onAddAddress={handleAddAddress}
          onCompleteOrder={handleCompleteOrder}
        />

        {activeTrackingOrder && (
          <OrderStatusView
            order={activeTrackingOrder}
            isOpen={!!activeTrackingOrder}
            onClose={() => {
              setActiveTrackingOrder(null);
              setCurrentTab('orders');
            }}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}

        <AddressModal
          isOpen={isAddressModalOpen}
          onClose={() => setIsAddressModalOpen(false)}
          addresses={userProfile.addresses}
          currentAddressId={currentAddressId}
          onSelectAddress={(id) => setCurrentAddressId(id)}
          onAddAddress={handleAddAddress}
        />

        <StoreSwitchWarningModal
          isOpen={!!storeSwitchPending}
          onClose={() => setStoreSwitchPending(null)}
          onConfirm={handleConfirmStoreSwitch}
          currentStoreName={cartItems.length > 0 ? cartItems[0].storeName : ''}
          newStoreName={storeSwitchPending?.newStore.name || ''}
        />
      </div>
    </div>
  );
}
