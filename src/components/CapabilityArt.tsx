import { useId, type ReactNode } from 'react';

/**
 * Theme-aware product illustrations for the capability specimen card.
 * They intentionally share one "window" frame so the six scenes read as
 * screenshots of the same product rather than unrelated artwork.
 */

const ink = 'var(--art-ink)';
const muted = 'var(--art-muted)';
const line = 'var(--art-line)';
const surface = 'var(--art-surface)';
const surface2 = 'var(--art-surface-2)';
const accent = 'var(--art-accent)';
const accent2 = 'var(--art-accent-2)';
const code = 'var(--art-code)';
const codeInk = 'var(--art-code-ink)';
const codeMuted = 'var(--art-code-muted)';
const codeLine = 'var(--art-code-line)';
const ok = 'var(--art-ok)';
const mono = { fontFamily: 'var(--font-mono)' } as const;

function Frame({
  index,
  label,
  children,
}: {
  index: number;
  label: string;
  children: ReactNode;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const bgId = `cap-bg-${uid}`;
  const glowId = `cap-glow-${uid}`;

  return (
    <svg
      className="cap-art"
      viewBox="0 0 560 236"
      role="img"
      aria-label={`${label} 界面示意`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={surface} />
          <stop offset="1" stopColor={surface2} />
        </linearGradient>
        <radialGradient id={glowId} cx="0.86" cy="0.04" r="0.95">
          <stop offset="0" stopColor={accent} stopOpacity="0.24" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="560" height="236" fill={`url(#${bgId})`} />
      <rect width="560" height="236" fill={`url(#${glowId})`} />

      {/* Left rail */}
      <rect width="56" height="236" fill={surface} opacity="0.55" />
      <line x1="56" y1="0" x2="56" y2="236" stroke={line} />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x="20"
          y={52 + i * 40}
          width="16"
          height="16"
          rx="5"
          fill={i === index % 4 ? accent : line}
          opacity={i === index % 4 ? 1 : 0.9}
        />
      ))}

      {/* Top bar */}
      <line x1="56" y1="36" x2="560" y2="36" stroke={line} />
      <text x="72" y="23" fontSize="9.5" letterSpacing="1.2" fill={muted} style={mono}>
        DMP / {label}
      </text>
      {children}
    </svg>
  );
}

function DeployScene() {
  const rows = [
    ['依赖检查', 140],
    ['下载最新版本', 164],
    ['校验 SHA-256', 188],
    ['启动服务', 212],
  ] as const;

  return (
    <g>
      <rect x="76" y="50" width="468" height="170" rx="12" fill={code} stroke={line} />
      <circle cx="94" cy="66" r="3" fill="#ff5f57" />
      <circle cx="106" cy="66" r="3" fill="#febc2e" />
      <circle cx="118" cy="66" r="3" fill="#28c840" />
      <text x="136" y="69" fontSize="8.5" fill={codeMuted} style={mono}>
        dmp — install
      </text>
      <text x="500" y="69" fontSize="8.5" fill={accent} textAnchor="end" style={mono}>
        v3.2.3
      </text>

      <text x="94" y="100" fontSize="9.5" fill={codeInk} style={mono}>
        $ curl -fsSL …/run.sh | bash
      </text>
      <rect x="94" y="112" width="360" height="5" rx="2.5" fill={codeLine} />
      <rect x="94" y="112" width="286" height="5" rx="2.5" fill={accent} />

      {rows.map(([label, y]) => (
        <g key={label}>
          <circle cx="99" cy={y - 3} r="5.5" fill={ok} opacity="0.14" />
          <path
            d={`M96 ${y - 3} l2 2 4 -4`}
            stroke={ok}
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="112" y={y} fontSize="9" fill={codeInk} style={mono}>
            {label}
          </text>
        </g>
      ))}

      <text x="500" y="212" fontSize="8.5" fill={codeMuted} textAnchor="end" style={mono}>
        2.4s
      </text>
    </g>
  );
}

