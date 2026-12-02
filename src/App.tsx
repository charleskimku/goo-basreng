import React, { useState } from 'react';
import { Code2, Download, ExternalLink, Layers, Smartphone } from 'lucide-react';
import {
  CartItem,
  ChatMessage,
  INITIAL_CART,
  INITIAL_MESSAGES,
  INITIAL_ORDERS,
  OrderRecord,
  PRODUCTS,
  Product,
  SCREEN_META,
  ScreenId,
} from './data/storeData';
import { PHP_FILES } from './data/phpRegistry';
import { MobileAppState, MobileScreenRenderer } from './components/MobileScreens';
import { PhpCodeViewer } from './components/PhpCodeViewer';
import { downloadPhpZip } from './utils/zipExport';

type WorkspaceMode = 'preview' | 'gallery' | 'code';

const SCREEN_GROUPS: Array<{ title: string; screens: ScreenId[] }> = [
  {
    title: '01. Onboarding & Autentikasi',
    screens: ['splash', 'onboarding', 'login', 'signup', 'forgot', 'verify', 'location'],
  },
  {
    title: '02. Katalog & Keranjang',
    screens: ['home', 'detail', 'cart'],
  },
  {
    title: '03. Pembayaran',
    screens: ['payment', 'add-card', 'success'],
  },
  {
    title: '04. Pelacakan & Pesanan',
    screens: ['track', 'chat', 'call', 'orders'],
  },
];

