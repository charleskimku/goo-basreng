<?php
declare(strict_types=1);

/**
 * Goo Basreng — Home Catalog & Product Detail Views
 * File: views/home.php
 */

function renderHomeView(array $products, array $categories, string $activeCat, string $query, int $cartCount): string {
    $catHtml = '';
    foreach ($categories as $cat) {
        $isActive = $cat['id'] === $activeCat ? 'gb-cat-pill--active' : '';
        $cid = urlencode($cat['id']);
        $label = htmlspecialchars($cat['label']);
        $thumb = isset($cat['image'])
            ? '<img src="' . htmlspecialchars($cat['image']) . '" alt="' . $label . '" style="width:100%;height:100%;object-fit:cover;">'
            : '<span style="font-size:16px;">🔥</span>';
        $catHtml .= "<a href=\"?page=home&cat={$cid}\" class=\"gb-cat-pill {$isActive}\"><span class=\"gb-cat-thumb\">{$thumb}</span><span>{$label}</span></a>";
    }

    $cardsHtml = '';
    foreach ($products as $product) {
        if ($activeCat !== 'all' && $product['category'] !== $activeCat) {
            continue;
        }
        if ($query !== '' && stripos($product['name'] . ' ' . $product['subtitle'], $query) === false) {
            continue;
        }
        $cardsHtml .= renderProductCard($product);
    }

    if ($cardsHtml === '') {
        $cardsHtml = '<p style="grid-column:1/-1;color:var(--gb-muted);padding:16px 0;">Menu tidak ditemukan.</p>';
    }

    $safeQuery = htmlspecialchars($query);

    return <<<HTML
    <main class="app-shell">
      <header class="gb-topbar">
        <div class="gb-topbar-left">
          <a href="?page=orders" class="gb-icon-circle" aria-label="Menu & Orders">&#9776;</a>
          <div>
            <div class="gb-deliver-label">Deliver To</div>
            <div class="gb-deliver-place">HALAL LAB OFFICE &#9662;</div>
          </div>
        </div>
        <a href="?page=cart" class="gb-cart-btn" aria-label="Keranjang Belanja">
          &#128717;
          <span class="gb-cart-badge">{$cartCount}</span>
        </a>
      </header>

      <h1 class="gb-greeting">Hey halal, Good Afternoon</h1>

      <form class="gb-search-form" method="get" action="">
        <input type="hidden" name="page" value="home">
        <input type="hidden" name="cat" value="{$activeCat}">
        <span>&#9776;</span>
        <input type="search" name="q" class="gb-search-input" value="{$safeQuery}" placeholder="Search basreng flavors...">
        <button type="submit" style="border:none;background:none;cursor:pointer;" aria-label="Search">&#128269;</button>
      </form>

      <div class="gb-section-head">
        <h2 class="gb-section-title">all Categories</h2>
        <a href="?page=home&cat=all" class="gb-see-all">see all &#9654;</a>
      </div>
      <div class="gb-cat-scroll">{$catHtml}</div>

      <div class="gb-section-head">
        <h2 class="gb-section-title">Open Categories</h2>
        <a href="?page=home&cat=all" class="gb-see-all">see all</a>
      </div>
      <section class="gb-product-grid">{$cardsHtml}</section>
    </main>
    HTML;
}