function RoomsScene() {
  const rooms = [
    { x: 76, title: '秋季战神冲啊', online: '11/32 在线', mods: '9 个模组', hue: accent },
    { x: 312, title: '有妹妹，速来', online: '7/16 在线', mods: '24 个模组', hue: accent2 },
  ];

  return (
    <g>
      {rooms.map((room) => (
        <g key={room.title}>
          <rect
            x={room.x}
            y="50"
            width="224"
            height="170"
            rx="12"
            fill={surface}
            stroke={line}
          />
          <text x={room.x + 16} y="74" fontSize="10" fill={ink}>
            {room.title}
          </text>
          <circle cx={room.x + 146} cy="70" r="3" fill={ok} />
          <text x={room.x + 154} y="73" fontSize="8" fill={ok} style={mono}>
            运行中
          </text>

          <circle cx={room.x + 54} cy="126" r="30" fill={room.hue} opacity="0.12" />
          <path
            d={`M${room.x + 26} 140 C${room.x + 42} 122 ${room.x + 58} 132 ${room.x + 70} 118
                C${room.x + 80} 108 ${room.x + 92} 122 ${room.x + 104} 112
                L${room.x + 104} 152 L${room.x + 26} 152 Z`}
            fill={room.hue}
            opacity="0.22"
          />
          <circle cx={room.x + 54} cy="132" r="3.2" fill={surface} stroke={room.hue} />

          <text x={room.x + 112} y="132" fontSize="9.5" fill={ink} style={mono}>
            {room.online}
          </text>
          <text x={room.x + 112} y="148" fontSize="8.5" fill={muted} style={mono}>
            秋季 · 2个世界
          </text>

          <rect
            x={room.x + 16}
            y="176"
            width="84"
            height="20"
            rx="10"
            fill={room.hue}
            opacity="0.12"
          />
          <text x={room.x + 30} y="190" fontSize="8.5" fill={ink} style={mono}>
            {room.mods}
          </text>
          <circle cx={room.x + 190} cy="186" r="3" fill={muted} />
          <circle cx={room.x + 202} cy="186" r="3" fill={muted} opacity="0.6" />
        </g>
      ))}
    </g>
  );
}

function Toggle({ x, y, on }: { x: number; y: number; on: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width="34" height="18" rx="9" fill={on ? accent : line} />
      <circle cx={on ? x + 25 : x + 9} cy={y + 9} r="6" fill={surface} />
    </g>
  );
}

function ConfigScene() {
  const rows = [
    { label: '季节长度', value: '默认', on: true, y: 76 },
    { label: '世界规则', value: '标准', on: true, y: 112 },
    { label: 'PVP', value: '关闭', on: false, y: 148 },
    { label: '洞穴', value: '已启用', on: true, y: 184 },
  ];

  return (
    <g>
      <rect x="76" y="50" width="300" height="170" rx="12" fill={surface} stroke={line} />
      <text x="92" y="70" fontSize="8.5" fill={muted} style={mono} letterSpacing="1">
        WORLD / RULES
      </text>
      {rows.map((row) => (
        <g key={row.label}>
          <text x="92" y={row.y + 12} fontSize="9.5" fill={ink}>
            {row.label}
          </text>
          <text x="206" y={row.y + 12} fontSize="8.5" fill={muted} style={mono}>
            {row.value}
          </text>
          <Toggle x={322} y={row.y + 1} on={row.on} />
          <line x1="92" y1={row.y + 22} x2="360" y2={row.y + 22} stroke={line} />
        </g>
      ))}

      <rect x="392" y="50" width="144" height="170" rx="12" fill={surface} stroke={line} />
      <text x="408" y="70" fontSize="8.5" fill={muted} style={mono} letterSpacing="1">
        SEASON
      </text>
      <text x="408" y="96" fontSize="18" fill={ink} style={mono}>
        20
      </text>
      <text x="436" y="96" fontSize="8.5" fill={muted} style={mono}>
        天
      </text>
      <rect x="408" y="112" width="112" height="4" rx="2" fill={line} />
      <rect x="408" y="112" width="72" height="4" rx="2" fill={accent} />
      <circle cx="480" cy="114" r="5" fill={surface} stroke={accent} strokeWidth="1.6" />
      <text x="408" y="142" fontSize="8.5" fill={muted} style={mono}>
        秋季 · 长
      </text>
      <rect x="408" y="158" width="112" height="1" fill={line} />
      <text x="408" y="180" fontSize="8.5" fill={muted} style={mono}>
        世界已保存
      </text>
      <circle cx="408" cy="196" r="3" fill={ok} />
      <text x="418" y="199" fontSize="8.5" fill={ok} style={mono}>
        已生效
      </text>
    </g>
  );
}

