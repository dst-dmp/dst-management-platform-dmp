export function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 560 560"
      role="img"
      aria-labelledby="hero-art-title hero-art-desc"
    >
      <title id="hero-art-title">DMP 服务器世界</title>
      <desc id="hero-art-desc">
        一座浮空的小岛，岛上有服务器、树和营火，周围漂浮着房间、玩家与云同步信息。
      </desc>

      <defs>
        <radialGradient id="artGlow">
          <stop offset="0%" style={{ stopColor: 'var(--art-accent)', stopOpacity: 0.34 }} />
          <stop offset="100%" style={{ stopColor: 'var(--art-accent)', stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id="artIslandTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--art-surface-2)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--art-surface)' }} />
        </linearGradient>
        <linearGradient id="artIslandSide" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--art-side)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--art-deep)' }} />
        </linearGradient>
        <linearGradient id="artTower" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--art-surface-2)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--art-surface)' }} />
        </linearGradient>
        <linearGradient id="artFlame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" style={{ stopColor: 'var(--art-accent-2)' }} />
          <stop offset="100%" style={{ stopColor: '#ffbf47' }} />
        </linearGradient>
      </defs>

      <ellipse className="art-glow" cx="280" cy="300" rx="216" ry="184" fill="url(#artGlow)" />

      <g className="art-orbit">
        <ellipse
          cx="280"
          cy="300"
          rx="236"
          ry="112"
          transform="rotate(-14 280 300)"
          className="art-orbit-line"
        />
        <circle cx="512" cy="300" r="4" className="art-orbit-dot" />
        <circle cx="48" cy="300" r="2.5" className="art-orbit-dot art-orbit-dot-sm" />
      </g>

      <ellipse className="art-ground-shadow" cx="280" cy="498" rx="124" ry="17" />

      <path className="art-link" d="M168 206 C190 232 212 260 230 286" />
      <path className="art-link" d="M386 182 C364 208 348 238 338 268" />
      <path className="art-link" d="M392 414 C374 392 358 372 346 352" />
      <path className="art-link" d="M326 414 C320 398 316 384 312 372" />

      <g className="art-scene">
        <path
          className="art-island-underside"
          d="M198 372 C220 414 248 446 280 464 C312 446 340 414 362 372 C338 390 310 400 280 400 C250 400 222 390 198 372 Z"
        />
        <path
          className="art-island-side"
          d="M168 330 C198 362 240 378 280 378 C320 378 362 362 392 330 L392 344 C362 376 320 392 280 392 C240 392 198 376 168 344 Z"
          fill="url(#artIslandSide)"
        />
        <path
          className="art-island-top"
          d="M168 330 C198 298 240 282 280 282 C320 282 362 298 392 330 C362 362 320 378 280 378 C240 378 198 362 168 330 Z"
          fill="url(#artIslandTop)"
        />
        <path
          className="art-island-rim"
          d="M168 330 C198 298 240 282 280 282 C320 282 362 298 392 330"
        />

        <path className="art-crystal-shard" d="M242 398 L250 430 L258 400 Z" />
        <path className="art-crystal-shard art-crystal-shard-2" d="M302 402 L310 436 L318 404 Z" />

        <g className="art-tree art-tree-left">
          <rect x="207" y="306" width="6" height="24" rx="3" className="art-trunk" />
          <path d="M210 262 L230 306 L190 306 Z" className="art-canopy" />
          <path d="M210 282 L236 322 L184 322 Z" className="art-canopy art-canopy-2" />
        </g>

        <g className="art-tree art-tree-right">
          <rect x="345" y="312" width="6" height="18" rx="3" className="art-trunk" />
          <path d="M348 272 L366 310 L330 310 Z" className="art-canopy" />
          <path d="M348 290 L372 326 L324 326 Z" className="art-canopy art-canopy-2" />
        </g>

        <g className="art-tower">
          <rect x="240" y="238" width="80" height="24" rx="12" className="art-dmp-badge" />
          <text x="280" y="254" className="art-dmp-text" textAnchor="middle">
            DMP
          </text>
          <line x1="280" y1="262" x2="280" y2="294" className="art-dmp-line" />
          <circle cx="280" cy="294" r="2.4" className="art-dmp-dot" />

          <rect x="230" y="298" width="100" height="28" rx="9" className="art-tower-body" fill="url(#artTower)" />
          <rect x="238" y="304" width="60" height="3" rx="1.5" className="art-slot" />
          <rect x="238" y="310" width="60" height="3" rx="1.5" className="art-slot" />
          <rect x="238" y="316" width="60" height="3" rx="1.5" className="art-slot" />
          <circle cx="310" cy="305" r="2.1" className="art-led" />
          <circle cx="310" cy="311" r="2.1" className="art-led art-led-green" />
          <circle cx="310" cy="317" r="2.1" className="art-led" />
          <circle cx="318" cy="311" r="11" className="art-core-ring" />
          <circle cx="318" cy="311" r="6" className="art-core" />
          <line x1="318" y1="298" x2="318" y2="282" className="art-antenna" />
          <circle cx="318" cy="280" r="2.4" className="art-antenna-dot" />
        </g>

        <g className="art-fire">
          <circle cx="280" cy="352" r="22" className="art-fire-glow" />
          <rect x="264" y="352" width="32" height="5" rx="2.5" className="art-log" transform="rotate(-12 280 354)" />
          <rect x="264" y="352" width="32" height="5" rx="2.5" className="art-log" transform="rotate(12 280 354)" />
          <path
            className="art-flame"
            d="M280 330 C288 340 291 348 285 354 C282 357 278 357 275 354 C269 348 272 340 280 330 Z"
            fill="url(#artFlame)"
          />
        </g>
      </g>

      <g className="art-card art-card-a">
        <rect x="36" y="148" width="132" height="56" rx="14" className="art-card-bg" />
        <circle cx="52" cy="166" r="3" className="art-dot art-dot-a" />
        <text x="64" y="170" className="art-card-title">
          房间
        </text>
        <text x="64" y="188" className="art-card-sub">
          秋季战神冲冲冲
        </text>
      </g>

      <g className="art-card art-card-b">
        <rect x="386" y="126" width="100" height="56" rx="14" className="art-card-bg" />
        <circle cx="402" cy="144" r="3" className="art-dot art-dot-b" />
        <text x="414" y="148" className="art-card-title">
          在线玩家
        </text>
        <text x="414" y="166" className="art-card-sub">
          (26/32)
        </text>
      </g>

      <g className="art-card art-card-c">
        <rect x="392" y="394" width="140" height="56" rx="14" className="art-card-bg" />
        <circle cx="408" cy="412" r="3" className="art-dot art-dot-c" />
        <text x="420" y="416" className="art-card-title">
          云同步
        </text>
        <text x="420" y="434" className="art-card-sub">
          4 条云数据已就绪
        </text>
      </g>

      <g className="art-card art-card-d">
        <rect x="76" y="414" width="108" height="56" rx="14" className="art-card-bg" />
        <circle cx="92" cy="432" r="3" className="art-dot art-dot-a" />
        <text x="104" y="436" className="art-card-title">
          模组
        </text>
        <text x="104" y="454" className="art-card-sub">
          9 个已启用
        </text>
      </g>

      <g transform="translate(122 254)">
        <g className="art-crystal art-crystal-1">
          <path d="M0 -14 L12 -4 L0 8 L-12 -4 Z" className="art-crystal-face" />
          <path d="M-12 -4 L0 8 L0 22 L-12 10 Z" className="art-crystal-side" />
          <path d="M12 -4 L0 8 L0 22 L12 10 Z" className="art-crystal-side art-crystal-side-2" />
        </g>
      </g>

      <g transform="translate(438 262) scale(.8)">
        <g className="art-crystal art-crystal-2">
          <path d="M0 -14 L12 -4 L0 8 L-12 -4 Z" className="art-crystal-face" />
          <path d="M-12 -4 L0 8 L0 22 L-12 10 Z" className="art-crystal-side" />
          <path d="M12 -4 L0 8 L0 22 L12 10 Z" className="art-crystal-side art-crystal-side-2" />
        </g>
      </g>

      <circle cx="92" cy="128" r="2.4" className="art-particle" />
      <circle cx="472" cy="112" r="3" className="art-particle art-particle-2" />
      <circle cx="58" cy="322" r="2" className="art-particle art-particle-3" />
      <circle cx="506" cy="338" r="2.4" className="art-particle art-particle-4" />
      <circle cx="148" cy="448" r="2" className="art-particle art-particle-2" />
    </svg>
  );
}