export default function App() {
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('preview');
  const [screen, setScreen] = useState<ScreenId>('home');
  const [selectedPhpPath, setSelectedPhpPath] = useState<string>('php/views/home.php');

  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[3]);
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [address, setAddress] = useState('JLN. SAMRATAULANGI III, KOTA KUPANG');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'visa' | 'mastercard' | 'paypal'>('mastercard');
  const [savedCardLast3, setSavedCardLast3] = useState<string | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const handleQuickAdd = (product: Product) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.id === product.id && c.size === '15');
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          subtitle: product.subtitle,
          price: product.price,
          size: '15',
          qty: 1,
          image: product.image,
        },
      ];
    });
    showToast(`${product.name} ditambahkan ke keranjang`);
  };

  const handleAddDetailToCart = (product: Product, size: '5' | '15' | '20', qty: number) => {
    setCart((prev) => [
      ...prev,
      {
        id: product.id,
        name: product.name,
        subtitle: product.subtitle,
        price: product.price,
        size,
        qty,
        image: product.image,
      },
    ]);
    showToast(`${qty}x ${product.name} (${size}") ditambahkan`);
  };

  const handleUpdateCartQty = (index: number, delta: number) => {
    setCart((prev) => {
      const next = [...prev];
      const item = next[index];
      if (!item) return prev;
      const newQty = item.qty + delta;
      if (newQty <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...item, qty: newQty };
      }
      return next;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    const total = cart.reduce((s, item) => s + item.price * item.qty, 0);
    const totalQty = cart.reduce((s, item) => s + item.qty, 0);
    const newOrder: OrderRecord = {
      id: `#${Math.floor(162440 + Math.random() * 500)}`,
      category: 'Food',
      status: 'Ongoing',
      title: cart[0].name,
      price: total,
      date: '01 DEC, 17:40',
      itemsLabel: `${totalQty} Items`,
      image: cart[0].image,
    };
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleCancelOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: 'Canceled' } : o)),
    );
    showToast(`Pesanan ${id} dibatalkan`);
  };

  const handleReorder = (order: OrderRecord) => {
    const matched =
      PRODUCTS.find((p) => order.title.toLowerCase().includes(p.name.toLowerCase().split(' ').pop() || '')) ||
      PRODUCTS[0];
    handleQuickAdd(matched);
  };

  const handleSendMessage = (text: string) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'me',
      time: timeStr,
      text,
    };
    setMessages((prev) => [...prev, msg]);
    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          sender: 'courier',
          time: timeStr,
          text: 'Siap, saya sudah dekat lokasi pengantaran!',
        },
      ]);
    }, 900);
  };

  const mobileState: MobileAppState = {
    screen,
    setScreen,
    selectedProduct,
    setSelectedProduct,
    cart,
    onQuickAdd: handleQuickAdd,
    onAddDetailToCart: handleAddDetailToCart,
    onUpdateCartQty: handleUpdateCartQty,
    onRemoveCartItem: handleRemoveCartItem,
    address,
    setAddress,
    paymentMethod,
    setPaymentMethod,
    savedCardLast3,
    onSaveCard: (last3) => setSavedCardLast3(last3),
    orders,
    onPlaceOrder: handlePlaceOrder,
    onCancelOrder: handleCancelOrder,
    onReorder: handleReorder,
    messages,
    onSendMessage: handleSendMessage,
  };

  const activeMeta = SCREEN_META[screen];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#121223] flex flex-col">
      {/* Top Bar Contract: 3 zones separated cleanly */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#ECEEF2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              setWorkspaceMode('preview');
              setScreen('home');
            }}
            className="text-lg font-extrabold tracking-tight text-[#121223] whitespace-nowrap shrink-0 cursor-pointer"
          >
            goo <span className="text-[#FF7622]">basreng</span>
          </button>

          <nav className="flex items-center gap-6 text-sm font-semibold text-[#646982]">
            <button
              type="button"
              onClick={() => setWorkspaceMode('preview')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                workspaceMode === 'preview'
                  ? 'text-[#121223] border-[#FF7622]'
                  : 'border-transparent hover:text-[#121223]'
              }`}
            >
              Pratinjau Interaktif
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceMode('gallery')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                workspaceMode === 'gallery'
                  ? 'text-[#121223] border-[#FF7622]'
                  : 'border-transparent hover:text-[#121223]'
              }`}
            >
              Semua Layar
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceMode('code')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                workspaceMode === 'code'
                  ? 'text-[#121223] border-[#FF7622]'
                  : 'border-transparent hover:text-[#121223]'
              }`}
            >
              Kode PHP &amp; CSS
            </button>
          </nav>

          <div className="hidden sm:flex items-center shrink-0">
            <button
              type="button"
              onClick={() =>
                downloadPhpZip(
                  PHP_FILES.map((f) => ({ name: f.path, content: f.content })),
                  'goo-basreng-php-css.zip',
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#121223] text-white text-xs font-bold hover:bg-[#252538] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#FF7622]" />
              Unduh PHP &amp; CSS
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {workspaceMode === 'preview' && (
          <div className="max-w-6xl mx-auto px-0 sm:px-6 py-0 sm:py-8">
            <div className="grid grid-cols-1 lg:grid-cols-[400px_minmax(0,1fr)] gap-8 items-start">
              {/* Mobile Device Preview Stage */}
              <div className="flex justify-center">
                <div className="w-full sm:w-[390px] min-h-[calc(100vh-56px)] sm:min-h-[780px] sm:h-[780px] bg-white sm:rounded-[34px] sm:border sm:border-[#E2E6EE] sm:shadow-[0_24px_60px_rgba(18,18,35,0.12)] overflow-y-auto relative flex flex-col">
                  <MobileScreenRenderer state={mobileState} />

                  {toastMessage && (
                    <div className="absolute bottom-4 left-4 right-4 z-50 bg-[#121223] text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg text-center">
                      {toastMessage}
                    </div>
                  )}
                </div>
              </div>

              {/* Desktop Component & Screen Navigator */}
              <aside className="hidden lg:block space-y-6">
                <div className="bg-white rounded-2xl border border-[#ECEEF2] p-6">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#ECEEF2]">
                    <div>
                      <p className="text-xs font-semibold text-[#FF7622] mb-1">
                        {activeMeta.group}
                      </p>
                      <h1 className="text-xl font-extrabold text-[#121223]">
                        {activeMeta.label}
                      </h1>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPhpPath(activeMeta.phpFile);
                        setWorkspaceMode('code');
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#ECEEF2] text-xs font-bold text-[#121223] hover:bg-[#F0F5FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Code2 className="w-4 h-4 text-[#FF7622]" />
                      Lihat PHP &amp; CSS
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 text-xs">
                    <div>
                      <span className="text-[#646982] block mb-1">Template PHP</span>
                      <code className="font-mono font-semibold text-[#121223]">
                        {activeMeta.phpFile}
                      </code>
                    </div>
                    <div>
                      <span className="text-[#646982] block mb-1">Komponen CSS</span>
                      <code className="font-mono font-semibold text-[#121223]">
                        {activeMeta.cssClasses.join(', ')}
                      </code>
                    </div>
                  </div>
                </div>

                {/* All 17 Screens Switcher */}
                <div className="bg-white rounded-2xl border border-[#ECEEF2] p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-[#121223] flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-[#FF7622]" />
                      Navigasi Komponen Layar Figma (17 Layar)
                    </h2>
                    <button
                      type="button"
                      onClick={() => setWorkspaceMode('gallery')}
                      className="text-xs font-semibold text-[#FF7622] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Buka Galeri</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {SCREEN_GROUPS.map((group) => (
                      <div key={group.title}>
                        <h3 className="text-xs font-bold text-[#646982] mb-2">
                          {group.title}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {group.screens.map((sid) => {
                            const meta = SCREEN_META[sid];
                            const isActive = sid === screen;
                            return (
                              <button
                                key={sid}
                                type="button"
                                onClick={() => setScreen(sid)}
                                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                                  isActive
                                    ? 'bg-[#FF7622] text-white'
                                    : 'bg-[#F0F5FA] text-[#32343E] hover:bg-[#FFE5D3] hover:text-[#121223]'
                                }`}
                              >
                                {meta.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}

        {workspaceMode === 'gallery' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-extrabold text-[#121223] flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#FF7622]" />
                  Semua Layar Antarmuka Goo Basreng
                </h1>
                <p className="text-sm text-[#646982] mt-1">
                  Pilih salah satu layar untuk menguji alur interaksi langsung atau melihat file PHP &amp; CSS-nya.
                </p>
              </div>
            </div>

            {SCREEN_GROUPS.map((group) => (
              <section key={group.title} className="space-y-4">
                <h2 className="text-sm font-bold text-[#181C2E] border-b border-[#ECEEF2] pb-2">
                  {group.title}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {group.screens.map((sid) => {
                    const meta = SCREEN_META[sid];
                    return (
                      <div
                        key={sid}
                        className="bg-white rounded-2xl border border-[#ECEEF2] p-4 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
                      >
                        <div>
                          <div className="text-xs font-semibold text-[#FF7622] mb-1">
                            {meta.phpFile}
                          </div>
                          <h3 className="text-base font-bold text-[#121223]">
                            {meta.label}
                          </h3>
                          <p className="text-xs text-[#646982] mt-1.5 font-mono">
                            {meta.cssClasses.join(' · ')}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 pt-2 border-t border-[#ECEEF2]">
                          <button
                            type="button"
                            onClick={() => {
                              setScreen(sid);
                              setWorkspaceMode('preview');
                            }}
                            className="flex-1 py-2 px-3 rounded-lg bg-[#FF7622] text-white text-xs font-bold hover:bg-[#EA6412] transition-colors cursor-pointer"
                          >
                            Buka Pratinjau
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedPhpPath(meta.phpFile);
                              setWorkspaceMode('code');
                            }}
                            className="py-2 px-3 rounded-lg bg-[#F0F5FA] text-[#121223] text-xs font-bold hover:bg-[#ECEEF2] transition-colors cursor-pointer"
                          >
                            PHP
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {workspaceMode === 'code' && (
          <PhpCodeViewer
            selectedPath={selectedPhpPath}
            onSelectPath={setSelectedPhpPath}
          />
        )}
      </main>
    </div>
  );
}
