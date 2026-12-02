<?php
declare(strict_types=1);

/**
 * Goo Basreng — Product Detail View
 * File: views/detail.php
 */

function renderDetailView(array $product, string $selectedSize = '15', int $qty = 2): string {
    $id = htmlspecialchars($product['id']);
    $title = htmlspecialchars($product['detail_title']);
    $subtitle = htmlspecialchars($product['subtitle']);
    $tag = htmlspecialchars($product['tag']);
    $img = htmlspecialchars($product['image']);
    $rating = htmlspecialchars($product['rating']);
    $eta = htmlspecialchars($product['eta']);
    $delivery = htmlspecialchars($product['delivery']);

    $sizes = ['5', '15', '20'];
    $sizeButtons = '';
    foreach ($sizes as $s) {
        $activeClass = ($s === $selectedSize) ? 'gb-size-btn--active' : '';
        $sizeButtons .= "<a href=\"?page=detail&id={$id}&size={$s}\" class=\"gb-size-btn {$activeClass}\" style=\"display:inline-flex;align-items:center;justify-content:center;text-decoration:none;\">{$s}\"</a>";
    }

    $unitPrice = $product['price'];
    $total = formatRupiah($unitPrice * max(1, $qty));

    return <<<HTML
    <main class="app-shell">
      <header class="gb-topbar">
        <div class="gb-topbar-left">
          <a href="?page=home" class="gb-icon-circle" aria-label="Kembali">&#8592;</a>
          <span class="gb-serif" style="font-size:19px;font-weight:600;">Detail</span>
        </div>
      </header>

      <div class="gb-detail-showcase">
        <img src="{$img}" alt="{$title}" style="width:82%;height:88%;object-fit:contain;">
      </div>

      <section style="padding:0 20px 20px;">
        <span style="display:inline-block;padding:6px 16px;border-radius:9999px;border:1px solid var(--gb-border);font-size:12px;margin-bottom:10px;">{$tag}</span>
        <h1 class="gb-serif" style="font-size:26px;font-weight:700;margin:0 0 4px;">{$title}</h1>
        <p class="gb-serif" style="font-size:13px;color:var(--gb-muted);margin:0 0 14px;">{$subtitle}</p>

        <div style="display:flex;align-items:center;gap:24px;font-size:14px;font-weight:600;margin-bottom:18px;">
          <span>&#11088; {$rating}</span>
          <span>&#128337; {$eta}</span>
          <span>&#128666; {$delivery}</span>
        </div>

        <div style="display:flex;align-items:center;gap:12px;">
          <span class="gb-serif" style="font-size:15px;">Size:</span>
          {$sizeButtons}
        </div>
      </section>

      <section class="gb-bottom-sheet">
        <div style="width:64px;height:5px;border-radius:9999px;background:#CFD5DE;margin:0 auto 16px;"></div>
        <form method="post" action="?action=add_to_cart">
          <input type="hidden" name="product_id" value="{$id}">
          <input type="hidden" name="size" value="{$selectedSize}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
            <span style="font-size:26px;font-weight:800;">{$total}</span>
            <div style="display:inline-flex;align-items:center;gap:14px;background:var(--gb-navy);color:#FFFFFF;border-radius:9999px;padding:8px 14px;">
              <input type="number" name="qty" min="1" max="20" value="{$qty}" style="width:42px;background:transparent;border:none;color:#FFFFFF;font-weight:700;text-align:center;">
            </div>
          </div>
          <button type="submit" class="gb-btn-primary">ADD to CART</button>
        </form>
      </section>
    </main>
    HTML;
}
