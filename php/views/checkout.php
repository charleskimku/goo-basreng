<?php
declare(strict_types=1);

/**
 * Goo Basreng — Location, Payment, Add Card & Payment Success Views
 * File: views/checkout.php
 */

function renderLocationView(): string {
    return <<<HTML
    <main class="app-shell" style="justify-content:center;align-items:center;padding:32px 24px;text-align:center;">
      <div style="width:220px;height:220px;border-radius:9999px;background:var(--gb-surface-soft);display:flex;align-items:center;justify-content:center;margin-bottom:44px;position:relative;overflow:hidden;">
        <svg width="220" height="220" viewBox="0 0 220 220" fill="none">
          <circle cx="110" cy="110" r="110" fill="#F8FAFC"/>
          <path d="M0 95 L220 45 M30 0 L150 220 M0 175 L220 120" stroke="#FFE082" stroke-width="14"/>
          <path d="M110 62C92 62 78 76 78 94C78 118 110 154 110 154C110 154 142 118 142 94C142 76 128 62 110 62Z" fill="#FF5722"/>
          <circle cx="110" cy="94" r="11" fill="#FFFFFF"/>
        </svg>
      </div>
      <a href="?page=home" class="gb-btn-primary" style="margin-bottom:22px;">ACCESS LOCATION</a>
      <p style="font-size:12px;line-height:1.6;color:var(--gb-muted);letter-spacing:0.04em;max-width:260px;">
        GOO BASRENG WILL ACCESS YOUR LOCATION ONLY WHILE USING THE APP
      </p>
    </main>
    HTML;
}

function renderPaymentView(int $total, string $method = 'mastercard', string $savedCard = '436'): string {
    $formattedTotal = formatRupiah($total);
    $methods = [
        'cash' => 'Cash',
        'visa' => 'Visa',
        'mastercard' => 'Mastercard',
        'paypal' => 'PayPal',
    ];

    $tiles = '';
    foreach ($methods as $key => $label) {
        $active = $key === $method ? 'border:2px solid var(--gb-orange);background:#FFFFFF;' : 'border:2px solid transparent;background:var(--gb-surface-soft);';
        $tiles .= <<<HTML
        <a href="?page=payment&method={$key}" style="text-decoration:none;color:var(--gb-ink);text-align:center;">
          <div style="width:72px;height:58px;border-radius:12px;{$active}display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;">{$label}</div>
          <span style="display:block;font-size:12px;margin-top:6px;">{$label}</span>
        </a>
        HTML;
    }

    $cardSection = $savedCard !== ''
        ? <<<HTML
        <div style="background:var(--gb-surface-soft);border-radius:14px;padding:16px;margin-bottom:16px;">
          <div style="font-weight:700;font-size:14px;margin-bottom:6px;">Master Card</div>
          <div style="font-size:14px;color:var(--gb-muted);">&#9679;&#9679;&#9679;&#9679; &#9679;&#9679;&#9679;&#9679; &#9679;&#9679;&#9679;&#9679; {$savedCard}</div>
        </div>
        HTML
        : <<<HTML
        <div style="background:var(--gb-surface-soft);border-radius:18px;padding:24px;text-align:center;margin-bottom:16px;">
          <strong style="display:block;margin-bottom:6px;">No master card added</strong>
          <p style="font-size:13px;color:var(--gb-muted);margin:0;">You can add a mastercard and save it for later</p>
        </div>
        HTML;

    return <<<HTML
    <main class="app-shell">
      <header class="gb-topbar">
        <div class="gb-topbar-left">
          <a href="?page=cart" class="gb-icon-circle" aria-label="Kembali">&lt;</a>
          <span style="font-size:18px;font-weight:700;">Payment</span>
        </div>
      </header>

      <div style="display:flex;gap:12px;padding:8px 20px 20px;overflow-x:auto;">{$tiles}</div>

      <section style="padding:0 20px;flex:1;">
        {$cardSection}
        <a href="?page=add-card" class="gb-btn-outline" style="border-color:var(--gb-border);color:var(--gb-orange);">+ ADD NEW</a>
      </section>

      <footer style="padding:20px;">
        <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:16px;">
          <span style="font-size:13px;color:var(--gb-muted);">TOTAL :</span>
          <strong style="font-size:26px;">{$formattedTotal}</strong>
        </div>
        <a href="?page=success" class="gb-btn-primary">Pay &amp; Confirm</a>
      </footer>
    </main>
    HTML;
}

function renderAddCardView(): string {
    return <<<HTML
    <main class="app-shell">
      <header class="gb-topbar">
        <div class="gb-topbar-left">
          <a href="?page=payment" class="gb-icon-circle" aria-label="Tutup">&times;</a>
          <span style="font-size:18px;font-weight:700;">Add Card</span>
        </div>
      </header>
      <form method="post" action="?action=save_card" style="padding:16px 20px 24px;display:flex;flex-direction:column;flex:1;">
        <label class="gb-field-label" for="card-holder">Card Holder Name</label>
        <input id="card-holder" name="holder" class="gb-field-input" value="Vishal Khadok" required>

        <label class="gb-field-label" for="card-num">Card Number</label>
        <input id="card-num" name="number" class="gb-field-input" placeholder="2134 4567 8910 0436" required>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
          <div>
            <label class="gb-field-label" for="card-exp">Expire Date</label>
            <input id="card-exp" name="expiry" class="gb-field-input" placeholder="mm/yyyy" required>
          </div>
          <div>
            <label class="gb-field-label" for="card-cvc">CVC</label>
            <input id="card-cvc" name="cvc" type="password" maxlength="4" class="gb-field-input" placeholder="***" required>
          </div>
        </div>

        <button type="submit" class="gb-btn-primary" style="margin-top:auto;">ADD &amp; MAKE PAYMENT</button>
      </form>
    </main>
    HTML;
}

function renderSuccessView(): string {
    return <<<HTML
    <main class="app-shell" style="justify-content:space-between;padding:48px 24px 28px;text-align:center;">
      <div style="margin:auto 0;">
        <div style="width:140px;height:140px;border-radius:28px;background:var(--gb-orange-soft);margin:0 auto 24px;display:flex;align-items:center;justify-content:center;font-size:56px;">&#127881;</div>
        <h1 style="font-size:26px;font-weight:800;margin:0 0 10px;">Congratulations!</h1>
        <p style="font-size:14px;line-height:1.6;color:var(--gb-muted);margin:0;">
          You successfully made a payment, enjoy our service!
        </p>
      </div>
      <a href="?page=track" class="gb-btn-primary">Track Order</a>
    </main>
    HTML;
}
