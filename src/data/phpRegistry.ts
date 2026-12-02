import indexPhp from '../../php/index.php?raw';
import stylesCss from '../../php/styles.css?raw';
import storePhp from '../../php/data/store.php?raw';
import logoPhp from '../../php/components/logo.php?raw';
import productCardPhp from '../../php/components/product-card.php?raw';
import authPhp from '../../php/views/auth.php?raw';
import homePhp from '../../php/views/home.php?raw';
import detailPhp from '../../php/views/detail.php?raw';
import cartPhp from '../../php/views/cart.php?raw';
import checkoutPhp from '../../php/views/checkout.php?raw';
import trackingPhp from '../../php/views/tracking.php?raw';

export interface PhpFileEntry {
  path: string;
  label: string;
  language: 'php' | 'css';
  description: string;
  content: string;
}

export const PHP_FILES: PhpFileEntry[] = [
  {
    path: 'php/styles.css',
    label: 'styles.css',
    language: 'css',
    description: 'CSS3 design tokens, responsive layout, cards, bottom sheets, and dark/light theme components.',
    content: stylesCss,
  },
  {
    path: 'php/index.php',
    label: 'index.php',
    language: 'php',
    description: 'Front controller, session-based shopping cart, and page router.',
    content: indexPhp,
  },
  {
    path: 'php/data/store.php',
    label: 'data/store.php',
    language: 'php',
    description: 'Catalog data arrays ($products, $categories, $defaultOrders) and Rupiah currency helper.',
    content: storePhp,
  },
  {
    path: 'php/components/logo.php',
    label: 'components/logo.php',
    language: 'php',
    description: 'Reusable SVG Goo Basreng brand wordmark and cloche illustration.',
    content: logoPhp,
  },
  {
    path: 'php/components/product-card.php',
    label: 'components/product-card.php',
    language: 'php',
    description: 'Reusable product grid card with quick-add cart form.',
    content: productCardPhp,
  },
  {
    path: 'php/views/auth.php',
    label: 'views/auth.php',
    language: 'php',
    description: 'Splash, Onboarding, Log In, Sign Up, and Email OTP Verification views.',
    content: authPhp,
  },
  {
    path: 'php/views/home.php',
    label: 'views/home.php',
    language: 'php',
    description: 'Home storefront with delivery address header, search bar, category pills, and 2-column grid.',
    content: homePhp,
  },
  {
    path: 'php/views/detail.php',
    label: 'views/detail.php',
    language: 'php',
    description: 'Product detail page with size selector (5", 15", 20"), rating row, and sticky bottom sheet.',
    content: detailPhp,
  },
  {
    path: 'php/views/cart.php',
    label: 'views/cart.php',
    language: 'php',
    description: 'Dark-themed Cart view and Ongoing/History My Orders view.',
    content: cartPhp,
  },
  {
    path: 'php/views/checkout.php',
    label: 'views/checkout.php',
    language: 'php',
    description: 'Access Location, Payment method selector, Add Card form, and Congratulations screen.',
    content: checkoutPhp,
  },
  {
    path: 'php/views/tracking.php',
    label: 'views/tracking.php',
    language: 'php',
    description: 'Live Track Order map view, Courier Chat thread, and Voice Call overlay.',
    content: trackingPhp,
  },
];