function PlayersScene() {
  const players = [
    { name: 'miracle', role: '管理员', y: 86, on: true },
    { name: 'Wilson', role: '预留位', y: 124, on: true },
    { name: 'Wendy', role: '玩家', y: 162, on: false },
    { name: 'Wolfgang', role: '黑名单', y: 200, on: false },
  ];

  return (
    <g>
      <rect x="76" y="50" width="300" height="170" rx="12" fill={surface} stroke={line} />
      <text x="92" y="70" fontSize="8.5" fill={muted} style={mono} letterSpacing="1">
        PLAYERS / 26
      </text>
      {players.map((p) => (
        <g key={p.name}>
          <circle cx="100" cy={p.y - 3} r="9" fill={accent} opacity="0.14" />
          <text
            x="100"
            y={p.y}
            fontSize="8.5"
            fill={accent}
            textAnchor="middle"
            style={mono}
          >
            {p.name.slice(0, 1)}
          </text>
          <text x="118" y={p.y} fontSize="9.5" fill={ink} style={mono}>
            {p.name}
          </text>
          <rect
            x="248"
            y={p.y - 12}
            width="56"
            height="16"
            rx="8"
            fill={p.role === '黑名单' ? line : accent}
            opacity={p.role === '黑名单' ? 1 : 0.12}
          />
          <text
            x="276"
            y={p.y - 1}
            fontSize="8"
            fill={p.role === '黑名单' ? muted : ink}
            textAnchor="middle"
            style={mono}
          >
            {p.role}
          </text>
          <circle cx="352" cy={p.y - 3} r="3" fill={p.on ? ok : line} />
          <line x1="92" y1={p.y + 14} x2="360" y2={p.y + 14} stroke={line} />
        </g>
      ))}

      <rect x="392" y="50" width="144" height="170" rx="12" fill={surface} stroke={line} />
      <text x="408" y="70" fontSize="8.5" fill={muted} style={mono} letterSpacing="1">
        PERMISSIONS
      </text>
      {[
        ['房间管理', 96],
        ['玩家管理', 124],
        ['控制台', 152],
      ].map(([label, y]) => (
        <g key={label as string}>
          <rect
            x="408"
            y={(y as number) - 10}
            width="12"
            height="12"
            rx="3"
            fill={accent}
            opacity="0.16"
            stroke={accent}
            strokeWidth="1"
          />
          <path
            d={`M410.5 ${(y as number) - 4} l2 2 4 -4.5`}
            stroke={accent}
            strokeWidth="1.3"
            fill="none"
            strokeLinecap="round"
          />
          <text x="428" y={y} fontSize="8.5" fill={ink}>
            {label}
          </text>
        </g>
      ))}
      <rect x="408" y="176" width="60" height="18" rx="9" fill={accent} opacity="0.12" />
      <text x="438" y="188" fontSize="8.5" fill={accent} textAnchor="middle" style={mono}>
        管理员
      </text>
    </g>
  );
}

