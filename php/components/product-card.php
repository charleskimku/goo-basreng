<?php
declare(strict_types=1);

/**
 * Goo Basreng — Reusable Product Card Component
 * File: components/product-card.php
 */
function renderProductCard(array $product): string {
    $id = htmlspecialchars($product['id']);
    $name = htmlspecialchars($product['name']);
    $sub = htmlspecialchars($product['subtitle']);
    $img = htmlspecialchars($product['image']);
    $price = formatRupiah($product['price']);

    return <<<HTML
    <article class="gb-product-card">
      <a href="?page=detail&id={$id}" class="gb-product-media">
        <img src="{$img}" alt="{$name}">
      </a>
      <a href="?page=detail&id={$id}" class="gb-product-title">{$name}</a>
      <p class="gb-product-sub">{$sub}</p>
      <div class="gb-product-footer">
        <span class="gb-product-price">{$price}</span>
        <form method="post" action="?action=add_to_cart" style="margin:0;">
          <input type="hidden" name="product_id" value="{$id}">
          <input type="hidden" name="size" value="15">
          <input type="hidden" name="qty" value="1">
          <button type="submit" class="gb-add-btn" aria-label="Tambah {$name} ke keranjang">+</button>
        </form>
      </div>
    </article>
    HTML;
}
