/**
 * Procedural Pixel Art SVGs
 * - Player Avatar Portrait (retro developer sprite with headset)
 * - Inventory Skill Icons
 * - Project Cartridge Cover Banners (tailored to each CV project)
 */
window.PixelSprites = (function () {
  function avatarSVG() {
    return `
      <svg viewBox="0 0 24 24" shape-rendering="crispEdges" role="img" aria-label="Pixel art developer avatar">
        <!-- Background glow blocks -->
        <rect width="24" height="24" fill="#0d1228"/>
        <rect x="2" y="2" width="2" height="2" fill="#1c2752"/>
        <rect x="20" y="3" width="1" height="1" fill="#45d9fd"/>
        <rect x="4" y="18" width="1" height="1" fill="#ffd166"/>
        <rect x="19" y="16" width="2" height="2" fill="#1c2752"/>

        <!-- Headset band -->
        <rect x="6" y="4" width="12" height="1" fill="#45d9fd"/>
        <rect x="5" y="5" width="1" height="7" fill="#45d9fd"/>
        <rect x="18" y="5" width="1" height="7" fill="#45d9fd"/>

        <!-- Hair -->
        <rect x="7" y="5" width="10" height="3" fill="#1a1d2e"/>
        <rect x="6" y="6" width="1" height="4" fill="#1a1d2e"/>
        <rect x="17" y="6" width="1" height="4" fill="#1a1d2e"/>
        <rect x="8" y="5" width="3" height="1" fill="#323859"/>

        <!-- Face / Skin -->
        <rect x="7" y="8" width="10" height="6" fill="#e8b896"/>
        <rect x="8" y="14" width="8" height="1" fill="#d9a37e"/>

        <!-- Eyes (pixel glasses style) -->
        <rect x="8" y="10" width="3" height="2" fill="#12162b"/>
        <rect x="13" y="10" width="3" height="2" fill="#12162b"/>
        <rect x="9" y="10" width="1" height="1" fill="#45d9fd"/>
        <rect x="14" y="10" width="1" height="1" fill="#45d9fd"/>
        <rect x="11" y="10" width="2" height="1" fill="#12162b"/>

        <!-- Smile -->
        <rect x="10" y="13" width="4" height="1" fill="#a86a52"/>

        <!-- Ear cups + mic -->
        <rect x="4" y="8" width="2" height="4" fill="#ff5e78"/>
        <rect x="18" y="8" width="2" height="4" fill="#ff5e78"/>
        <rect x="5" y="12" width="1" height="2" fill="#ffd166"/>
        <rect x="6" y="13" width="2" height="1" fill="#ffd166"/>

        <!-- Neck & Collar -->
        <rect x="10" y="15" width="4" height="2" fill="#d9a37e"/>

        <!-- Hoodie / Arcade Jacket -->
        <rect x="5" y="17" width="14" height="7" fill="#1f2c5c"/>
        <rect x="7" y="17" width="10" height="7" fill="#273a7a"/>
        <rect x="10" y="17" width="4" height="2" fill="#0d1228"/>
        <rect x="9" y="17" width="1" height="5" fill="#45d9fd"/>
        <rect x="14" y="17" width="1" height="5" fill="#45d9fd"/>
        <rect x="6" y="20" width="2" height="1" fill="#38f9a7"/>
        <rect x="16" y="20" width="2" height="1" fill="#ffd166"/>
        <!-- Shoulder highlight -->
        <rect x="5" y="17" width="2" height="1" fill="#45d9fd"/>
        <rect x="17" y="17" width="2" height="1" fill="#45d9fd"/>
      </svg>
    `;
  }

  function skillIcon(name) {
    const map = {
      html: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M2 1h12l-1 12-5 2-5-2z" fill="#ff6b4a"/><path d="M8 2h5l-.8 10-4.2 1.6z" fill="#ff8f70"/><path d="M5 4h6v2H7v1h4v4l-3 1-3-1V9h2v1l1 .3 1-.3V9H5z" fill="#fff"/></svg>`,
      css: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M2 1h12l-1 12-5 2-5-2z" fill="#29a9ff"/><path d="M8 2h5l-.8 10-4.2 1.6z" fill="#63c5ff"/><path d="M5 4h6v2H7v1h4v4l-3 1-3-1V9h2v1l1 .3 1-.3V9H5z" fill="#fff"/></svg>`,
      js: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="1" y="1" width="14" height="14" fill="#ffd166"/><rect x="5" y="6" width="2" height="6" fill="#181204"/><rect x="3" y="11" width="4" height="1" fill="#181204"/><rect x="9" y="6" width="4" height="1.5" fill="#181204"/><rect x="9" y="6" width="1.5" height="3.5" fill="#181204"/><rect x="9" y="8.5" width="4" height="1.5" fill="#181204"/><rect x="11.5" y="9" width="1.5" height="3.5" fill="#181204"/><rect x="9" y="11" width="4" height="1.5" fill="#181204"/></svg>`,
      react: `<svg viewBox="0 0 16 16" fill="none"><ellipse cx="8" cy="8" rx="6.5" ry="2.6" stroke="#45d9fd" stroke-width="1.4"/><ellipse cx="8" cy="8" rx="6.5" ry="2.6" transform="rotate(60 8 8)" stroke="#45d9fd" stroke-width="1.4"/><ellipse cx="8" cy="8" rx="6.5" ry="2.6" transform="rotate(120 8 8)" stroke="#45d9fd" stroke-width="1.4"/><circle cx="8" cy="8" r="1.6" fill="#45d9fd"/></svg>`,
      next: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="#0d1022" stroke="#f1f4ff" stroke-width="1.3"/><path d="M5.2 11V5l6.8 8.2" stroke="#f1f4ff" stroke-width="1.4" fill="none"/><line x1="10.8" y1="5" x2="10.8" y2="9.4" stroke="#f1f4ff" stroke-width="1.4"/></svg>`,
      node: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><polygon points="8,1 14,4.5 14,11.5 8,15 2,11.5 2,4.5" fill="#1b3a2e" stroke="#38f9a7" stroke-width="1.3"/><rect x="6" y="5" width="4" height="6" fill="#38f9a7"/><rect x="7" y="6" width="2" height="4" fill="#1b3a2e"/></svg>`,
      nest: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="2" y="3" width="12" height="10" fill="#ff5e78"/><rect x="4" y="5" width="3" height="6" fill="#0d1022"/><rect x="9" y="5" width="3" height="6" fill="#0d1022"/><rect x="6" y="7" width="4" height="2" fill="#0d1022"/></svg>`,
      dotnet: `<svg viewBox="0 0 16 16"><rect x="1.5" y="1.5" width="13" height="13" fill="#512bd4" stroke="#b388ff" stroke-width="1.2"/><text x="8" y="10.6" text-anchor="middle" fill="#fff" font-size="6.2" font-family="monospace" font-weight="bold">NET</text></svg>`,
      ef: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="2" y="2" width="12" height="3" fill="#38f9a7"/><rect x="2" y="6.5" width="12" height="3" fill="#45d9fd"/><rect x="2" y="11" width="12" height="3" fill="#b388ff"/></svg>`,
      code: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M5 4L2 8l3 4M11 4l3 4-3 4M9 3L7 13" stroke="#ffd166" stroke-width="1.6" fill="none"/></svg>`,
      csharp: `<svg viewBox="0 0 16 16"><rect x="1.5" y="1.5" width="13" height="13" fill="#3d217a" stroke="#b388ff" stroke-width="1.2"/><text x="8" y="10.8" text-anchor="middle" fill="#ffd166" font-size="7" font-family="monospace" font-weight="bold">C#</text></svg>`,
      cpp: `<svg viewBox="0 0 16 16"><rect x="1.5" y="1.5" width="13" height="13" fill="#133a6b" stroke="#45d9fd" stroke-width="1.2"/><text x="8" y="10.6" text-anchor="middle" fill="#fff" font-size="5.8" font-family="monospace" font-weight="bold">C++</text></svg>`,
      db: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="4" rx="5.5" ry="2.2" fill="#ff5e78"/><path d="M2.5 4v8c0 1.2 2.5 2.2 5.5 2.2s5.5-1 5.5-2.2V4" fill="#6b2538" stroke="#ff5e78" stroke-width="1.2"/><path d="M2.5 8c0 1.2 2.5 2.2 5.5 2.2s5.5-1 5.5-2.2" fill="none" stroke="#ff5e78" stroke-width="1.2"/></svg>`,
      pg: `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="4" rx="5.5" ry="2.2" fill="#45d9fd"/><path d="M2.5 4v8c0 1.2 2.5 2.2 5.5 2.2s5.5-1 5.5-2.2V4" fill="#193b5c" stroke="#b388ff" stroke-width="1.2"/><path d="M2.5 8c0 1.2 2.5 2.2 5.5 2.2s5.5-1 5.5-2.2" fill="none" stroke="#45d9fd" stroke-width="1.2"/></svg>`,
      git: `<svg viewBox="0 0 16 16"><polygon points="8,1 15,8 8,15 1,8" fill="#ff5e78"/><circle cx="8" cy="5.5" r="1.4" fill="#fff"/><circle cx="8" cy="10.5" r="1.4" fill="#fff"/><circle cx="11" cy="8" r="1.4" fill="#fff"/><line x1="8" y1="5.5" x2="8" y2="10.5" stroke="#fff" stroke-width="1.2"/><line x1="8" y1="6" x2="11" y2="8" stroke="#fff" stroke-width="1.2"/></svg>`,
      github: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="3" y="4" width="10" height="8" fill="#f1f4ff"/><rect x="3" y="2" width="2" height="2" fill="#f1f4ff"/><rect x="11" y="2" width="2" height="2" fill="#f1f4ff"/><rect x="5" y="7" width="2" height="2" fill="#0d1022"/><rect x="9" y="7" width="2" height="2" fill="#0d1022"/><rect x="5" y="12" width="2" height="2" fill="#f1f4ff"/><rect x="9" y="12" width="2" height="2" fill="#f1f4ff"/></svg>`,
      vscode: `<svg viewBox="0 0 16 16"><path d="M11.5 1.5l3 1.5v10l-3 1.5-5-4.5-3.2 2.5-1.8-1v-7l1.8-1L6.5 6z" fill="#29a9ff"/><polygon points="11.5,4.2 8.2,8 11.5,11.8" fill="#0d1022"/></svg>`,
      vs: `<svg viewBox="0 0 16 16"><rect x="1.5" y="2" width="13" height="12" fill="#2e186a" stroke="#b388ff" stroke-width="1.2"/><path d="M3.5 11l3-6 2 3.5 4-4v7l-4-3.5-2 3z" fill="#b388ff"/></svg>`,
      codeblocks: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="2" y="2" width="5.5" height="5.5" rx="1" fill="#ff5e78"/><rect x="8.5" y="2" width="5.5" height="5.5" rx="1" fill="#38f9a7"/><rect x="2" y="8.5" width="5.5" height="5.5" rx="1" fill="#ffd166"/><rect x="8.5" y="8.5" width="5.5" height="5.5" rx="1" fill="#45d9fd"/></svg>`,
      opengl: `<svg viewBox="0 0 16 16"><polygon points="8,1.5 14,5 14,11 8,14.5 2,11 2,5" fill="#102242" stroke="#ffd166" stroke-width="1.2"/><polygon points="8,3.5 12,9.8 4,9.8" fill="#38f9a7"/><line x1="8" y1="3.5" x2="8" y2="12.5" stroke="#45d9fd" stroke-width="1"/></svg>`,
    };
    return map[name] || map.code;
  }

  function projectBanner(spriteKey) {
    const scenes = {
      research: `
        <svg viewBox="0 0 320 180" shape-rendering="crispEdges">
          <defs>
            <linearGradient id="bgRes" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0b1530"/>
              <stop offset="100%" stop-color="#142b52"/>
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill="url(#bgRes)"/>
          <!-- Grid floor -->
          <g stroke="#20427a" stroke-width="1" opacity="0.6">
            <line x1="0" y1="140" x2="320" y2="140"/>
            <line x1="0" y1="160" x2="320" y2="160"/>
            <line x1="60" y1="120" x2="20" y2="180"/>
            <line x1="160" y1="120" x2="160" y2="180"/>
            <line x1="260" y1="120" x2="300" y2="180"/>
          </g>
          <!-- Neural links -->
          <g stroke="#45d9fd" stroke-width="2" opacity="0.7">
            <line x1="78" y1="54" x2="160" y2="86"/>
            <line x1="242" y1="48" x2="160" y2="86"/>
            <line x1="90" y1="124" x2="160" y2="86"/>
            <line x1="234" y1="126" x2="160" y2="86"/>
          </g>
          <!-- Nodes -->
          <rect x="70" y="46" width="16" height="16" fill="#0d1022" stroke="#38f9a7" stroke-width="3"/>
          <rect x="234" y="40" width="16" height="16" fill="#0d1022" stroke="#ffd166" stroke-width="3"/>
          <rect x="82" y="116" width="16" height="16" fill="#0d1022" stroke="#b388ff" stroke-width="3"/>
          <rect x="226" y="118" width="16" height="16" fill="#0d1022" stroke="#45d9fd" stroke-width="3"/>
          <!-- Central Document & Magnifier -->
          <rect x="128" y="40" width="64" height="84" fill="#f1f4ff" stroke="#000" stroke-width="4"/>
          <rect x="138" y="54" width="44" height="6" fill="#45d9fd"/>
          <rect x="138" y="68" width="38" height="4" fill="#2b3563"/>
          <rect x="138" y="78" width="44" height="4" fill="#2b3563"/>
          <rect x="138" y="88" width="30" height="4" fill="#2b3563"/>
          <rect x="138" y="102" width="24" height="8" fill="#38f9a7"/>
          <!-- Magnifier -->
          <circle cx="192" cy="96" r="18" fill="rgba(69,217,253,0.22)" stroke="#ffd166" stroke-width="5"/>
          <rect x="204" y="108" width="22" height="8" transform="rotate(45 204 108)" fill="#ffd166" stroke="#000" stroke-width="2"/>
          <!-- Status text -->
          <text x="16" y="24" fill="#38f9a7" font-family="monospace" font-size="11" font-weight="bold">AI://RESEARCH.ENGINE</text>
          <text x="226" y="24" fill="#ffd166" font-family="monospace" font-size="10">PDF + WEB</text>
        </svg>
      `,

      sadie: `
        <svg viewBox="0 0 320 180" shape-rendering="crispEdges" class="sadie-svg">
          <defs>
            <linearGradient id="bgSadie" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0b1f24"/>
              <stop offset="100%" stop-color="#11343a"/>
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill="url(#bgSadie)"/>
          <!-- Audio waveform bars -->
          <g fill="#38f9a7" opacity="0.45">
            <rect x="26" y="90" width="8" height="20"/>
            <rect x="40" y="76" width="8" height="48"/>
            <rect x="54" y="64" width="8" height="72"/>
            <rect x="68" y="84" width="8" height="32"/>
            <rect x="244" y="82" width="8" height="36"/>
            <rect x="258" y="62" width="8" height="76"/>
            <rect x="272" y="74" width="8" height="52"/>
            <rect x="286" y="90" width="8" height="20"/>
          </g>
          <!-- Robot Head -->
          <rect x="154" y="20" width="12" height="16" fill="#ffd166"/>
          <rect x="150" y="12" width="20" height="10" fill="#ff5e78"/>
          <rect x="102" y="36" width="116" height="98" fill="#182740" stroke="#38f9a7" stroke-width="5"/>
          <rect x="116" y="50" width="88" height="62" fill="#09111e" stroke="#45d9fd" stroke-width="3"/>
          <!-- Eyes (gaze-tracking pupils updated in main.js) -->
          <rect x="128" y="64" width="24" height="24" fill="#132c3d" stroke="#38f9a7" stroke-width="2"/>
          <rect x="168" y="64" width="24" height="24" fill="#132c3d" stroke="#38f9a7" stroke-width="2"/>
          <rect class="sadie-pupil" data-cx="136" data-cy="72" x="136" y="72" width="8" height="8" fill="#38f9a7"/>
          <rect class="sadie-pupil" data-cx="176" data-cy="72" x="176" y="72" width="8" height="8" fill="#38f9a7"/>
          <!-- Mouth -->
          <rect x="142" y="98" width="36" height="5" fill="#45d9fd"/>
          <rect x="136" y="94" width="6" height="5" fill="#45d9fd"/>
          <rect x="178" y="94" width="6" height="5" fill="#45d9fd"/>
          <!-- Ears -->
          <rect x="90" y="68" width="12" height="32" fill="#45d9fd"/>
          <rect x="218" y="68" width="12" height="32" fill="#45d9fd"/>
          <!-- Collar & Label -->
          <rect x="126" y="138" width="68" height="22" fill="#0d1022" stroke="#38f9a7" stroke-width="2"/>
          <text x="160" y="153" text-anchor="middle" fill="#ffd166" font-family="monospace" font-size="11" font-weight="bold">SADIE BOT</text>
          <text x="16" y="24" fill="#45d9fd" font-family="monospace" font-size="10">GAZE-TRACKING</text>
        </svg>
      `,

      glitch: `
        <svg viewBox="0 0 320 180" shape-rendering="crispEdges">
          <defs>
            <linearGradient id="bgGlitch" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#1f1136"/>
              <stop offset="100%" stop-color="#361840"/>
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill="url(#bgGlitch)"/>
          <!-- Glitch scan bars -->
          <rect x="0" y="34" width="120" height="4" fill="#45d9fd" opacity="0.35"/>
          <rect x="210" y="142" width="110" height="4" fill="#ff5e78" opacity="0.45"/>
          <!-- Shop Awning -->
          <rect x="64" y="36" width="192" height="22" fill="#ff5e78" stroke="#000" stroke-width="3"/>
          <rect x="86" y="36" width="22" height="22" fill="#ffd166"/>
          <rect x="130" y="36" width="22" height="22" fill="#ffd166"/>
          <rect x="174" y="36" width="22" height="22" fill="#ffd166"/>
          <rect x="218" y="36" width="22" height="22" fill="#ffd166"/>
          <!-- Storefront Frame -->
          <rect x="74" y="58" width="172" height="92" fill="#0d1022" stroke="#ffd166" stroke-width="4"/>
          <!-- Pixel Gamepad inside showcase -->
          <rect x="114" y="84" width="92" height="42" fill="#2a335c" stroke="#45d9fd" stroke-width="3"/>
          <rect x="114" y="114" width="20" height="20" fill="#2a335c" stroke="#45d9fd" stroke-width="3"/>
          <rect x="186" y="114" width="20" height="20" fill="#2a335c" stroke="#45d9fd" stroke-width="3"/>
          <!-- D-Pad -->
          <rect x="128" y="100" width="22" height="8" fill="#0d1022"/>
          <rect x="135" y="93" width="8" height="22" fill="#0d1022"/>
          <!-- Buttons -->
          <rect x="174" y="96" width="9" height="9" fill="#38f9a7"/>
          <rect x="186" y="104" width="9" height="9" fill="#ff5e78"/>
          <rect x="152" y="104" width="14" height="5" fill="#ffd166"/>
          <!-- Neon price tag -->
          <rect x="206" y="66" width="34" height="16" fill="#38f9a7"/>
          <text x="223" y="78" text-anchor="middle" fill="#062115" font-family="monospace" font-size="10" font-weight="bold">SHOP</text>
          <text x="160" y="24" text-anchor="middle" fill="#ffd166" font-family="monospace" font-size="12" font-weight="bold">THE GLITCH // STORE</text>
        </svg>
      `,

      fighter: `
        <svg viewBox="0 0 320 180" shape-rendering="crispEdges">
          <defs>
            <linearGradient id="bgFight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2c0d24"/>
              <stop offset="68%" stop-color="#6e1d35"/>
              <stop offset="100%" stop-color="#190c18"/>
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill="url(#bgFight)"/>
          <!-- Blood Moon / Arcade Sun -->
          <circle cx="160" cy="86" r="46" fill="#ffd166" opacity="0.24"/>
          <circle cx="160" cy="86" r="34" fill="#ff5e78" opacity="0.45"/>
          <!-- Health Bars -->
          <rect x="18" y="16" width="114" height="12" fill="#0d1022" stroke="#f1f4ff" stroke-width="2"/>
          <rect x="20" y="18" width="96" height="8" fill="#38f9a7"/>
          <rect x="188" y="16" width="114" height="12" fill="#0d1022" stroke="#f1f4ff" stroke-width="2"/>
          <rect x="210" y="18" width="90" height="8" fill="#ff5e78"/>
          <text x="160" y="26" text-anchor="middle" fill="#ffd166" font-family="monospace" font-size="12" font-weight="bold">KO</text>
          <!-- Arena Floor -->
          <rect x="0" y="142" width="320" height="38" fill="#140c1f"/>
          <rect x="0" y="142" width="320" height="4" fill="#ff5e78"/>
          <!-- Fighter 1 Silhouette (Left) -->
          <g fill="#09070f">
            <rect x="78" y="68" width="18" height="18"/>
            <rect x="72" y="86" width="28" height="28"/>
            <rect x="100" y="90" width="30" height="9"/>
            <rect x="66" y="114" width="14" height="28"/>
            <rect x="88" y="114" width="14" height="28"/>
          </g>
          <rect x="82" y="74" width="12" height="3" fill="#45d9fd"/>
          <rect x="128" y="88" width="10" height="12" fill="#45d9fd"/>
          <!-- Clash spark -->
          <polygon points="160,72 166,88 182,92 166,98 160,116 154,98 138,92 154,88" fill="#ffd166"/>
          <!-- Fighter 2 Silhouette (Right) -->
          <g fill="#09070f">
            <rect x="224" y="68" width="18" height="18"/>
            <rect x="218" y="86" width="28" height="28"/>
            <rect x="190" y="90" width="28" height="9"/>
            <rect x="218" y="114" width="14" height="28"/>
            <rect x="240" y="114" width="14" height="28"/>
          </g>
          <rect x="226" y="74" width="12" height="3" fill="#ff5e78"/>
          <rect x="182" y="88" width="10" height="12" fill="#ff5e78"/>
          <text x="160" y="166" text-anchor="middle" fill="#ffd166" font-family="monospace" font-size="10">BEST OF 3 · 5 FIGHTERS · OPENGL</text>
        </svg>
      `,

      city: `
        <svg viewBox="0 0 320 180" shape-rendering="crispEdges">
          <defs>
            <linearGradient id="bgCity" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#090d24"/>
              <stop offset="100%" stop-color="#192854"/>
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill="url(#bgCity)"/>
          <!-- Stars & Moon -->
          <rect x="34" y="24" width="3" height="3" fill="#fff"/>
          <rect x="92" y="34" width="2" height="2" fill="#45d9fd"/>
          <rect x="200" y="20" width="3" height="3" fill="#fff"/>
          <rect x="272" y="38" width="2" height="2" fill="#ffd166"/>
          <circle cx="268" cy="46" r="18" fill="#ffd166"/>
          <circle cx="275" cy="42" r="15" fill="#10183a"/>
          <!-- Back Skyline -->
          <rect x="16" y="82" width="36" height="68" fill="#111a3a"/>
          <rect x="64" y="54" width="42" height="96" fill="#131d42"/>
          <rect x="122" y="38" width="46" height="112" fill="#172452"/>
          <rect x="182" y="62" width="40" height="88" fill="#121b3d"/>
          <rect x="236" y="76" width="52" height="74" fill="#15214a"/>
          <!-- Lit Windows -->
          <g fill="#ffd166">
            <rect x="24" y="92" width="6" height="6"/><rect x="38" y="92" width="6" height="6"/>
            <rect x="24" y="106" width="6" height="6"/><rect x="38" y="120" width="6" height="6"/>
            <rect x="74" y="66" width="6" height="6"/><rect x="88" y="66" width="6" height="6"/>
            <rect x="74" y="82" width="6" height="6"/><rect x="88" y="98" width="6" height="6"/>
            <rect x="132" y="50" width="7" height="6"/><rect x="150" y="50" width="7" height="6"/>
            <rect x="132" y="66" width="7" height="6"/><rect x="150" y="82" width="7" height="6"/>
            <rect x="132" y="98" width="7" height="6"/>
            <rect x="192" y="76" width="6" height="6"/><rect x="206" y="92" width="6" height="6"/>
            <rect x="248" y="88" width="6" height="6"/><rect x="268" y="104" width="6" height="6"/>
          </g>
          <g fill="#45d9fd">
            <rect x="144" y="24" width="3" height="14"/>
            <rect x="150" y="66" width="7" height="6"/><rect x="132" y="82" width="7" height="6"/>
            <rect x="88" y="82" width="6" height="6"/><rect x="262" y="88" width="6" height="6"/>
          </g>
          <!-- Road & Cars -->
          <rect x="0" y="146" width="320" height="34" fill="#0d1122"/>
          <rect x="0" y="146" width="320" height="3" fill="#38f9a7"/>
          <rect x="16" y="162" width="22" height="3" fill="#ffd166"/>
          <rect x="76" y="162" width="22" height="3" fill="#ffd166"/>
          <rect x="136" y="162" width="22" height="3" fill="#ffd166"/>
          <rect x="196" y="162" width="22" height="3" fill="#ffd166"/>
          <rect x="256" y="162" width="22" height="3" fill="#ffd166"/>
          <!-- Pixel Car 1 -->
          <rect x="52" y="150" width="28" height="10" fill="#ff5e78"/>
          <rect x="58" y="144" width="14" height="6" fill="#ff5e78"/>
          <rect x="76" y="152" width="4" height="4" fill="#ffd166"/>
          <!-- Pixel Car 2 -->
          <rect x="218" y="151" width="28" height="10" fill="#45d9fd"/>
          <rect x="224" y="145" width="14" height="6" fill="#45d9fd"/>
          <rect x="218" y="153" width="4" height="4" fill="#fff"/>
          <text x="16" y="24" fill="#38f9a7" font-family="monospace" font-size="10">OPENGL 2D SIMULATION</text>
        </svg>
      `,

      mobile: `
        <svg viewBox="0 0 320 180" shape-rendering="crispEdges">
          <defs>
            <linearGradient id="bgMob" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#111936"/>
              <stop offset="100%" stop-color="#211847"/>
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill="url(#bgMob)"/>
          <!-- Floating blocks -->
          <rect x="42" y="54" width="16" height="16" fill="#45d9fd" opacity="0.25"/>
          <rect x="254" y="46" width="20" height="20" fill="#b388ff" opacity="0.25"/>
          <rect x="242" y="124" width="14" height="14" fill="#38f9a7" opacity="0.25"/>
          <!-- Phone Device -->
          <rect x="116" y="16" width="88" height="148" fill="#0d1022" stroke="#b388ff" stroke-width="5"/>
          <rect x="124" y="28" width="72" height="114" fill="#132044"/>
          <rect x="148" y="20" width="24" height="4" fill="#495899"/>
          <rect x="154" y="148" width="12" height="8" fill="#45d9fd"/>
          <!-- Flutter-inspired pixel chevron gem -->
          <polygon points="160,48 182,70 170,82 148,60" fill="#45d9fd"/>
          <polygon points="160,74 182,96 170,108 148,86" fill="#38f9a7"/>
          <polygon points="148,86 160,98 148,110 136,98" fill="#b388ff"/>
          <!-- App UI bars -->
          <rect x="134" y="118" width="52" height="6" fill="#ffd166"/>
          <rect x="134" y="128" width="36" height="5" fill="#495899"/>
          <text x="16" y="24" fill="#b388ff" font-family="monospace" font-size="10">FLUTTER / DART</text>
        </svg>
      `,
    };
    return scenes[spriteKey] || scenes.research;
  }

  return {
    avatarSVG,
    skillIcon,
    projectBanner,
  };
})();
