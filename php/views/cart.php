<?php
declare(strict_types=1);

/**
 * Goo Basreng — Cart, Checkout, Payment, Tracking & Orders Views
 * File: views/cart.php
 */

function renderCartView(array $cartItems, string $address): string {
    $itemsHtml = '';
    $total = 0;

    foreach ($cartItems as $idx => $item) {
        $lineTotal = $item['price'] * $item['qty'];
        $total += $lineTotal;
        $title = htmlspecialchars($item['name']);
        $sub = htmlspecialchars($item['subtitle']);
        $size = htmlspecialchars($item['size']);
        $img = htmlspecialchars($item['image']);
        $qty = (int)$item['qty'];

        $itemsHtml .= <<<HTML
        <div class="gb-cart-item">
          <div class="gb-cart-thumb">
            <img src="{$img}" alt="{$title}" style="width:100%;height:100%;object-fit:cover;">
          </div>
          <div style="flex:1;min-width:0;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div>
                <h3 class="gb-serif" style="margin:0;font-size:17px;color:#FFFFFF;">{$title}</h3>
                <p style="margin:2px 0 10px;font-size:12px;color:rgba(255,255,255,0.65);">{$sub}</p>
              </div>
              <form method="post" action="?action=remove_item" style="margin:0;">
                <input type="hidden" name="index" value="{$idx}">
                <button type="submit" style="width:26px;height:26px;border-radius:9999px;border:none;background:var(--gb-red);color:#FFFFFF;cursor:pointer;">&times;</button>
              </form>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="color:rgba(255,255,255,0.55);font-weight:700;">{$size}"</span>
              <span style="font-weight:700;color:#FFFFFF;">Qty: {$qty}</span>
            </div>
          </div>
        </div>
        HTML;
    }

    if ($itemsHtml === '') {
        $itemsHtml = '<p style="padding:32px 20px;color:rgba(255,255,255,0.65);text-align:center;">Keranjang masih kosong.</p>';
    }

    $formattedTotal = formatRupiah($total);
    $safeAddress = htmlspecialchars($address);

    return <<<HTML
    <main class="app-shell app-shell--dark">
      <header class="gb-topbar">
        <div class="gb-topbar-left">
          <a href="?page=home" class="gb-icon-circle gb-icon-circle--dark" aria-label="Kembali">&lt;</a>
          <span style="font-size:18px;font-weight:600;">Cart</span>
        </div>
        <a href="?page=home" style="color:var(--gb-emerald);font-weight:700;font-size:13px;text-decoration:underline;">DONE</a>
      </header>

      <section style="flex:1;padding:8px 0 24px;">{$itemsHtml}</section>

      <section style="background:var(--gb-surface-soft);color:var(--gb-ink);border-top-left-radius:26px;border-top-right-radius:26px;padding:22px 20px 26px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="gb-serif" style="font-size:12px;color:var(--gb-muted);">DELIVERY ADDRESS</span>
          <span style="color:var(--gb-orange);font-size:12px;font-weight:700;">EDIT</span>
        </div>
        <form method="post" action="?action=place_order">
          <input type="text" name="address" value="{$safeAddress}" class="gb-field-input" style="background:#FFFFFF;margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
            <div>
              <span style="font-size:13px;color:var(--gb-muted);">TOTAL : </span>
              <strong style="font-size:24px;">{$formattedTotal}</strong>
            </div>
            <span style="color:var(--gb-orange);font-size:13px;font-weight:600;">Breakdown &#9654;</span>
          </div>
          <button type="submit" class="gb-btn-primary">Place Order</button>
        </form>
      </section>
    </main>
    HTML;
}

function renderOrdersView(array $orders, string $tab = 'history'): string {
    $ongoingActive = $tab === 'ongoing' ? 'gb-orders-tab--active' : '';
    $historyActive = $tab === 'history' ? 'gb-orders-tab--active' : '';

    $cardsHtml = '';
    foreach ($orders as $order) {
        if ($tab === 'ongoing' && $order['status'] !== 'Ongoing') {
            continue;
        }
        $id = htmlspecialchars($order['id']);
        $cat = htmlspecialchars($order['category']);
        $status = htmlspecialchars($order['status']);
        $title = htmlspecialchars($order['title']);
        $date = htmlspecialchars($order['date']);
        $itemsLabel = htmlspecialchars($order['items_label']);
        $img = htmlspecialchars($order['image']);
        $price = formatRupiah($order['price']);
        $statusColor = $status === 'Completed' ? 'var(--gb-emerald)' : ($status === 'Canceled' ? 'var(--gb-red)' : 'var(--gb-orange)');

        $cardsHtml .= <<<HTML
        <div style="padding:0 20px 6px;display:flex;gap:14px;font-size:13px;font-weight:700;">
          <span>{$cat}</span>
          <span style="color:{$statusColor};">{$status}</span>
        </div>
        <article class="gb-order-card">
          <div style="display:flex;gap:12px;align-items:center;margin-bottom:14px;">
            <img src="{$img}" alt="{$title}" style="width:62px;height:62px;border-radius:12px;object-fit:cover;">
            <div style="flex:1;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong class="gb-serif" style="font-size:17px;">{$title}</strong>
                <span style="font-size:12px;color:var(--gb-muted);">{$id}</span>
              </div>
              <div style="font-size:13px;margin-top:4px;">
                <strong>{$price}</strong>
                <span style="color:var(--gb-muted);margin-left:8px;">{$date} &bull; {$itemsLabel}</span>
              </div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <a href="?page=home" class="gb-btn-outline">Rate</a>
            <a href="?page=cart" class="gb-btn-primary" style="min-height:44px;text-transform:none;">Re-Order</a>
          </div>
        </article>
        HTML;
    }

    return <<<HTML
    <main class="app-shell">
      <header class="gb-topbar">
        <div class="gb-topbar-left">
          <a href="?page=home" class="gb-icon-circle" aria-label="Kembali">&lt;</a>
          <span style="font-size:18px;font-weight:700;">My Orders</span>
        </div>
        <span class="gb-icon-circle">&hellip;</span>
      </header>
      <nav class="gb-orders-tabs">
        <a href="?page=orders&tab=ongoing" class="gb-orders-tab {$ongoingActive}">Ongoing</a>
        <a href="?page=orders&tab=history" class="gb-orders-tab {$historyActive}">History</a>
      </nav>
      <section style="padding-top:14px;">{$cardsHtml}</section>
    </main>
    HTML;
}
