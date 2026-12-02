export type ScreenId =
  | 'splash'
  | 'onboarding'
  | 'login'
  | 'signup'
  | 'forgot'
  | 'verify'
  | 'location'
  | 'home'
  | 'detail'
  | 'cart'
  | 'payment'
  | 'add-card'
  | 'success'
  | 'track'
  | 'chat'
  | 'call'
  | 'orders';

export interface Product {
  id: string;
  name: string;
  detailTitle: string;
  subtitle: string;
  tag: string;
  category: 'pedas' | 'manis';
  price: number;
  rating: string;
  eta: string;
  delivery: string;
  image: string;
}

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  size: '5' | '15' | '20';
  qty: number;
  image: string;
}

export interface OrderRecord {
  id: string;
  category: 'Food' | 'Drink';
  status: 'Completed' | 'Canceled' | 'Ongoing';
  title: string;
  price: number;
  date: string;
  itemsLabel: string;
  image: string;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'courier';
  time: string;
  text: string;
}

export const IMAGES = {
  original: '/src/assets/images/basreng_original_1796175472314.jpg',
  balado: '/src/assets/images/basreng_balado_1796175472679.jpg',
  coklat: '/src/assets/images/basreng_coklat_1796175472901.jpg',
  karamel: '/src/assets/images/basreng_karamel_1796175472838.jpg',
  courier: '/src/assets/images/courier_robert_fox_1796175473657.jpg',
};

export const PRODUCTS: Product[] = [
  {
    id: 'basreng-original',
    name: 'Basreng',
    detailTitle: 'basreng original',
    subtitle: 'Camilan Gurih & Pedas',
    tag: 'Basreng Rasa Original',
    category: 'pedas',
    price: 10000,
    rating: '4.7',
    eta: '20 min',
    delivery: 'free',
    image: IMAGES.original,
  },
  {
    id: 'basreng-coklat',
    name: 'Basreng Coklat',
    detailTitle: 'basreng coklat',
    subtitle: 'Camilan Gurih & Manis',
    tag: 'Basreng Rasa Manis',
    category: 'manis',
    price: 10000,
    rating: '4.8',
    eta: '20 min',
    delivery: 'free',
    image: IMAGES.coklat,
  },
  {
    id: 'basreng-karamel',
    name: 'Basreng Karamel',
    detailTitle: 'basreng karamel',
    subtitle: 'Camilan Gurih & Manis',
    tag: 'Basreng Rasa Manis',
    category: 'manis',
    price: 10000,
    rating: '4.7',
    eta: '20 min',
    delivery: 'free',
    image: IMAGES.karamel,
  },
  {
    id: 'basreng-balado',
    name: 'Basreng Balado',
    detailTitle: 'basreng rasa balado',
    subtitle: 'Camilan Gurih & Pedas',
    tag: 'Basreng Rasa Pedas',
    category: 'pedas',
    price: 10000,
    rating: '4.7',
    eta: '20 min',
    delivery: 'free',
    image: IMAGES.balado,
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    id: 'basreng-balado',
    name: 'basreng Balado',
    subtitle: 'Camilan Gurih & Pedas',
    price: 10000,
    size: '15',
    qty: 2,
    image: IMAGES.balado,
  },
  {
    id: 'basreng-karamel',
    name: 'basreng Karamel',
    subtitle: 'Camilan Gurih & Pedas',
    price: 10000,
    size: '15',
    qty: 1,
    image: IMAGES.karamel,
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: '#162432',
    category: 'Food',
    status: 'Completed',
    title: 'basreng original',
    price: 30000,
    date: '29 JAN, 12:30',
    itemsLabel: '3 Items',
    image: IMAGES.original,
  },
  {
    id: ' #162433'.trim(),
    category: 'Food',
    status: 'Ongoing',
    title: 'basreng Balado',
    price: 30000,
    date: '29 JAN, 12:30',
    itemsLabel: '2 Items',
    image: IMAGES.balado,
  },
  {
    id: '#162434',
    category: 'Food',
    status: 'Canceled',
    title: 'basreng karamel',
    price: 30000,
    date: '29 JAN, 12:30',
    itemsLabel: '1 Item',
    image: IMAGES.karamel,
  },
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  { id: 'm1', sender: 'me', time: '8:10 pm', text: 'Are you coming?' },
  { id: 'm2', sender: 'courier', time: '8:11 pm', text: 'Hay, Congratulation for order' },
  { id: 'm3', sender: 'me', time: '8:11 pm', text: 'Hey Where are you now?' },
  { id: 'm4', sender: 'courier', time: '8:12 pm', text: 'I’m Coming , just wait ...' },
  { id: 'm5', sender: 'me', time: '8:12 pm', text: 'Hurry Up, Man' },
];