function BackupScene() {
  const items = [
    { time: '今天 09:12', size: '42 MB', y: 88, active: true },
    { time: '昨天 21:40', size: '41 MB', y: 134, active: false },
    { time: '10-28 18:05', size: '39 MB', y: 180, active: false },
  ];

  return (
    <g>
      <line x1="104" y1="78" x2="104" y2="200" stroke={line} strokeDasharray="2 5" />
      {items.map((item) => (
        <g key={item.time}>
          <circle
            cx="104"
            cy={item.y}
            r={item.active ? 5 : 3.5}
            fill={item.active ? accent : surface}
            stroke={accent}
            strokeWidth={item.active ? 0 : 1.4}
          />
          <text x="122" y={item.y + 4} fontSize="9.5" fill={item.active ? ink : muted}>
            {item.time}
          </text>
          <text x="248" y={item.y + 4} fontSize="8.5" fill={muted} style={mono}>
            {item.size}
          </text>
        </g>
      ))}
      <text x="76" y="70" fontSize="8.5" fill={muted} style={mono} letterSpacing="1">
        BACKUPS
      </text>

      <rect x="330" y="50" width="206" height="170" rx="12" fill={surface} stroke={line} />
      <text x="346" y="72" fontSize="8.5" fill={muted} style={mono} letterSpacing="1">
        RESTORE
      </text>
      <text x="346" y="96" fontSize="10" fill={ink}>
        回档到 09:12
      </text>
      <text x="346" y="112" fontSize="8.5" fill={muted} style={mono}>
        将覆盖当前世界存档
      </text>
      <rect x="346" y="126" width="80" height="24" rx="12" fill={accent} />
      <text x="386" y="142" fontSize="8.5" fill="#fff" textAnchor="middle" style={mono}>
        一键回档
      </text>
      <text x="436" y="142" fontSize="8.5" fill={muted} style={mono}>
        取消
      </text>
      <line x1="346" y1="164" x2="520" y2="164" stroke={line} />
      {[
        [174, '21:40 自动备份完成'],
        [192, '21:41 已保留 7 天'],
        [210, '09:12 手动备份完成'],
      ].map(([y, text]) => (
        <text key={text as string} x="346" y={y as number} fontSize="7.8" fill={muted} style={mono}>
          {text}
        </text>
      ))}
    </g>
  );
}

function MapScene() {
  return (
    <g>
      <rect x="76" y="50" width="244" height="170" rx="12" fill={surface} stroke={line} />
      <g opacity="0.55" stroke={line}>
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`v${i}`} x1={100 + i * 44} y1="64" x2={100 + i * 44} y2="206" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <line key={`h${i}`} x1="88" y1={80 + i * 34} x2="308" y2={80 + i * 34} />
        ))}
      </g>

      <path
        d="M104 158 C132 120 156 146 178 126 C202 104 226 128 250 110 C272 94 286 118 300 104 L300 196 L104 196 Z"
        fill={accent}
        opacity="0.16"
      />
      <path
        d="M104 176 C138 154 170 172 196 156 C222 140 252 158 300 138"
        fill="none"
        stroke={accent}
        strokeWidth="1.6"
        strokeDasharray="4 6"
        opacity="0.7"
      />
      <circle cx="176" cy="160" r="4" fill={accent} />
      <circle cx="176" cy="160" r="8" fill={accent} opacity="0.18" />
      <circle cx="262" cy="120" r="3" fill={accent2} />
      <circle cx="140" cy="118" r="3" fill={accent2} opacity="0.8" />
      <text x="92" y="70" fontSize="8.5" fill={muted} style={mono} letterSpacing="1">
        MAP / FOREST
      </text>
      <text x="92" y="204" fontSize="8" fill={muted} style={mono}>
        猪王 · 蜂箱 · 传送门
      </text>

      <rect x="332" y="50" width="212" height="170" rx="12" fill={code} stroke={line} />
      <text x="348" y="70" fontSize="8.5" fill={codeMuted} style={mono} letterSpacing="1">
        CONSOLE
      </text>
      {[
        [94, '> c_give("goldnugget", 10)'],
        [114, '10 个金块已放入背包'],
        [134, '> c_speed(2)'],
        [154, '玩家速度已调整'],
      ].map(([y, text]) => (
        <text
          key={text as string}
          x="348"
          y={y as number}
          fontSize="8.5"
          fill={(y as number) === 94 || (y as number) === 134 ? codeInk : codeMuted}
          style={mono}
        >
          {text}
        </text>
      ))}
      <rect x="348" y="176" width="180" height="1" fill={codeLine} />
      <text x="348" y="196" fontSize="8.5" fill={accent} style={mono}>
        &gt; _
      </text>
    </g>
  );
}

export function CapabilityArt({ index, label }: { index: number; label: string }) {
  return (
    <Frame index={index} label={label}>
      {index === 0 && <DeployScene />}
      {index === 1 && <RoomsScene />}
      {index === 2 && <ConfigScene />}
      {index === 3 && <PlayersScene />}
      {index === 4 && <BackupScene />}
      {index === 5 && <MapScene />}
    </Frame>
  );
}
