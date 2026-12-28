import { useState } from 'react';
import { Package } from 'lucide-react';
import { VisualIllustrationKey } from '../types';

interface ProductVisualProps {
  name: string;
  imageUrl?: string;
  illustrationKey?: VisualIllustrationKey;
  className?: string;
  imgClassName?: string;
}

function StudioIllustration({ kind }: { kind: VisualIllustrationKey }) {
  switch (kind) {
    case 'speaker':
      return (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label="Compact anodized aluminum Bluetooth speaker"
        >
          <defs>
            <linearGradient id="spkBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F7FA" />
              <stop offset="100%" stopColor="#E6EBF2" />
            </linearGradient>
            <linearGradient id="spkBody" x1="0" y1="0" x2="1" y2="0.8">
              <stop offset="0%" stopColor="#2A4BB8" />
              <stop offset="50%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#163599" />
            </linearGradient>
            <linearGradient id="spkTop" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <radialGradient id="spkShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#spkBg)" />
          <ellipse cx="204" cy="230" rx="112" ry="18" fill="url(#spkShadow)" />
          <rect x="96" y="102" width="208" height="122" rx="34" fill="url(#spkBody)" />
          <rect x="108" y="96" width="184" height="14" rx="7" fill="url(#spkTop)" />
          <circle cx="176" cy="103" r="2.2" fill="#94A3B8" />
          <circle cx="192" cy="103" r="2.2" fill="#94A3B8" />
          <circle cx="208" cy="103" r="2.2" fill="#94A3B8" />
          <circle cx="224" cy="103" r="2.2" fill="#E2E8F0" />
          <g fill="#0F172A" fillOpacity="0.28">
            {Array.from({ length: 6 }).map((_, r) =>
              Array.from({ length: 13 }).map((__, c) => (
                <circle
                  key={`${r}-${c}`}
                  cx={126 + c * 12.3}
                  cy={132 + r * 12.2}
                  r={2.1}
                />
              ))
            )}
          </g>
          <rect x="102" y="114" width="26" height="96" rx="13" fill="#FFFFFF" fillOpacity="0.09" />
          <path
            d="M294 128 C312 128, 318 152, 314 176"
            stroke="#1E293B"
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'keyboard':
      return (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label="Low-profile 75 percent mechanical keyboard"
        >
          <defs>
            <linearGradient id="kbBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F7FA" />
              <stop offset="100%" stopColor="#E6EBF2" />
            </linearGradient>
            <linearGradient id="kbFrame" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <radialGradient id="kbShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#kbBg)" />
          <ellipse cx="202" cy="212" rx="150" ry="20" fill="url(#kbShadow)" />
          <g transform="rotate(-7 200 155)">
            <rect x="46" y="106" width="308" height="106" rx="14" fill="url(#kbFrame)" />
            <rect x="52" y="110" width="296" height="94" rx="10" fill="#0F172A" />
            {[0, 1, 2, 3, 4].map((row) =>
              Array.from({ length: row === 4 ? 10 : 13 }).map((_, col) => {
                let x = 60 + col * 21.8;
                let w = 18;
                if (row === 4 && col === 4) {
                  w = 82;
                } else if (row === 4 && col > 4) {
                  x += 65;
                }
                const isAccent = (row === 0 && col === 0) || (row === 2 && col === 12);
                const isModifier = col === 0 || col >= 11 || row === 4;
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={x}
                    y={117 + row * 17}
                    width={w}
                    height={13.5}
                    rx={3}
                    fill={isAccent ? '#1D4ED8' : isModifier ? '#CBD5E1' : '#F8FAFC'}
                  />
                );
              })
            )}
          </g>
        </svg>
      );

    case 'pourover':
      return (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label="Borosilicate glass pour-over coffee carafe"
        >
          <defs>
            <linearGradient id="poBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F7FA" />
              <stop offset="100%" stopColor="#E7ECF2" />
            </linearGradient>
            <linearGradient id="poGlass" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0.45" />
              <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.82" />
              <stop offset="70%" stopColor="#E2E8F0" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="poWood" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5C3D28" />
              <stop offset="48%" stopColor="#8A5E3E" />
              <stop offset="100%" stopColor="#4A301F" />
            </linearGradient>
            <linearGradient id="poCoffee" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5A3622" />
              <stop offset="100%" stopColor="#2B170D" />
            </linearGradient>
            <radialGradient id="poShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#poBg)" />
          <ellipse cx="200" cy="248" rx="76" ry="14" fill="url(#poShadow)" />
          <path
            d="M150 76 L250 76 L220 132 L256 232 Q258 246 240 246 L160 246 Q142 246 144 232 L180 132 Z"
            fill="url(#poGlass)"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
          <path
            d="M158 190 L242 190 L253 228 Q255 242 238 242 L162 242 Q145 242 147 228 Z"
            fill="url(#poCoffee)"
            fillOpacity="0.92"
          />
          <ellipse cx="200" cy="190" rx="42" ry="6" fill="#6F442C" />
          <path d="M174 128 L226 128 L234 166 L166 166 Z" fill="url(#poWood)" />
          <line x1="170" y1="147" x2="230" y2="147" stroke="#3D2618" strokeWidth="1.5" strokeOpacity="0.6" />
          <ellipse cx="200" cy="76" rx="50" ry="7" fill="#FFFFFF" fillOpacity="0.6" stroke="#94A3B8" strokeWidth="1.4" />
          <path d="M170 92 L186 126" stroke="#FFFFFF" strokeWidth="4" strokeOpacity="0.7" strokeLinecap="round" />
          <path d="M164 176 L154 226" stroke="#FFFFFF" strokeWidth="3.5" strokeOpacity="0.5" strokeLinecap="round" />
        </svg>
      );

    case 'sunglasses':
      return (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label="Polarized bio-acetate sunglasses"
        >
          <defs>
            <linearGradient id="sgBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F7FA" />
              <stop offset="100%" stopColor="#E6EBF2" />
            </linearGradient>
            <linearGradient id="sgLens" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="48%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
            <radialGradient id="sgShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#sgBg)" />
          <ellipse cx="200" cy="208" rx="134" ry="18" fill="url(#sgShadow)" />
          <path d="M74 134 L126 102 L152 104" stroke="#18181B" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M326 134 L274 102 L248 104" stroke="#18181B" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path
            d="M68 134 Q70 116 96 116 L160 116 Q180 116 184 134 Q188 184 148 188 L108 188 Q74 186 68 134 Z"
            fill="#18181B"
          />
          <path
            d="M332 134 Q330 116 304 116 L240 116 Q220 116 216 134 Q212 184 252 188 L292 188 Q326 186 332 134 Z"
            fill="#18181B"
          />
          <path
            d="M178 130 Q200 120 222 130 L218 142 Q200 132 182 142 Z"
            fill="#18181B"
          />
          <path
            d="M80 136 Q82 126 100 126 L156 126 Q170 126 172 138 Q174 174 144 178 L112 178 Q86 176 80 136 Z"
            fill="url(#sgLens)"
          />
          <path
            d="M320 136 Q318 126 300 126 L244 126 Q230 126 228 138 Q226 174 256 178 L288 178 Q314 176 320 136 Z"
            fill="url(#sgLens)"
          />
          <path d="M96 132 L120 172" stroke="#FFFFFF" strokeWidth="5" strokeOpacity="0.18" strokeLinecap="round" />
          <path d="M244 132 L268 172" stroke="#FFFFFF" strokeWidth="5" strokeOpacity="0.18" strokeLinecap="round" />
          <rect x="74" y="128" width="9" height="4" rx="1" fill="#CBD5E1" />
          <rect x="317" y="128" width="9" height="4" rx="1" fill="#CBD5E1" />
        </svg>
      );

    case 'tumbler':
      return (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label="Matte cobalt insulated travel tumbler"
        >
          <defs>
            <linearGradient id="tmBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F7FA" />
              <stop offset="100%" stopColor="#E6EBF2" />
            </linearGradient>
            <linearGradient id="tmBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#163599" />
              <stop offset="32%" stopColor="#2563EB" />
              <stop offset="68%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#172554" />
            </linearGradient>
            <linearGradient id="tmLid" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="40%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <radialGradient id="tmShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#tmBg)" />
          <ellipse cx="202" cy="248" rx="64" ry="14" fill="url(#tmShadow)" />
          <path
            d="M152 84 L248 84 L242 232 Q240 246 226 246 L174 246 Q160 246 158 232 Z"
            fill="url(#tmBody)"
          />
          <rect x="150" y="64" width="100" height="24" rx="6" fill="url(#tmLid)" />
          <rect x="150" y="88" width="100" height="5" fill="#CBD5E1" />
          <ellipse cx="200" cy="64" rx="50" ry="6" fill="#1E293B" />
          <rect x="176" y="72" width="48" height="4" rx="2" fill="#0F172A" />
          <rect x="170" y="102" width="12" height="128" rx="6" fill="#FFFFFF" fillOpacity="0.14" />
        </svg>
      );

    case 'washset':
      return (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label="Botanica frosted glass pump bottles duo"
        >
          <defs>
            <linearGradient id="wsBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F7FA" />
              <stop offset="100%" stopColor="#E6EBF2" />
            </linearGradient>
            <linearGradient id="wsBottle1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="36%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <linearGradient id="wsBottle2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#CBD5E1" />
              <stop offset="38%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
            <radialGradient id="wsShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#wsBg)" />
          <ellipse cx="158" cy="244" rx="54" ry="12" fill="url(#wsShadow)" />
          <ellipse cx="246" cy="246" rx="54" ry="12" fill="url(#wsShadow)" />
          <rect x="116" y="102" width="82" height="140" rx="16" fill="url(#wsBottle1)" />
          <rect x="148" y="82" width="18" height="20" rx="3" fill="#0F172A" />
          <rect x="153" y="68" width="8" height="14" fill="#1E293B" />
          <rect x="138" y="68" width="36" height="6" rx="2" fill="#0F172A" />
          <rect x="128" y="140" width="58" height="62" rx="4" fill="#FFFFFF" fillOpacity="0.95" />
          <rect x="136" y="152" width="32" height="3" rx="1.5" fill="#1E293B" />
          <rect x="136" y="160" width="42" height="2" rx="1" fill="#64748B" />
          <rect x="136" y="186" width="24" height="2" rx="1" fill="#94A3B8" />

          <rect x="206" y="114" width="82" height="130" rx="16" fill="url(#wsBottle2)" />
          <rect x="238" y="94" width="18" height="20" rx="3" fill="#0F172A" />
          <rect x="243" y="80" width="8" height="14" fill="#1E293B" />
          <path d="M228 80 L264 80 L264 86 L228 86 Z" fill="#0F172A" />
          <rect x="218" y="148" width="58" height="58" rx="4" fill="#1E293B" />
          <rect x="226" y="160" width="32" height="3" rx="1.5" fill="#F8FAFC" />
          <rect x="226" y="168" width="42" height="2" rx="1" fill="#CBD5E1" />
          <rect x="226" y="190" width="24" height="2" rx="1" fill="#94A3B8" />
        </svg>
      );

    case 'throw':
      return (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label="Folded merino wool throw blanket"
        >
          <defs>
            <linearGradient id="thBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F7FA" />
              <stop offset="100%" stopColor="#E6EBF2" />
            </linearGradient>
            <linearGradient id="thTop" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="50%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
            <linearGradient id="thBottom" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#334E68" />
              <stop offset="50%" stopColor="#486581" />
              <stop offset="100%" stopColor="#243B53" />
            </linearGradient>
            <radialGradient id="thShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#thBg)" />
          <ellipse cx="204" cy="228" rx="138" ry="18" fill="url(#thShadow)" />
          <rect x="78" y="160" width="244" height="58" rx="18" fill="url(#thBottom)" />
          <rect x="92" y="116" width="216" height="56" rx="18" fill="#64748B" />
          <rect x="106" y="76" width="188" height="52" rx="16" fill="url(#thTop)" />
          <g stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.2">
            <line x1="120" y1="90" x2="280" y2="90" />
            <line x1="120" y1="102" x2="280" y2="102" />
            <line x1="120" y1="114" x2="280" y2="114" />
            <line x1="106" y1="138" x2="294" y2="138" />
            <line x1="106" y1="152" x2="294" y2="152" />
            <line x1="94" y1="184" x2="306" y2="184" />
            <line x1="94" y1="198" x2="306" y2="198" />
          </g>
          <g stroke="#475569" strokeWidth="2.4" strokeLinecap="round">
            <line x1="78" y1="176" x2="62" y2="178" />
            <line x1="78" y1="188" x2="60" y2="190" />
            <line x1="78" y1="200" x2="63" y2="202" />
            <line x1="322" y1="176" x2="338" y2="178" />
            <line x1="322" y1="188" x2="340" y2="190" />
            <line x1="322" y1="200" x2="337" y2="202" />
          </g>
        </svg>
      );
  }
}

export function ProductVisual({
  name,
  imageUrl,
  illustrationKey,
  className = '',
  imgClassName = '',
}: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#f3f5f8] ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  if (illustrationKey) {
    return (
      <div className={`relative overflow-hidden bg-[#f3f5f8] ${className}`}>
        <div className={`h-full w-full ${imgClassName}`}>
          <StudioIllustration kind={illustrationKey} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200/70 text-slate-500 ${className}`}
    >
      <Package className="h-8 w-8 stroke-[1.5]" />
      <span className="max-w-[80%] truncate text-xs font-medium">{name}</span>
    </div>
  );
}
