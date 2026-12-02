<?php
declare(strict_types=1);

/**
 * Goo Basreng — Reusable Brand Logo Component
 * File: components/logo.php
 */
function renderGooBasrengLogo(int $width = 220): string {
    return <<<HTML
    <div style="text-align:center;">
      <svg width="{$width}" viewBox="0 0 260 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Goo Basreng">
        <path d="M84 52C84 28 105 12 130 12C155 12 176 28 176 52L84 52Z" fill="#FF7622"/>
        <circle cx="130" cy="8" r="5" fill="#FF7622"/>
        <rect x="74" y="64" width="112" height="7" rx="3.5" fill="#FF7622"/>
        <ellipse cx="130" cy="59" rx="34" ry="8" fill="#F5A142"/>
        <path d="M54 58C48 48 54 38 62 42" stroke="#E04444" stroke-width="4" stroke-linecap="round"/>
        <text x="130" y="102" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="30" fill="#121223">
          goo <tspan fill="#FF7622">basreng</tspan>
        </text>
        <line x1="88" y1="116" x2="172" y2="116" stroke="#F8B968" stroke-width="2" stroke-dasharray="14 8"/>
      </svg>
    </div>
    HTML;
}
