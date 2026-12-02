import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  Flame,
  Heart,
  MapPin,
  Menu,
  Mic,
  MicOff,
  Minus,
  MoreHorizontal,
  Phone,
  PhoneOff,
  Plus,
  Search,
  Send,
  ShoppingBag,
  Smile,
  Star,
  Truck,
  Volume2,
  X,
} from 'lucide-react';
import {
  CartItem,
  ChatMessage,
  IMAGES,
  OrderRecord,
  PRODUCTS,
  Product,
  ScreenId,
  formatRupiah,
} from '../data/storeData';
import {
  GooBasrengLogo,
  LocationMapIllustration,
  MastercardGraphic,
  SuccessWalletIllustration,
  TrackMapSvg,
} from './GooIllustrations';

export interface MobileAppState {
  screen: ScreenId;
  setScreen: (s: ScreenId) => void;
  selectedProduct: Product;
  setSelectedProduct: (p: Product) => void;
  cart: CartItem[];
  onQuickAdd: (p: Product) => void;
  onAddDetailToCart: (p: Product, size: '5' | '15' | '20', qty: number) => void;
  onUpdateCartQty: (index: number, delta: number) => void;
  onRemoveCartItem: (index: number) => void;
  address: string;
  setAddress: (addr: string) => void;
  paymentMethod: 'cash' | 'visa' | 'mastercard' | 'paypal';
  setPaymentMethod: (m: 'cash' | 'visa' | 'mastercard' | 'paypal') => void;
  savedCardLast3: string | null;
  onSaveCard: (last3: string) => void;
  orders: OrderRecord[];
  onPlaceOrder: () => void;
  onCancelOrder: (id: string) => void;
  onReorder: (order: OrderRecord) => void;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
}

function AuthBackdropDecoration() {
  return (
    <>
      <svg
        className="absolute -top-6 -left-6 w-40 h-40 opacity-15 pointer-events-none"
        viewBox="0 0 160 160"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={i}
            x1="10"
            y1="10"
            x2={10 + Math.cos((i * Math.PI) / 18) * 140}
            y2={10 + Math.sin((i * Math.PI) / 18) * 140}
            stroke="#FFFFFF"
            strokeWidth="3"
          />
        ))}
      </svg>
      <svg
        className="absolute top-0 right-0 w-32 h-32 opacity-25 pointer-events-none"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M25 0C30 45 75 85 120 90"
          stroke="#FF7622"
          strokeWidth="2.5"
          strokeDasharray="7 7"
        />
      </svg>
    </>
  );
}