export const SCREEN_META: Record<
  ScreenId,
  { label: string; group: string; phpFile: string; cssClasses: string[] }
> = {
  splash: {
    label: '01. Splash',
    group: 'Onboarding & Auth',
    phpFile: 'php/views/auth.php',
    cssClasses: ['.app-shell', 'renderGooBasrengLogo()'],
  },
  onboarding: {
    label: '02. Onboarding',
    group: 'Onboarding & Auth',
    phpFile: 'php/views/auth.php',
    cssClasses: ['.gb-btn-primary', 'renderOnboardingView()'],
  },
  login: {
    label: '03. Log In',
    group: 'Onboarding & Auth',
    phpFile: 'php/views/auth.php',
    cssClasses: ['.gb-auth-header', '.gb-auth-sheet', '.gb-field-input'],
  },
  signup: {
    label: '04. Sign Up',
    group: 'Onboarding & Auth',
    phpFile: 'php/views/auth.php',
    cssClasses: ['.gb-auth-header', '.gb-auth-sheet', '.gb-btn-primary'],
  },
  forgot: {
    label: '05. Forgot Password',
    group: 'Onboarding & Auth',
    phpFile: 'php/views/auth.php',
    cssClasses: ['.gb-auth-header', '.gb-field-input'],
  },
  verify: {
    label: '06. Verification',
    group: 'Onboarding & Auth',
    phpFile: 'php/views/auth.php',
    cssClasses: ['.gb-auth-sheet', '.gb-field-input'],
  },
  location: {
    label: '07. Access Location',
    group: 'Onboarding & Auth',
    phpFile: 'php/views/checkout.php',
    cssClasses: ['.gb-btn-primary', 'renderLocationView()'],
  },
  home: {
    label: '08. Home Catalog',
    group: 'Storefront & Cart',
    phpFile: 'php/views/home.php',
    cssClasses: ['.gb-topbar', '.gb-cat-pill', '.gb-product-grid', '.gb-product-card'],
  },
  detail: {
    label: '09. Product Detail',
    group: 'Storefront & Cart',
    phpFile: 'php/views/detail.php',
    cssClasses: ['.gb-detail-showcase', '.gb-size-btn', '.gb-bottom-sheet'],
  },
  cart: {
    label: '10. Cart',
    group: 'Storefront & Cart',
    phpFile: 'php/views/cart.php',
    cssClasses: ['.app-shell--dark', '.gb-cart-item', '.gb-qty-pill'],
  },
  payment: {
    label: '11. Payment',
    group: 'Checkout & Payment',
    phpFile: 'php/views/checkout.php',
    cssClasses: ['.gb-pay-tile', '.gb-btn-outline', '.gb-btn-primary'],
  },
  'add-card': {
    label: '12. Add Card',
    group: 'Checkout & Payment',
    phpFile: 'php/views/checkout.php',
    cssClasses: ['.gb-field-label', '.gb-field-input', '.gb-btn-primary'],
  },
  success: {
    label: '13. Payment Success',
    group: 'Checkout & Payment',
    phpFile: 'php/views/checkout.php',
    cssClasses: ['.gb-btn-primary', 'renderSuccessView()'],
  },
  track: {
    label: '14. Track Order',
    group: 'Tracking & Orders',
    phpFile: 'php/views/tracking.php',
    cssClasses: ['.gb-bottom-sheet', '.gb-icon-circle'],
  },
  chat: {
    label: '15. Courier Chat',
    group: 'Tracking & Orders',
    phpFile: 'php/views/tracking.php',
    cssClasses: ['.gb-topbar', '.gb-search-box'],
  },
  call: {
    label: '16. Courier Call',
    group: 'Tracking & Orders',
    phpFile: 'php/views/tracking.php',
    cssClasses: ['.gb-icon-circle', 'renderCallView()'],
  },
  orders: {
    label: '17. My Orders',
    group: 'Tracking & Orders',
    phpFile: 'php/views/cart.php',
    cssClasses: ['.gb-orders-tabs', '.gb-orders-tab', '.gb-order-card'],
  },
};

export function formatRupiah(amount: number): string {
  return `Rp. ${amount.toLocaleString('id-ID')}`;
}
