<?php
declare(strict_types=1);

/**
 * Goo Basreng — Onboarding & Authentication Views (Splash, Onboarding, Log In, Sign Up, Forgot, Verification, Location)
 * File: views/auth.php
 */

function renderSplashView(): string {
    $logo = renderGooBasrengLogo(240);
    return <<<HTML
    <main class="app-shell" style="justify-content:center;align-items:center;padding:32px;">
      <a href="?page=onboarding" style="text-decoration:none;">{$logo}</a>
    </main>
    HTML;
}

function renderOnboardingView(): string {
    $logo = renderGooBasrengLogo(230);
    return <<<HTML
    <main class="app-shell" style="padding:48px 24px 36px;justify-content:space-between;">
      <div style="margin-top:40px;">{$logo}</div>
      <div style="text-align:center;">
        <h1 style="font-size:24px;font-weight:800;margin:0 0 12px;">All your favorites</h1>
        <p style="font-size:15px;line-height:1.6;color:var(--gb-muted);margin:0;">
          Get all your loved foods in one place, you just place the order we do the rest.
        </p>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;align-items:center;">
        <a href="?page=login" class="gb-btn-primary">NEXT</a>
        <a href="?page=home" style="font-size:15px;font-weight:600;color:var(--gb-muted);text-decoration:none;padding:8px;">Skip</a>
      </div>
    </main>
    HTML;
}

function renderLoginView(): string {
    return <<<HTML
    <main class="app-shell">
      <div class="gb-auth-header">
        <h1 style="font-size:28px;font-weight:800;margin:20px 0 6px;">Log In</h1>
        <p style="font-size:14px;color:rgba(255,255,255,0.72);margin:0;">Please sign in to your existing account</p>
      </div>
      <section class="gb-auth-sheet">
        <form method="post" action="?action=login">
          <label class="gb-field-label" for="login-email">Email</label>
          <input id="login-email" name="email" type="email" class="gb-field-input" value="example@gmail.com" required>

          <label class="gb-field-label" for="login-password">Password</label>
          <input id="login-password" name="password" type="password" class="gb-field-input" value="123456789" required>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;font-size:13px;">
            <label style="display:flex;align-items:center;gap:8px;color:var(--gb-muted);">
              <input type="checkbox" name="remember" checked> Remember me
            </label>
            <a href="?page=forgot" style="color:var(--gb-orange);font-weight:600;text-decoration:none;">Forgot Password</a>
          </div>

          <button type="submit" class="gb-btn-primary">LOG IN</button>
        </form>
        <p style="text-align:center;font-size:14px;color:var(--gb-muted);margin-top:24px;">
          Don't have an account? <a href="?page=signup" style="color:var(--gb-orange);font-weight:700;text-decoration:none;">SIGN UP</a>
        </p>
      </section>
    </main>
    HTML;
}

function renderSignupView(): string {
    return <<<HTML
    <main class="app-shell">
      <div class="gb-auth-header">
        <div style="display:flex;justify-content:flex-start;">
          <a href="?page=login" class="gb-icon-circle" style="background:#FFFFFF;" aria-label="Back">&lt;</a>
        </div>
        <h1 style="font-size:28px;font-weight:800;margin:8px 0 6px;">Sign Up</h1>
        <p style="font-size:14px;color:rgba(255,255,255,0.72);margin:0;">Please sign up to get started</p>
      </div>
      <section class="gb-auth-sheet">
        <form method="post" action="?action=signup">
          <label class="gb-field-label" for="signup-name">Name</label>
          <input id="signup-name" name="name" type="text" class="gb-field-input" placeholder="John doe" required>

          <label class="gb-field-label" for="signup-email">Email</label>
          <input id="signup-email" name="email" type="email" class="gb-field-input" placeholder="example@gmail.com" required>

          <label class="gb-field-label" for="signup-pass">Password</label>
          <input id="signup-pass" name="password" type="password" class="gb-field-input" placeholder="••••••••" required>

          <label class="gb-field-label" for="signup-repass">Re-type Password</label>
          <input id="signup-repass" name="repassword" type="password" class="gb-field-input" placeholder="••••••••" required>

          <button type="submit" class="gb-btn-primary">SIGN UP</button>
        </form>
      </section>
    </main>
    HTML;
}

function renderVerifyView(string $email = 'example@gmail.com'): string {
    $safeEmail = htmlspecialchars($email);
    return <<<HTML
    <main class="app-shell">
      <div class="gb-auth-header">
        <div style="display:flex;justify-content:flex-start;">
          <a href="?page=login" class="gb-icon-circle" style="background:#FFFFFF;" aria-label="Back">&lt;</a>
        </div>
        <h1 style="font-size:28px;font-weight:800;margin:8px 0 6px;">Verification</h1>
        <p style="font-size:14px;color:rgba(255,255,255,0.72);margin:0;">We have sent a code to your email<br><strong>{$safeEmail}</strong></p>
      </div>
      <section class="gb-auth-sheet">
        <div style="display:flex;justify-content:space-between;margin-bottom:12px;font-size:13px;">
          <span class="gb-field-label" style="margin:0;">Code</span>
          <span><u>Resend</u> in.50sec</span>
        </div>
        <form method="post" action="?action=verify">
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:28px;">
            <input name="otp[]" maxlength="1" value="2" class="gb-field-input" style="text-align:center;font-weight:800;font-size:18px;margin:0;">
            <input name="otp[]" maxlength="1" value="0" class="gb-field-input" style="text-align:center;font-weight:800;font-size:18px;margin:0;">
            <input name="otp[]" maxlength="1" value="1" class="gb-field-input" style="text-align:center;font-weight:800;font-size:18px;margin:0;">
            <input name="otp[]" maxlength="1" value="5" class="gb-field-input" style="text-align:center;font-weight:800;font-size:18px;margin:0;">
          </div>
          <button type="submit" class="gb-btn-primary">VERIFY</button>
        </form>
      </section>
    </main>
    HTML;
}
