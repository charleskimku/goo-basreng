<?php
declare(strict_types=1);

/**
 * Goo Basreng — Order Tracking, Courier Chat & Voice Call Views
 * File: views/tracking.php
 */

function renderTrackOrderView(): string {
    return <<<HTML
    <main class="app-shell" style="background:#F3F5F8;">
      <header class="gb-topbar" style="position:relative;z-index:2;">
        <div class="gb-topbar-left">
          <a href="?page=orders&tab=ongoing" class="gb-icon-circle" style="background:var(--gb-navy);color:#FFFFFF;" aria-label="Kembali">&lt;</a>
          <span style="font-size:18px;font-weight:700;">Track Order</span>
        </div>
      </header>

      <div style="flex:1;position:relative;min-height:360px;overflow:hidden;">
        <svg width="100%" height="100%" viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="420" fill="#EFF3F8"/>
          <path d="M0 120 Q180 60 400 130" stroke="#FFFFFF" stroke-width="18" fill="none"/>
          <path d="M90 0 L240 420" stroke="#FFFFFF" stroke-width="16" fill="none"/>
          <polygon points="180,100 320,85 335,210 215,245" fill="#77E58E"/>
          <path d="M88 300 C130 290, 120 220, 165 180 C210 140, 260 145, 290 125" stroke="#FF7622" stroke-width="6" stroke-linecap="round" fill="none"/>
          <circle cx="88" cy="300" r="20" fill="#E04444"/>
          <circle cx="290" cy="125" r="24" fill="#F8B968" fill-opacity="0.45"/>
          <circle cx="290" cy="125" r="10" fill="#FF7622"/>
        </svg>
      </div>

      <section style="background:#FFFFFF;border-top-left-radius:26px;border-top-right-radius:26px;padding:14px 20px 24px;box-shadow:0 -8px 24px rgba(18,18,35,0.08);">
        <div style="width:64px;height:5px;border-radius:9999px;background:#CFD5DE;margin:0 auto 16px;"></div>
        <div style="display:flex;gap:14px;align-items:center;margin-bottom:16px;">
          <img src="assets/basreng-balado.jpg" alt="basreng rasa balado" style="width:74px;height:66px;border-radius:14px;object-fit:cover;">
          <div>
            <h2 class="gb-serif" style="margin:0;font-size:18px;">basreng rasa balado</h2>
            <p style="margin:2px 0 6px;font-size:12px;color:var(--gb-muted);">Ordered at 06 nov, 10:00pm</p>
            <div style="font-size:12px;font-weight:700;color:var(--gb-muted);">
              2x Basreng Balado<br>1x Basreng karamel
            </div>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--gb-border);">
          <div>
            <strong style="display:block;font-size:14px;">Robert Fox</strong>
            <span style="font-size:12px;color:var(--gb-muted);">Courier</span>
          </div>
          <div style="display:flex;gap:10px;">
            <a href="?page=call" class="gb-icon-circle" style="background:var(--gb-orange-soft);color:var(--gb-orange);text-decoration:none;">&#128222;</a>
            <a href="?page=chat" class="gb-icon-circle" style="background:var(--gb-orange);color:#FFFFFF;text-decoration:none;">&#128172;</a>
          </div>
        </div>
      </section>
    </main>
    HTML;
}

function renderChatView(array $messages): string {
    $bubbles = '';
    foreach ($messages as $m) {
        $text = htmlspecialchars($m['text']);
        $time = htmlspecialchars($m['time']);
        if ($m['sender'] === 'me') {
            $bubbles .= <<<HTML
            <div style="display:flex;flex-direction:column;align-items:flex-end;margin-bottom:16px;">
              <span style="font-size:11px;color:var(--gb-subtle);margin-bottom:4px;">{$time}</span>
              <div style="background:var(--gb-orange);color:#FFFFFF;padding:12px 16px;border-radius:14px;font-size:14px;max-width:76%;">{$text}</div>
            </div>
            HTML;
        } else {
            $bubbles .= <<<HTML
            <div style="display:flex;flex-direction:column;align-items:flex-start;margin-bottom:16px;">
              <span style="font-size:11px;color:var(--gb-subtle);margin-bottom:4px;">{$time}</span>
              <div style="background:var(--gb-surface-soft);color:var(--gb-ink);padding:12px 16px;border-radius:14px;font-size:14px;max-width:76%;">{$text}</div>
            </div>
            HTML;
        }
    }

    return <<<HTML
    <main class="app-shell">
      <header class="gb-topbar">
        <div class="gb-topbar-left">
          <a href="?page=track" class="gb-icon-circle" aria-label="Tutup">&times;</a>
          <span style="font-size:18px;font-weight:700;">Robert Fox</span>
        </div>
      </header>

      <section style="flex:1;padding:12px 20px;overflow-y:auto;">{$bubbles}</section>

      <form method="post" action="?action=send_message" style="padding:14px 20px 24px;">
        <div class="gb-search-box" style="background:var(--gb-surface-soft);">
          <input name="message" class="gb-search-input" placeholder="Write something..." required>
          <button type="submit" class="gb-icon-circle" style="width:38px;height:38px;background:#FFFFFF;color:var(--gb-orange);">&#10148;</button>
        </div>
      </form>
    </main>
    HTML;
}

function renderCallView(): string {
    return <<<HTML
    <main class="app-shell" style="background:#3C4B57;justify-content:flex-end;">
      <div style="position:absolute;inset:0;opacity:0.45;background:url('assets/courier-robert.jpg') center/cover no-repeat;"></div>
      <section style="position:relative;z-index:2;background:#FFFFFF;border-top-left-radius:28px;border-top-right-radius:28px;padding:28px 24px 36px;text-align:center;">
        <img src="assets/courier-robert.jpg" alt="Robert Fox" style="width:92px;height:92px;border-radius:9999px;object-fit:cover;margin:0 auto 14px;display:block;">
        <h1 style="font-size:20px;font-weight:800;margin:0 0 6px;">Robert Fox</h1>
        <p style="font-size:14px;color:var(--gb-muted);margin:0 0 28px;">Connecting.......</p>
        <div style="display:flex;justify-content:center;align-items:center;gap:28px;">
          <button type="button" class="gb-icon-circle" aria-label="Mute">&#128263;</button>
          <a href="?page=track" class="gb-icon-circle" style="width:62px;height:62px;background:#FF3B30;color:#FFFFFF;text-decoration:none;font-size:22px;" aria-label="End Call">&#128222;</a>
          <button type="button" class="gb-icon-circle" aria-label="Speaker">&#128266;</button>
        </div>
      </section>
    </main>
    HTML;
}