export function MobileScreenRenderer({ state }: { state: MobileAppState }) {
  const {
    screen,
    setScreen,
    selectedProduct,
    setSelectedProduct,
    cart,
    onQuickAdd,
    onAddDetailToCart,
    onUpdateCartQty,
    onRemoveCartItem,
    address,
    setAddress,
    paymentMethod,
    setPaymentMethod,
    savedCardLast3,
    onSaveCard,
    orders,
    onPlaceOrder,
    onCancelOrder,
    onReorder,
    messages,
    onSendMessage,
  } = state;

  // Local interactive states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCat, setActiveCat] = useState<'all' | 'pedas' | 'manis'>('all');
  const [detailSize, setDetailSize] = useState<'5' | '15' | '20'>('15');
  const [detailQty, setDetailQty] = useState(2);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [otp, setOtp] = useState(['2', '0', '1', '5']);
  const [editingCart, setEditingCart] = useState(true);
  const [editingAddress, setEditingAddress] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [ordersTab, setOrdersTab] = useState<'ongoing' | 'history'>('history');
  const [ratedOrders, setRatedOrders] = useState<Record<string, number>>({});
  const [ratingModalOrder, setRatingModalOrder] = useState<string | null>(null);
  const [chatDraft, setChatDraft] = useState('');
  const [callMuted, setCallMuted] = useState(false);
  const [callSpeaker, setCallSpeaker] = useState(false);
  const [callSeconds, setCallSeconds] = useState(0);
  const [cardHolder, setCardHolder] = useState('Vishal Khadok');
  const [cardNumber, setCardNumber] = useState('2134 5542 8890 0436');
  const [cardExpiry, setCardExpiry] = useState('08/2028');
  const [cardCvc, setCardCvc] = useState('429');
  const [locationMenuOpen, setLocationMenuOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  useEffect(() => {
    if (screen !== 'call') {
      setCallSeconds(0);
      return;
    }
    const timer = window.setInterval(() => {
      setCallSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screen]);

  const openDetail = (product: Product) => {
    setSelectedProduct(product);
    setDetailQty(2);
    setDetailSize('15');
    setScreen('detail');
  };

  // 1. SPLASH SCREEN
  if (screen === 'splash') {
    return (
      <div
        className="gb-screen justify-center items-center px-6 py-10 cursor-pointer"
        onClick={() => setScreen('onboarding')}
      >
        <GooBasrengLogo width={240} />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setScreen('onboarding');
          }}
          className="mt-10 text-xs font-semibold text-[#646982] hover:text-[#FF7622] transition-colors cursor-pointer"
        >
          Tap anywhere to continue
        </button>
      </div>
    );
  }

  // 2. ONBOARDING SCREEN
  if (screen === 'onboarding') {
    return (
      <div className="gb-screen justify-between px-6 py-12">
        <div className="mt-10">
          <GooBasrengLogo width={230} />
        </div>
        <div className="text-center px-2">
          <h2 className="text-2xl font-extrabold text-[#32343E] mb-3">
            All your favorites
          </h2>
          <p className="text-sm leading-relaxed text-[#646982]">
            Get all your loved foods in one place, you just place the order we do the rest
          </p>
        </div>
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setScreen('login')}
            className="gb-btn-primary"
          >
            NEXT
          </button>
          <button
            type="button"
            onClick={() => setScreen('home')}
            className="w-full py-2.5 text-sm font-semibold text-[#646982] hover:text-[#121223] transition-colors cursor-pointer"
          >
            Skip
          </button>
        </div>
      </div>
    );
  }

  // 3. LOG IN SCREEN
  if (screen === 'login') {
    return (
      <div className="gb-screen">
        <div className="gb-auth-header">
          <AuthBackdropDecoration />
          <h2 className="text-[28px] font-extrabold mt-6 mb-1.5">Log In</h2>
          <p className="text-sm text-white/75">
            Please sign in to your existing account
          </p>
        </div>

        <div className="gb-auth-sheet">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setScreen('location');
            }}
            className="space-y-4"
          >
            <div>
              <label className="gb-field-label" htmlFor="gb-login-email">
                Email
              </label>
              <input
                id="gb-login-email"
                type="email"
                defaultValue="example@gmail.com"
                className="gb-field-input"
                required
              />
            </div>

            <div>
              <label className="gb-field-label" htmlFor="gb-login-pass">
                Password
              </label>
              <div className="relative">
                <input
                  id="gb-login-pass"
                  type={showPassword ? 'text' : 'password'}
                  defaultValue="123456789"
                  className="gb-field-input pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-[#A0A5BA] hover:text-[#121223] cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 pb-2">
              <label className="flex items-center gap-2 text-xs text-[#646982] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-[#FF7622] rounded"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => setScreen('forgot')}
                className="text-xs font-semibold text-[#FF7622] hover:underline cursor-pointer"
              >
                Forgot Password
              </button>
            </div>

            <button type="submit" className="gb-btn-primary">
              LOG IN
            </button>
          </form>

          <p className="text-center text-sm text-[#646982] mt-6">
            Don’t have an account?{' '}
            <button
              type="button"
              onClick={() => setScreen('signup')}
              className="font-bold text-[#FF7622] hover:underline cursor-pointer"
            >
              SIGN UP
            </button>
          </p>

          <p className="text-center text-xs text-[#646982] my-5">Or</p>

          <div className="flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => setScreen('location')}
              className="w-12 h-12 rounded-full bg-[#395998] text-white font-bold text-lg flex items-center justify-center hover:opacity-90 cursor-pointer"
              aria-label="Sign in with Facebook"
            >
              f
            </button>
            <button
              type="button"
              onClick={() => setScreen('location')}
              className="w-12 h-12 rounded-full bg-[#169CE8] text-white font-bold text-base flex items-center justify-center hover:opacity-90 cursor-pointer"
              aria-label="Sign in with Twitter"
            >
              𝕏
            </button>
            <button
              type="button"
              onClick={() => setScreen('location')}
              className="w-12 h-12 rounded-full bg-[#1B1F2F] text-white font-bold text-base flex items-center justify-center hover:opacity-90 cursor-pointer"
              aria-label="Sign in with Apple"
            >
              
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. SIGN UP SCREEN
  if (screen === 'signup') {
    return (
      <div className="gb-screen">
        <div className="gb-auth-header">
          <AuthBackdropDecoration />
          <div className="flex justify-start">
            <button
              type="button"
              onClick={() => setScreen('login')}
              className="gb-icon-circle gb-icon-circle--white"
              aria-label="Back to Log In"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <h2 className="text-[28px] font-extrabold mt-2 mb-1">Sign Up</h2>
          <p className="text-sm text-white/75">Please sign up to get started</p>
        </div>

        <div className="gb-auth-sheet">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setScreen('verify');
            }}
            className="space-y-4"
          >
            <div>
              <label className="gb-field-label" htmlFor="gb-su-name">
                Name
              </label>
              <input
                id="gb-su-name"
                type="text"
                placeholder="John doe"
                className="gb-field-input"
                required
              />
            </div>
            <div>
              <label className="gb-field-label" htmlFor="gb-su-email">
                Email
              </label>
              <input
                id="gb-su-email"
                type="email"
                placeholder="example@gmail.com"
                className="gb-field-input"
                required
              />
            </div>
            <div>
              <label className="gb-field-label" htmlFor="gb-su-pass">
                Password
              </label>
              <input
                id="gb-su-pass"
                type="password"
                placeholder="••••••••••"
                className="gb-field-input"
                required
              />
            </div>
            <div>
              <label className="gb-field-label" htmlFor="gb-su-repass">
                Re-type Password
              </label>
              <input
                id="gb-su-repass"
                type="password"
                placeholder="••••••••••"
                className="gb-field-input"
                required
              />
            </div>
            <div className="pt-2">
              <button type="submit" className="gb-btn-primary">
                SIGN UP
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // 5. FORGOT PASSWORD SCREEN
  if (screen === 'forgot') {
    return (
      <div className="gb-screen">
        <div className="gb-auth-header">
          <AuthBackdropDecoration />
          <div className="flex justify-start">
            <button
              type="button"
              onClick={() => setScreen('login')}
              className="gb-icon-circle gb-icon-circle--white"
              aria-label="Back to Log In"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <h2 className="text-[26px] font-extrabold mt-2 mb-1">Forgot Password</h2>
          <p className="text-sm text-white/75">Please sign in to your existing account</p>
        </div>

        <div className="gb-auth-sheet justify-between">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setScreen('verify');
            }}
            className="space-y-5"
          >
            <div>
              <label className="gb-field-label" htmlFor="gb-fp-email">
                Email
              </label>
              <input
                id="gb-fp-email"
                type="email"
                defaultValue="example@gmail.com"
                className="gb-field-input"
                required
              />
            </div>
            <button type="submit" className="gb-btn-primary">
              SEND CODE
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 6. VERIFICATION OTP SCREEN
  if (screen === 'verify') {
    const pushDigit = (digit: string) => {
      const idx = otp.findIndex((d) => d === '');
      const target = idx === -1 ? 3 : idx;
      const next = [...otp];
      next[target] = digit;
      setOtp(next);
    };
    const popDigit = () => {
      const next = [...otp];
      for (let i = 3; i >= 0; i--) {
        if (next[i] !== '') {
          next[i] = '';
          break;
        }
      }
      setOtp(next);
    };

    return (
      <div className="gb-screen">
        <div className="gb-auth-header">
          <AuthBackdropDecoration />
          <div className="flex justify-start">
            <button
              type="button"
              onClick={() => setScreen('login')}
              className="gb-icon-circle gb-icon-circle--white"
              aria-label="Back"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <h2 className="text-[28px] font-extrabold mt-2 mb-1">Verification</h2>
          <p className="text-xs text-white/75">
            We have sent a code to your email
            <br />
            <strong className="text-white text-sm">example@gmail.com</strong>
          </p>
        </div>

        <div className="gb-auth-sheet pb-4">
          <div className="flex items-center justify-between mb-3">
            <span className="gb-field-label m-0">Code</span>
            <button
              type="button"
              onClick={() => setOtp(['2', '0', '1', '5'])}
              className="text-xs text-[#32343E] cursor-pointer"
            >
              <span className="underline font-semibold">Resend</span> in.50sec
            </button>
          </div>

          <div className="grid grid-cols-4 gap-3 mb-6">
            {otp.map((digit, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => {
                  const next = [...otp];
                  next[i] = e.target.value.slice(-1);
                  setOtp(next);
                }}
                className="h-14 rounded-xl bg-[#F0F5FA] text-center text-lg font-extrabold text-[#121223] border border-transparent focus:border-[#FF7622] outline-none gb-tabular"
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setScreen('location')}
            className="gb-btn-primary mb-5"
          >
            VERIFY
          </button>

          {/* Interactive Keypad matching Page 4 */}
          <div className="mt-auto bg-[#D1D5DB]/60 -mx-[22px] -mb-4 p-2.5 grid grid-cols-3 gap-1.5 rounded-t-2xl">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => pushDigit(n)}
                className="h-11 rounded-lg bg-white text-[#121223] font-semibold text-base shadow-xs hover:bg-[#F8FAFC] active:scale-95 transition-transform cursor-pointer"
              >
                {n}
              </button>
            ))}
            <div />
            <button
              type="button"
              onClick={() => pushDigit('0')}
              className="h-11 rounded-lg bg-white text-[#121223] font-semibold text-base shadow-xs hover:bg-[#F8FAFC] active:scale-95 transition-transform cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              onClick={popDigit}
              className="h-11 rounded-lg bg-transparent text-[#121223] font-semibold text-sm flex items-center justify-center hover:bg-white/50 cursor-pointer"
              aria-label="Backspace"
            >
              ⌫
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 7. ACCESS LOCATION SCREEN
  if (screen === 'location') {
    return (
      <div className="gb-screen justify-center items-center px-6 py-10 text-center">
        <div className="mb-10">
          <LocationMapIllustration />
        </div>
        <button
          type="button"
          onClick={() => setScreen('home')}
          className="gb-btn-primary mb-5"
        >
          <span>ACCESS LOCATION</span>
          <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
            <MapPin className="w-4 h-4" />
          </span>
        </button>
        <p className="text-xs leading-relaxed text-[#646982] tracking-wide max-w-[260px]">
          GOO BASRENG WILL ACCESS YOUR LOCATION ONLY WHILE USING THE APP
        </p>
      </div>
    );
  }

  // 8. HOME CATALOG SCREEN
  if (screen === 'home') {
    const filteredProducts = PRODUCTS.filter((p) => {
      const matchesCat = activeCat === 'all' || p.category === activeCat;
      const matchesSearch =
        searchQuery.trim() === '' ||
        `${p.name} ${p.subtitle} ${p.tag}`
          .toLowerCase()
          .includes(searchQuery.trim().toLowerCase());
      return matchesCat && matchesSearch;
    });

    return (
      <div className="gb-screen">
        {/* Top Bar */}
        <header className="gb-topbar relative">
          <div className="gb-topbar-left">
            <button
              type="button"
              onClick={() => setScreen('orders')}
              className="gb-icon-circle"
              aria-label="My Orders"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="gb-deliver-label">DELIVER TO</div>
              <button
                type="button"
                onClick={() => setLocationMenuOpen((v) => !v)}
                className="gb-deliver-place"
              >
                <span>HALAL LAB OFFICE</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#121223]" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setScreen('cart')}
            className="gb-cart-btn"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="gb-cart-badge">{cartCount}</span>
          </button>

          {locationMenuOpen && (
            <div className="absolute left-5 top-16 z-30 w-64 rounded-2xl bg-white border border-[#ECEEF2] shadow-lg p-3 space-y-1">
              {[
                'HALAL LAB OFFICE',
                'JLN. SAMRATAULANGI III, KUPANG',
                'KAMPUS UNDANA, KUPANG',
              ].map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    setAddress(loc);
                    setLocationMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-[#181C2E] hover:bg-[#F0F5FA] cursor-pointer"
                >
                  {loc}
                </button>
              ))}
            </div>
          )}
        </header>

        {/* Greeting */}
        <div className="px-5 pt-1 pb-3.5">
          <h2 className="text-[16px] font-bold text-[#181C2E]">
            Hey halal, Good Afternoon
          </h2>
        </div>

        {/* Search Input */}
        <div className="px-5 mb-5">
          <div className="gb-search-box">
            <Menu className="w-4 h-4 text-[#646982] shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search basreng flavors..."
              className="gb-search-input"
            />
            <Search className="w-4 h-4 text-[#646982] shrink-0" />
          </div>
        </div>

        {/* All Categories */}
        <div className="flex items-center justify-between px-5 mb-2.5">
          <h3 className="gb-serif text-[19px] font-semibold text-[#181C2E]">
            all Categories
          </h3>
          <button
            type="button"
            onClick={() => setActiveCat('all')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#32343E] hover:text-[#FF7622] cursor-pointer"
          >
            <span>see all</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="gb-cat-scroll mb-3">
          <button
            type="button"
            onClick={() => setActiveCat('all')}
            className={`gb-cat-pill ${activeCat === 'all' ? 'gb-cat-pill--active' : ''}`}
          >
            <span className="gb-cat-thumb">
              <Flame className="w-4 h-4 text-[#FF7622]" />
            </span>
            <span>All</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveCat('pedas')}
            className={`gb-cat-pill ${activeCat === 'pedas' ? 'gb-cat-pill--active' : ''}`}
          >
            <span className="gb-cat-thumb">
              <img
                src={IMAGES.original}
                alt="basreng pedas"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </span>
            <span>basreng pedas</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveCat('manis')}
            className={`gb-cat-pill ${activeCat === 'manis' ? 'gb-cat-pill--active' : ''}`}
          >
            <span className="gb-cat-thumb">
              <img
                src={IMAGES.karamel}
                alt="basreng manis"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </span>
            <span>basreng manis</span>
          </button>
        </div>

        {/* Open Categories Product Grid */}
        <div className="flex items-center justify-between px-5 mb-3">
          <h3 className="gb-serif text-[19px] font-semibold text-[#181C2E]">
            Open Categories
          </h3>
          <button
            type="button"
            onClick={() => {
              setActiveCat('all');
              setSearchQuery('');
            }}
            className="text-xs font-semibold text-[#32343E] hover:text-[#FF7622] cursor-pointer"
          >
            see all
          </button>
        </div>

        <div className="gb-product-grid">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => openDetail(product)}
              className="gb-product-card"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openDetail(product);
                }
              }}
            >
              <div className="gb-product-media">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="gb-product-title">{product.name}</h4>
              <p className="gb-product-sub">{product.subtitle}</p>
              <div className="gb-product-footer">
                <span className="gb-product-price">
                  {formatRupiah(product.price)}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuickAdd(product);
                  }}
                  className="gb-add-btn"
                  aria-label={`Tambah ${product.name}`}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 9. PRODUCT DETAIL SCREEN
  if (screen === 'detail') {
    const isFav = !!favorites[selectedProduct.id];
    const sizeMultiplier = detailSize === '20' ? 1.5 : detailSize === '5' ? 0.8 : 1;
    const unitPrice = Math.round(selectedProduct.price * sizeMultiplier);
    const total = unitPrice * detailQty;

    return (
      <div className="gb-screen">
        <header className="gb-topbar">
          <div className="gb-topbar-left">
            <button
              type="button"
              onClick={() => setScreen('home')}
              className="gb-icon-circle"
              aria-label="Kembali ke Home"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="gb-serif text-[19px] font-semibold">Detail</span>
          </div>
          <button
            type="button"
            onClick={() => setScreen('cart')}
            className="gb-cart-btn"
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="gb-cart-badge">{cartCount}</span>
          </button>
        </header>

        {/* Warm Amber Showcase */}
        <div className="gb-detail-showcase">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.detailTitle}
            className="w-[82%] h-[86%] object-contain drop-shadow-md"
            referrerPolicy="no-referrer"
          />
          <button
            type="button"
            onClick={() =>
              setFavorites((prev) => ({
                ...prev,
                [selectedProduct.id]: !prev[selectedProduct.id],
              }))
            }
            className="absolute right-3.5 bottom-3.5 w-10 h-10 rounded-full bg-white/85 flex items-center justify-center shadow-sm cursor-pointer"
            aria-label="Toggle Favorite"
          >
            <Heart
              className={`w-5 h-5 ${
                isFav ? 'fill-[#FF7622] text-[#FF7622]' : 'text-[#FF7622]'
              }`}
            />
          </button>
        </div>

        {/* Info & Size */}
        <div className="px-5 pb-5">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#ECEEF2] text-xs font-medium text-[#32343E] mb-2.5">
            {selectedProduct.tag}
          </span>
          <h2 className="gb-serif text-[25px] font-bold text-[#181C2E] leading-tight">
            {selectedProduct.detailTitle}
          </h2>
          <p className="gb-serif text-xs text-[#646982] mt-1 mb-4">
            {selectedProduct.subtitle}
          </p>

          <div className="flex items-center gap-6 text-xs font-semibold text-[#181C2E] mb-5">
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-4 h-4 text-[#FF7622]" />
              {selectedProduct.rating}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#FF7622]" />
              {selectedProduct.eta}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#FF7622]" />
              {selectedProduct.delivery}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="gb-serif text-sm text-[#181C2E]">Size:</span>
            {(['5', '15', '20'] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setDetailSize(sz)}
                className={`gb-size-btn ${detailSize === sz ? 'gb-size-btn--active' : ''}`}
              >
                {sz}”
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Sheet */}
        <div className="gb-bottom-sheet">
          <div className="gb-sheet-handle" />
          <div className="flex items-center justify-between mb-5">
            <span className="text-[26px] font-extrabold text-[#121223] gb-tabular">
              {formatRupiah(total)}
            </span>
            <div className="gb-qty-pill">
              <button
                type="button"
                onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                className="gb-qty-btn"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-bold text-sm gb-tabular min-w-[16px] text-center">
                {detailQty}
              </span>
              <button
                type="button"
                onClick={() => setDetailQty((q) => q + 1)}
                className="gb-qty-btn"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddDetailToCart(
                { ...selectedProduct, price: unitPrice },
                detailSize,
                detailQty,
              );
              setScreen('cart');
            }}
            className="gb-btn-primary"
          >
            ADD to CART
          </button>
        </div>
      </div>
    );
  }

  // 10. CART SCREEN (DARK NAVY)
  if (screen === 'cart') {
    const subtotal = cartTotal;
    const deliveryFee = 0;

    return (
      <div className="gb-screen gb-screen--dark">
        <header className="gb-topbar">
          <div className="gb-topbar-left">
            <button
              type="button"
              onClick={() => setScreen('home')}
              className="gb-icon-circle gb-icon-circle--dark"
              aria-label="Back to Home"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-[17px] font-semibold text-white">Cart</span>
          </div>
          <button
            type="button"
            onClick={() => setEditingCart((v) => !v)}
            className="text-xs font-bold text-[#059C6A] underline cursor-pointer"
          >
            {editingCart ? 'DONE' : 'EDIT ITEMS'}
          </button>
        </header>

        <div className="flex-1 px-5 py-2 space-y-4 overflow-y-auto">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-white/60 text-sm">
              Keranjang belanja masih kosong.
              <button
                type="button"
                onClick={() => setScreen('home')}
                className="block mx-auto mt-3 text-[#FF7622] font-bold underline cursor-pointer"
              >
                Lihat Menu Basreng
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={`${item.id}-${item.size}-${idx}`} className="flex gap-3.5 items-center">
                <div className="w-24 h-24 rounded-2xl bg-[#252538] overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="gb-serif text-[16px] font-semibold text-white truncate">
                        {item.name}
                      </h3>
                      <p className="text-[11px] text-white/65 truncate">
                        {item.subtitle}
                      </p>
                    </div>
                    {editingCart && (
                      <button
                        type="button"
                        onClick={() => onRemoveCartItem(idx)}
                        className="w-6 h-6 rounded-full bg-[#E04444] text-white flex items-center justify-center shrink-0 cursor-pointer"
                        aria-label={`Hapus ${item.name}`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm font-bold text-white/60">
                      {item.size}”
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onUpdateCartQty(idx, -1)}
                        className="w-6 h-6 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
                        aria-label="Kurangi"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold text-white gb-tabular min-w-[14px] text-center">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateCartQty(idx, 1)}
                        className="w-6 h-6 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
                        aria-label="Tambah"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Light Checkout Sheet */}
        <div className="bg-[#F0F5FA] text-[#181C2E] rounded-t-[26px] px-5 pt-5 pb-6 mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="gb-serif text-[11px] font-semibold tracking-wide text-[#646982]">
              DELIVERY ADDRESS
            </span>
            <button
              type="button"
              onClick={() => setEditingAddress((v) => !v)}
              className="text-xs font-bold text-[#FF7622] hover:underline cursor-pointer"
            >
              {editingAddress ? 'SAVE' : 'EDIT'}
            </button>
          </div>

          {editingAddress ? (
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="gb-field-input bg-white h-11 text-xs font-semibold mb-4"
            />
          ) : (
            <div className="bg-white rounded-xl px-4 py-3 text-xs font-bold text-[#646982] mb-4 truncate">
              {address}
            </div>
          )}

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-baseline gap-2">
              <span className="text-xs font-semibold text-[#646982]">TOTAL :</span>
              <span className="text-[26px] font-extrabold text-[#121223] gb-tabular">
                {formatRupiah(subtotal + deliveryFee)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowBreakdown((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF7622] cursor-pointer"
            >
              <span>Breakdown</span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showBreakdown ? 'rotate-90' : ''}`} />
            </button>
          </div>

          {showBreakdown && (
            <div className="bg-white rounded-xl p-3 mb-4 text-xs text-[#646982] space-y-1.5">
              <div className="flex justify-between">
                <span>Subtotal ({cartCount} item)</span>
                <span className="font-semibold text-[#181C2E] gb-tabular">{formatRupiah(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Ongkos Kirim</span>
                <span className="font-semibold text-[#059C6A]">Gratis</span>
              </div>
            </div>
          )}

          <button
            type="button"
            disabled={cart.length === 0}
            onClick={() => setScreen('payment')}
            className="gb-btn-primary disabled:opacity-50"
          >
            Place Order
          </button>
        </div>
      </div>
    );
  }

  // 11. PAYMENT SCREEN
  if (screen === 'payment') {
    const methods: Array<{ id: 'cash' | 'visa' | 'mastercard' | 'paypal'; label: string }> = [
      { id: 'cash', label: 'Cash' },
      { id: 'visa', label: 'Visa' },
      { id: 'mastercard', label: 'Mastercard' },
      { id: 'paypal', label: 'PayPal' },
    ];

    return (
      <div className="gb-screen">
        <header className="gb-topbar">
          <div className="gb-topbar-left">
            <button
              type="button"
              onClick={() => setScreen('cart')}
              className="gb-icon-circle"
              aria-label="Back to Cart"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-[17px] font-bold">Payment</span>
          </div>
        </header>

        {/* Horizontal Payment Methods */}
        <div className="flex gap-3 px-5 pt-2 pb-5 overflow-x-auto">
          {methods.map((m) => {
            const active = paymentMethod === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setPaymentMethod(m.id)}
                className={`gb-pay-tile ${active ? 'gb-pay-tile--active' : ''}`}
              >
                <div className="gb-pay-box">
                  {active && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#FF7622] text-white flex items-center justify-center border-2 border-white">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                  {m.id === 'cash' && (
                    <span className="text-xs font-extrabold text-[#FF7622]">Rp</span>
                  )}
                  {m.id === 'visa' && (
                    <span className="text-sm font-black italic text-[#1A1F71]">VISA</span>
                  )}
                  {m.id === 'mastercard' && (
                    <span className="inline-flex items-center">
                      <span className="w-4 h-4 rounded-full bg-[#EB001B]" />
                      <span className="w-4 h-4 rounded-full bg-[#F79E1B] -ml-1.5 opacity-90" />
                    </span>
                  )}
                  {m.id === 'paypal' && (
                    <span className="text-sm font-black italic text-[#003087]">P</span>
                  )}
                </div>
                <span className="text-xs font-medium text-[#32343E]">{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Card State */}
        <div className="px-5 flex-1">
          {paymentMethod === 'mastercard' && !savedCardLast3 ? (
            <div className="bg-[#F7F8FA] rounded-2xl p-6 text-center mb-4">
              <div className="flex justify-center mb-4">
                <MastercardGraphic />
              </div>
              <h3 className="text-sm font-extrabold text-[#181C2E] mb-1">
                No master card added
              </h3>
              <p className="text-xs text-[#646982] leading-relaxed max-w-[220px] mx-auto">
                You can add a mastercard and save it for later
              </p>
            </div>
          ) : (
            <div className="bg-[#F0F5FA] rounded-2xl p-4 mb-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-[#181C2E] capitalize">
                  {paymentMethod === 'mastercard' ? 'Master Card' : paymentMethod}
                </div>
                <div className="text-xs text-[#646982] mt-1 gb-tabular">
                  {paymentMethod === 'cash'
                    ? 'Bayar tunai saat kurir tiba'
                    : `•••••••••••• ${savedCardLast3 || '436'}`}
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-[#181C2E]" />
            </div>
          )}

          <button
            type="button"
            onClick={() => setScreen('add-card')}
            className="gb-btn-outline border-[#ECEEF2] text-[#FF7622]"
          >
            <Plus className="w-4 h-4" />
            <span>ADD NEW</span>
          </button>
        </div>

        <footer className="px-5 py-6 mt-auto">
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-xs font-semibold text-[#646982]">TOTAL :</span>
            <span className="text-[26px] font-extrabold text-[#121223] gb-tabular">
              {formatRupiah(cartTotal > 0 ? cartTotal : 30000)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onPlaceOrder();
              setScreen('success');
            }}
            className="gb-btn-primary normal-case text-base"
          >
            Pay &amp; Confirm
          </button>
        </footer>
      </div>
    );
  }

  // 12. ADD CARD SCREEN
  if (screen === 'add-card') {
    return (
      <div className="gb-screen">
        <header className="gb-topbar">
          <div className="gb-topbar-left">
            <button
              type="button"
              onClick={() => setScreen('payment')}
              className="gb-icon-circle"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-[17px] font-bold">Add Card</span>
          </div>
        </header>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const digits = cardNumber.replace(/\D/g, '');
            onSaveCard(digits.slice(-3) || '436');
            onPlaceOrder();
            setScreen('success');
          }}
          className="px-5 pt-3 pb-6 flex-1 flex flex-col gap-4"
        >
          <div>
            <label className="gb-field-label" htmlFor="gb-card-holder">
              Card Holder Name
            </label>
            <input
              id="gb-card-holder"
              type="text"
              value={cardHolder}
              onChange={(e) => setCardHolder(e.target.value)}
              className="gb-field-input"
              required
            />
          </div>

          <div>
            <label className="gb-field-label" htmlFor="gb-card-num">
              Card Number
            </label>
            <input
              id="gb-card-num"
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className="gb-field-input gb-tabular"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="gb-field-label" htmlFor="gb-card-exp">
                Expire Date
              </label>
              <input
                id="gb-card-exp"
                type="text"
                value={cardExpiry}
                onChange={(e) => setCardExpiry(e.target.value)}
                placeholder="mm/yyyy"
                className="gb-field-input gb-tabular"
                required
              />
            </div>
            <div>
              <label className="gb-field-label" htmlFor="gb-card-cvc">
                CVC
              </label>
              <input
                id="gb-card-cvc"
                type="password"
                maxLength={4}
                value={cardCvc}
                onChange={(e) => setCardCvc(e.target.value)}
                placeholder="***"
                className="gb-field-input gb-tabular"
                required
              />
            </div>
          </div>

          <button type="submit" className="gb-btn-primary mt-auto">
            ADD &amp; MAKE PAYMENT
          </button>
        </form>
      </div>
    );
  }

  // 13. PAYMENT SUCCESS SCREEN
  if (screen === 'success') {
    return (
      <div className="gb-screen justify-between px-6 py-12 text-center bg-[#FAFBFD]">
        <div className="my-auto flex flex-col items-center">
          <SuccessWalletIllustration />
          <h2 className="text-[24px] font-extrabold text-[#121223] mt-4 mb-2">
            Congratulations!
          </h2>
          <p className="text-sm text-[#646982] leading-relaxed max-w-[240px]">
            You successfully made a payment, enjoy our service!
          </p>
        </div>

        <button
          type="button"
          onClick={() => setScreen('track')}
          className="gb-btn-primary normal-case text-base"
        >
          Track Order
        </button>
      </div>
    );
  }

  // 14. TRACK ORDER SCREEN
  if (screen === 'track') {
    return (
      <div className="gb-screen bg-[#EFF3F8]">
        <header className="gb-topbar relative z-10">
          <div className="gb-topbar-left">
            <button
              type="button"
              onClick={() => setScreen('orders')}
              className="gb-icon-circle bg-[#181C2E] text-white hover:bg-[#252538]"
              aria-label="Back to Orders"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-[17px] font-bold text-[#181C2E]">
              Track Order
            </span>
          </div>
        </header>

        <div className="flex-1 -mt-16 relative min-h-[360px]">
          <TrackMapSvg />
        </div>

        <div className="bg-white rounded-t-[26px] px-5 pt-3.5 pb-6 shadow-[0_-8px_28px_rgba(18,18,35,0.08)] relative z-10">
          <div className="gb-sheet-handle" />
          <div className="flex gap-3.5 items-center mb-4">
            <img
              src={IMAGES.balado}
              alt="basreng rasa balado"
              className="w-18 h-16 rounded-xl object-cover shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <h3 className="gb-serif text-[17px] font-bold text-[#181C2E]">
                basreng rasa balado
              </h3>
              <p className="text-[11px] text-[#A0A5BA] mt-0.5 mb-1.5">
                Ordered at 06 nov, 10:00pm
              </p>
              <p className="text-[11px] font-bold text-[#646982] leading-snug">
                2x Basreng Balado
                <br />
                1x Basreng karamel
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#ECEEF2]">
            <div className="flex items-center gap-3">
              <img
                src={IMAGES.courier}
                alt="Robert Fox"
                className="w-10 h-10 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-xs font-bold text-[#181C2E]">Robert Fox</div>
                <div className="text-[11px] text-[#646982]">Courier</div>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setScreen('call')}
                className="gb-icon-circle bg-[#FFE5D3] text-[#FF7622]"
                aria-label="Call Courier"
              >
                <Phone className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setScreen('chat')}
                className="gb-icon-circle bg-[#FF7622] text-white"
                aria-label="Chat Courier"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 15. COURIER CHAT SCREEN
  if (screen === 'chat') {
    const handleSend = (e: React.FormEvent) => {
      e.preventDefault();
      if (!chatDraft.trim()) return;
      onSendMessage(chatDraft.trim());
      setChatDraft('');
    };

    return (
      <div className="gb-screen">
        <header className="gb-topbar border-b border-[#ECEEF2]/60">
          <div className="gb-topbar-left">
            <button
              type="button"
              onClick={() => setScreen('track')}
              className="gb-icon-circle"
              aria-label="Close Chat"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-[17px] font-bold text-[#181C2E]">
              Robert Fox
            </span>
          </div>
          <button
            type="button"
            onClick={() => setScreen('call')}
            className="gb-icon-circle bg-[#FFE5D3] text-[#FF7622]"
            aria-label="Call Robert Fox"
          >
            <Phone className="w-4 h-4" />
          </button>
        </header>

        <div className="flex-1 px-4 py-4 space-y-4 overflow-y-auto">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === 'me' ? 'items-end' : 'items-start'
              }`}
            >
              <span className="text-[10px] text-[#A0A5BA] mb-1 px-11">
                {msg.time}
              </span>
              <div
                className={`flex items-center gap-2.5 max-w-[85%] ${
                  msg.sender === 'me' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <img
                  src={IMAGES.courier}
                  alt={msg.sender === 'me' ? 'Customer' : 'Robert Fox'}
                  className="w-8 h-8 rounded-full object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div
                  className={`px-4 py-2.5 rounded-xl text-xs font-medium leading-relaxed ${
                    msg.sender === 'me'
                      ? 'bg-[#FF7622] text-white'
                      : 'bg-[#F0F5FA] text-[#181C2E]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="px-4 py-4 border-t border-[#ECEEF2]">
          <div className="gb-search-box bg-[#F0F5FA]">
            <Smile className="w-4 h-4 text-[#A0A5BA] shrink-0" />
            <input
              type="text"
              value={chatDraft}
              onChange={(e) => setChatDraft(e.target.value)}
              placeholder="Write something..."
              className="gb-search-input text-xs"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-full bg-white text-[#FF7622] flex items-center justify-center shadow-xs cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    );
  }

  // 16. COURIER VOICE CALL SCREEN
  if (screen === 'call') {
    const mins = String(Math.floor(callSeconds / 60)).padStart(2, '0');
    const secs = String(callSeconds % 60).padStart(2, '0');

    return (
      <div className="gb-screen justify-end bg-[#37474F]">
        <img
          src={IMAGES.courier}
          alt="Robert Fox"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-10 bg-white rounded-t-[28px] px-6 pt-7 pb-9 text-center">
          <img
            src={IMAGES.courier}
            alt="Robert Fox"
            className="w-24 h-24 rounded-full object-cover mx-auto mb-3.5 border-4 border-white shadow-md"
            referrerPolicy="no-referrer"
          />
          <h2 className="text-lg font-extrabold text-[#121223]">Robert Fox</h2>
          <p className="text-xs text-[#646982] mt-1 mb-7 gb-tabular">
            {callSeconds < 3 ? 'Connecting.......' : `Connected · ${mins}:${secs}`}
          </p>

          <div className="flex items-center justify-center gap-7">
            <button
              type="button"
              onClick={() => setCallMuted((v) => !v)}
              className={`gb-icon-circle w-12 h-12 ${
                callMuted ? 'bg-[#121223] text-white' : 'bg-[#ECF0F4]'
              }`}
              aria-label="Toggle Mute"
            >
              {callMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => setScreen('track')}
              className="w-16 h-16 rounded-full bg-[#FF3B30] text-white flex items-center justify-center ring-8 ring-[#FF3B30]/15 hover:bg-[#E02E24] cursor-pointer"
              aria-label="End Call"
            >
              <PhoneOff className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={() => setCallSpeaker((v) => !v)}
              className={`gb-icon-circle w-12 h-12 ${
                callSpeaker ? 'bg-[#FF7622] text-white' : 'bg-[#ECF0F4]'
              }`}
              aria-label="Toggle Speaker"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 17. MY ORDERS SCREEN
  const visibleOrders = orders.filter((o) =>
    ordersTab === 'ongoing' ? o.status === 'Ongoing' : o.status !== 'Ongoing',
  );

  return (
    <div className="gb-screen">
      <header className="gb-topbar">
        <div className="gb-topbar-left">
          <button
            type="button"
            onClick={() => setScreen('home')}
            className="gb-icon-circle"
            aria-label="Back to Home"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-[17px] font-bold">My Orders</span>
        </div>
        <button
          type="button"
          onClick={() => setOrdersTab((t) => (t === 'ongoing' ? 'history' : 'ongoing'))}
          className="gb-icon-circle"
          aria-label="Switch Order Tab"
        >
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </header>

      <nav className="gb-orders-tabs">
        <button
          type="button"
          onClick={() => setOrdersTab('ongoing')}
          className={`gb-orders-tab ${ordersTab === 'ongoing' ? 'gb-orders-tab--active' : ''}`}
        >
          Ongoing
        </button>
        <button
          type="button"
          onClick={() => setOrdersTab('history')}
          className={`gb-orders-tab ${ordersTab === 'history' ? 'gb-orders-tab--active' : ''}`}
        >
          History
        </button>
      </nav>

      <div className="flex-1 px-5 py-4 space-y-5 overflow-y-auto">
        {visibleOrders.length === 0 ? (
          <div className="text-center py-12 text-xs text-[#646982]">
            Tidak ada pesanan pada tab ini.
          </div>
        ) : (
          visibleOrders.map((order) => (
            <div key={order.id}>
              <div className="flex items-center gap-4 text-xs font-bold mb-2">
                <span className="text-[#181C2E]">{order.category}</span>
                {order.status !== 'Ongoing' && (
                  <span
                    className={
                      order.status === 'Completed'
                        ? 'text-[#059C6A]'
                        : 'text-[#E04444]'
                    }
                  >
                    {order.status}
                  </span>
                )}
              </div>

              <div className="rounded-2xl border border-[#ECEEF2] bg-white p-3.5">
                <div className="flex gap-3 items-center mb-3.5">
                  <img
                    src={order.image}
                    alt={order.title}
                    className="w-15 h-15 rounded-xl object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="gb-serif text-[16px] font-semibold text-[#181C2E] truncate">
                        {order.title}
                      </h3>
                      <span className="text-xs text-[#646982] underline gb-tabular">
                        {order.id}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs mt-1">
                      <strong className="text-[#121223] gb-tabular">
                        {formatRupiah(order.price)}
                      </strong>
                      <span className="text-[#646982]">
                        {order.date} · {order.itemsLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {order.status === 'Ongoing' ? (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setScreen('track')}
                      className="gb-btn-primary min-h-[40px] py-2 normal-case text-xs"
                    >
                      Track Order
                    </button>
                    <button
                      type="button"
                      onClick={() => onCancelOrder(order.id)}
                      className="gb-btn-outline min-h-[40px] py-2 text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRatingModalOrder(order.id)}
                      className="gb-btn-outline min-h-[40px] py-2 text-xs"
                    >
                      {ratedOrders[order.id]
                        ? `Rated ${ratedOrders[order.id]}★`
                        : 'Rate'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onReorder(order);
                        setScreen('cart');
                      }}
                      className="gb-btn-primary min-h-[40px] py-2 normal-case text-xs"
                    >
                      Re-Order
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Rating Drawer */}
      {ratingModalOrder && (
        <div className="absolute inset-0 z-30 bg-black/40 flex items-end">
          <div className="w-full bg-white rounded-t-3xl p-6 text-center">
            <h4 className="text-base font-bold text-[#121223] mb-1">
              Beri Rating Pesanan {ratingModalOrder}
            </h4>
            <p className="text-xs text-[#646982] mb-4">
              Bagaimana rasa camilan basreng Anda?
            </p>
            <div className="flex justify-center gap-3 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => {
                    setRatedOrders((prev) => ({ ...prev, [ratingModalOrder]: star }));
                    setRatingModalOrder(null);
                  }}
                  className="w-10 h-10 rounded-full bg-[#F0F5FA] hover:bg-[#FFE5D3] flex items-center justify-center cursor-pointer"
                >
                  <Star className="w-5 h-5 text-[#FF7622] fill-[#FF7622]" />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setRatingModalOrder(null)}
              className="text-xs font-semibold text-[#646982] cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
