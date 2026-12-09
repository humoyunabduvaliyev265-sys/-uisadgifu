import { useState } from 'react';
import { isSafeAssetOrHttpUrl } from '../utils/orderLogic';

interface ServiceVisualProps {
  visualKey: string;
  title: string;
  customImageUrl?: string;
  className?: string;
}

/**
 * Renders either a verified custom uploaded image or a dedicated,
 * realistic architectural UI/studio artwork tailored 1-to-1 for each of the 25 services.
 */
export function ServiceVisual({
  visualKey,
  title,
  customImageUrl,
  className = '',
}: ServiceVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (customImageUrl && isSafeAssetOrHttpUrl(customImageUrl) && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#070b14] ${className}`}>
        <img
          src={customImageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/70 via-transparent to-transparent pointer-events-none" />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#080d1a] select-none ${className}`}
      aria-label={title}
    >
      <svg
        viewBox="0 0 400 260"
        className="w-full h-full block"
        role="img"
        aria-label={title}
      >
        <defs>
          <linearGradient id={`bg-${visualKey}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#080d1b" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#17153b" />
          </linearGradient>
          <linearGradient id={`accent-${visualKey}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <radialGradient id={`glow-${visualKey}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#080d1b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="260" fill={`url(#bg-${visualKey})`} />
        <rect width="400" height="260" fill={`url(#glow-${visualKey})`} />
        {/* Subtle studio perspective grid */}
        <g stroke="#334155" strokeOpacity="0.18" strokeWidth="1">
          <line x1="0" y1="52" x2="400" y2="52" />
          <line x1="0" y1="104" x2="400" y2="104" />
          <line x1="0" y1="156" x2="400" y2="156" />
          <line x1="0" y1="208" x2="400" y2="208" />
          <line x1="80" y1="0" x2="80" y2="260" />
          <line x1="160" y1="0" x2="160" y2="260" />
          <line x1="240" y1="0" x2="240" y2="260" />
          <line x1="320" y1="0" x2="320" y2="260" />
        </g>

        {renderScene(visualKey, `url(#accent-${visualKey})`)}
      </svg>
    </div>
  );
}

function renderScene(key: string, accentUrl: string) {
  switch (key) {
    case 'website':
      return (
        <g>
          <rect x="44" y="28" width="312" height="204" rx="10" fill="#0b1222" stroke="#283548" strokeWidth="1.5" />
          <rect x="44" y="28" width="312" height="26" rx="10" fill="#131c31" />
          <circle cx="62" cy="41" r="4" fill="#475569" />
          <circle cx="75" cy="41" r="4" fill="#475569" />
          <circle cx="88" cy="41" r="4" fill="#475569" />
          <rect x="120" y="35" width="160" height="12" rx="4" fill="#0b1222" />
          <rect x="64" y="72" width="140" height="16" rx="4" fill="#e2e8f0" fillOpacity="0.9" />
          <rect x="64" y="96" width="110" height="8" rx="3" fill="#64748b" />
          <rect x="64" y="110" width="90" height="8" rx="3" fill="#475569" />
          <rect x="64" y="132" width="76" height="24" rx="6" fill={accentUrl} />
          <rect x="224" y="70" width="112" height="88" rx="8" fill="#131e36" stroke="#2563eb" strokeOpacity="0.45" />
          <polyline points="236,138 258,118 280,126 306,92 324,100" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
          <rect x="64" y="174" width="84" height="42" rx="6" fill="#111a2e" stroke="#1e293b" />
          <rect x="158" y="174" width="84" height="42" rx="6" fill="#111a2e" stroke="#1e293b" />
          <rect x="252" y="174" width="84" height="42" rx="6" fill="#111a2e" stroke="#1e293b" />
        </g>
      );
    case 'ecommerce':
      return (
        <g>
          <rect x="38" y="26" width="324" height="208" rx="10" fill="#0b1222" stroke="#283548" strokeWidth="1.5" />
          <rect x="54" y="42" width="186" height="176" rx="8" fill="#0f182c" />
          <rect x="66" y="54" width="76" height="72" rx="6" fill="#172440" stroke="#3b82f6" strokeOpacity="0.4" />
          <circle cx="104" cy="86" r="18" fill={accentUrl} fillOpacity="0.35" stroke="#60a5fa" strokeWidth="1.5" />
          <rect x="152" y="54" width="76" height="72" rx="6" fill="#172440" stroke="#1e293b" />
          <rect x="168" y="70" width="44" height="32" rx="6" fill="#6366f1" fillOpacity="0.35" />
          <rect x="66" y="138" width="76" height="68" rx="6" fill="#141e36" />
          <rect x="152" y="138" width="76" height="68" rx="6" fill="#141e36" />
          <rect x="252" y="42" width="96" height="176" rx="8" fill="#111b30" stroke="#2563eb" strokeOpacity="0.4" />
          <rect x="264" y="58" width="72" height="10" rx="3" fill="#e2e8f0" />
          <rect x="264" y="80" width="72" height="28" rx="5" fill="#172542" />
          <rect x="264" y="116" width="72" height="28" rx="5" fill="#172542" />
          <rect x="264" y="156" width="72" height="14" rx="3" fill="#64748b" />
          <rect x="264" y="180" width="72" height="26" rx="6" fill={accentUrl} />
        </g>
      );
    case 'telegram-bot':
      return (
        <g>
          <rect x="126" y="18" width="148" height="224" rx="22" fill="#0b1222" stroke="#334155" strokeWidth="2" />
          <rect x="138" y="34" width="124" height="192" rx="14" fill="#0f182e" />
          <rect x="138" y="34" width="124" height="28" rx="10" fill="#172542" />
          <circle cx="155" cy="48" r="8" fill={accentUrl} />
          <rect x="170" y="44" width="60" height="8" rx="3" fill="#e2e8f0" />
          <rect x="148" y="74" width="92" height="28" rx="8" fill="#1e293b" />
          <rect x="166" y="110" width="86" height="24" rx="8" fill="#2563eb" />
          <rect x="148" y="144" width="104" height="34" rx="8" fill="#16223d" stroke="#3b82f6" strokeOpacity="0.45" />
          <rect x="148" y="186" width="50" height="22" rx="6" fill="#1e293b" stroke="#3b82f6" strokeOpacity="0.5" />
          <rect x="202" y="186" width="50" height="22" rx="6" fill={accentUrl} />
        </g>
      );
    case 'ai-chatbot':
      return (
        <g>
          <circle cx="200" cy="130" r="78" fill="none" stroke="#2563eb" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="6 4" />
          <circle cx="200" cy="130" r="52" fill="#0f182e" stroke={accentUrl} strokeWidth="2" />
          <circle cx="182" cy="124" r="6" fill="#60a5fa" />
          <circle cx="218" cy="124" r="6" fill="#a78bfa" />
          <path d="M182 144 Q200 156 218 144" fill="none" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="44" y="42" width="104" height="44" rx="10" fill="#111b32" stroke="#2563eb" strokeOpacity="0.4" />
          <rect x="56" y="54" width="76" height="7" rx="3" fill="#cbd5e1" />
          <rect x="56" y="67" width="54" height="7" rx="3" fill="#64748b" />
          <rect x="252" y="174" width="104" height="44" rx="10" fill="#151936" stroke="#7c3aed" strokeOpacity="0.5" />
          <rect x="264" y="186" width="76" height="7" rx="3" fill="#e2e8f0" />
          <rect x="264" y="199" width="60" height="7" rx="3" fill="#818cf8" />
        </g>
      );
    case 'mobile-app':
      return (
        <g>
          <rect x="108" y="34" width="104" height="196" rx="18" fill="#0b1222" stroke="#334155" strokeWidth="1.5" />
          <rect x="118" y="48" width="84" height="168" rx="10" fill="#111c33" />
          <rect x="126" y="60" width="68" height="42" rx="8" fill={accentUrl} fillOpacity="0.85" />
          <rect x="126" y="112" width="32" height="32" rx="6" fill="#1c2a4a" />
          <rect x="162" y="112" width="32" height="32" rx="6" fill="#1c2a4a" />
          <rect x="126" y="152" width="68" height="48" rx="6" fill="#17233d" />
          <rect x="192" y="22" width="108" height="208" rx="18" fill="#0c1528" stroke="#3b82f6" strokeWidth="1.5" />
          <rect x="202" y="36" width="88" height="180" rx="10" fill="#13203b" />
          <circle cx="246" cy="78" r="22" fill="none" stroke="#60a5fa" strokeWidth="4" strokeDasharray="96 42" />
          <rect x="214" y="118" width="64" height="10" rx="4" fill="#e2e8f0" />
          <rect x="214" y="138" width="64" height="28" rx="6" fill="#1d2d4f" />
          <rect x="214" y="174" width="64" height="26" rx="6" fill={accentUrl} />
        </g>
      );
    case 'ui-ux':
      return (
        <g>
          <rect x="40" y="28" width="320" height="204" rx="10" fill="#0b1222" stroke="#283548" />
          <rect x="52" y="40" width="54" height="180" rx="6" fill="#111a2e" />
          <rect x="60" y="52" width="38" height="8" rx="3" fill="#64748b" />
          <rect x="60" y="68" width="38" height="8" rx="3" fill="#475569" />
          <rect x="60" y="84" width="38" height="8" rx="3" fill="#3b82f6" />
          <rect x="120" y="44" width="174" height="172" rx="8" fill="#121c33" stroke="#3b82f6" strokeDasharray="4 4" />
          <rect x="136" y="60" width="142" height="58" rx="6" fill="#192848" />
          <circle cx="164" cy="89" r="16" fill={accentUrl} />
          <rect x="190" y="78" width="72" height="8" rx="3" fill="#e2e8f0" />
          <rect x="190" y="92" width="52" height="7" rx="3" fill="#64748b" />
          <rect x="136" y="130" width="66" height="70" rx="6" fill="#192848" />
          <rect x="212" y="130" width="66" height="70" rx="6" fill="#192848" />
          <rect x="304" y="40" width="44" height="180" rx="6" fill="#111a2e" />
          <circle cx="326" cy="64" r="10" fill="#2563eb" />
          <circle cx="326" cy="94" r="10" fill="#7c3aed" />
          <circle cx="326" cy="124" r="10" fill="#0ea5e9" />
        </g>
      );
    case 'logo':
      return (
        <g>
          <circle cx="200" cy="130" r="82" fill="none" stroke="#334155" strokeWidth="1" />
          <circle cx="200" cy="130" r="56" fill="none" stroke="#2563eb" strokeOpacity="0.45" strokeWidth="1" />
          <rect x="144" y="74" width="112" height="112" fill="none" stroke="#475569" strokeDasharray="4 4" />
          <line x1="118" y1="130" x2="282" y2="130" stroke="#334155" strokeWidth="1" />
          <line x1="200" y1="48" x2="200" y2="212" stroke="#334155" strokeWidth="1" />
          <polygon points="200,74 248,130 200,186 152,130" fill={accentUrl} fillOpacity="0.88" />
          <polygon points="200,98 228,130 200,162 172,130" fill="#080d1b" />
          <circle cx="200" cy="130" r="10" fill="#60a5fa" />
        </g>
      );
    case 'graphic-design':
      return (
        <g>
          <rect x="56" y="34" width="150" height="192" rx="8" fill="#111a30" stroke="#283548" transform="rotate(-4 131 130)" />
          <rect x="190" y="36" width="154" height="188" rx="8" fill="#16213e" stroke="#3b82f6" strokeOpacity="0.6" />
          <circle cx="267" cy="108" r="42" fill={accentUrl} />
          <rect x="212" y="166" width="110" height="12" rx="4" fill="#f1f5f9" />
          <rect x="212" y="186" width="76" height="8" rx="3" fill="#64748b" />
          <rect x="78" y="64" width="102" height="72" rx="6" fill="#1c2a4d" />
        </g>
      );
    case 'branding':
      return (
        <g>
          <rect x="46" y="36" width="176" height="188" rx="8" fill="#0e1629" stroke="#283548" />
          <rect x="64" y="54" width="60" height="60" rx="10" fill={accentUrl} />
          <rect x="64" y="130" width="136" height="12" rx="4" fill="#f1f5f9" />
          <rect x="64" y="150" width="110" height="8" rx="3" fill="#64748b" />
          <rect x="64" y="176" width="32" height="32" rx="6" fill="#05070e" stroke="#334155" />
          <rect x="104" y="176" width="32" height="32" rx="6" fill="#2563eb" />
          <rect x="144" y="176" width="32" height="32" rx="6" fill="#7c3aed" />
          <rect x="236" y="56" width="118" height="76" rx="8" fill="#151f38" stroke="#3b82f6" strokeOpacity="0.45" />
          <rect x="236" y="144" width="118" height="80" rx="8" fill="#111a2e" stroke="#283548" />
          <rect x="252" y="78" width="84" height="10" rx="3" fill="#e2e8f0" />
          <rect x="252" y="98" width="54" height="7" rx="3" fill="#60a5fa" />
        </g>
      );
    case 'smm':
      return (
        <g>
          <rect x="48" y="34" width="186" height="192" rx="12" fill="#0e1629" stroke="#283548" />
          <rect x="64" y="52" width="154" height="92" rx="8" fill={accentUrl} fillOpacity="0.85" />
          <polygon points="132,82 132,114 160,98" fill="#ffffff" />
          <rect x="64" y="158" width="90" height="10" rx="3" fill="#e2e8f0" />
          <rect x="64" y="176" width="144" height="8" rx="3" fill="#64748b" />
          <rect x="248" y="44" width="106" height="82" rx="10" fill="#131e36" stroke="#3b82f6" strokeOpacity="0.5" />
          <polyline points="262,106 284,88 304,94 336,64" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
          <rect x="248" y="140" width="106" height="76" rx="10" fill="#131e36" stroke="#283548" />
          <rect x="266" y="162" width="70" height="12" rx="4" fill="#60a5fa" />
          <rect x="266" y="184" width="48" height="8" rx="3" fill="#94a3b8" />
        </g>
      );
    case 'seo':
      return (
        <g>
          <rect x="44" y="32" width="312" height="38" rx="19" fill="#0f172a" stroke="#3b82f6" strokeOpacity="0.6" />
          <circle cx="68" cy="51" r="8" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
          <line x1="74" y1="57" x2="80" y2="63" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="92" y="46" width="160" height="10" rx="4" fill="#cbd5e1" />
          <rect x="44" y="88" width="204" height="140" rx="10" fill="#0e1629" stroke="#283548" />
          <rect x="60" y="106" width="120" height="12" rx="4" fill="#60a5fa" />
          <rect x="60" y="126" width="170" height="8" rx="3" fill="#475569" />
          <rect x="60" y="142" width="150" height="8" rx="3" fill="#475569" />
          <rect x="60" y="168" width="100" height="12" rx="4" fill="#818cf8" />
          <rect x="60" y="188" width="160" height="8" rx="3" fill="#475569" />
          <rect x="262" y="88" width="94" height="140" rx="10" fill="#111b33" stroke="#2563eb" strokeOpacity="0.5" />
          <circle cx="309" cy="142" r="28" fill="none" stroke="#22c55e" strokeWidth="6" strokeDasharray="164 20" />
          <rect x="285" y="188" width="48" height="10" rx="4" fill="#e2e8f0" />
        </g>
      );
    case 'video-editing':
      return (
        <g>
          <rect x="40" y="24" width="320" height="130" rx="10" fill="#0b1222" stroke="#283548" />
          <rect x="54" y="36" width="292" height="106" rx="6" fill="#131f3a" />
          <polygon points="188,72 188,108 218,90" fill="#ffffff" fillOpacity="0.9" />
          <rect x="40" y="166" width="320" height="68" rx="8" fill="#0e1629" stroke="#283548" />
          <rect x="54" y="178" width="124" height="16" rx="4" fill="#2563eb" />
          <rect x="184" y="178" width="96" height="16" rx="4" fill="#7c3aed" />
          <rect x="286" y="178" width="60" height="16" rx="4" fill="#0ea5e9" />
          <rect x="54" y="202" width="206" height="14" rx="4" fill="#10b981" fillOpacity="0.65" />
          <line x1="176" y1="164" x2="176" y2="236" stroke="#f43f5e" strokeWidth="2" />
        </g>
      );
    case 'motion-graphics':
      return (
        <g>
          <rect x="46" y="30" width="308" height="200" rx="12" fill="#0b1222" stroke="#283548" />
          <path d="M84 180 C130 60, 220 200, 316 74" fill="none" stroke={accentUrl} strokeWidth="4" />
          <circle cx="84" cy="180" r="8" fill="#60a5fa" />
          <circle cx="200" cy="130" r="16" fill="#7c3aed" fillOpacity="0.8" stroke="#c4b5fd" strokeWidth="2" />
          <circle cx="316" cy="74" r="8" fill="#38bdf8" />
          <rect x="70" y="196" width="260" height="14" rx="4" fill="#151f38" />
          <polygon points="140,198 146,203 140,208 134,203" fill="#60a5fa" />
          <polygon points="200,198 206,203 200,208 194,203" fill="#a78bfa" />
          <polygon points="274,198 280,203 274,208 268,203" fill="#38bdf8" />
        </g>
      );
    case '3d-modeling':
      return (
        <g>
          <polygon points="200,42 292,92 292,174 200,224 108,174 108,92" fill="#0e172c" stroke="#3b82f6" strokeWidth="2" />
          <polygon points="200,42 292,92 200,142 108,92" fill="#1d3566" fillOpacity="0.85" stroke="#60a5fa" strokeWidth="1.5" />
          <polygon points="108,92 200,142 200,224 108,174" fill="#122142" fillOpacity="0.9" stroke="#3b82f6" strokeWidth="1.5" />
          <polygon points="292,92 200,142 200,224 292,174" fill="#1a1746" fillOpacity="0.9" stroke="#8b5cf6" strokeWidth="1.5" />
          <line x1="154" y1="67" x2="246" y2="117" stroke="#93c5fd" strokeOpacity="0.35" />
          <line x1="246" y1="67" x2="154" y2="117" stroke="#93c5fd" strokeOpacity="0.35" />
        </g>
      );
    case 'game-dev':
      return (
        <g>
          <rect x="42" y="28" width="316" height="204" rx="12" fill="#0b1222" stroke="#334155" />
          <polygon points="62,190 144,96 220,164 282,110 342,190" fill="#162544" />
          <circle cx="292" cy="74" r="22" fill={accentUrl} fillOpacity="0.85" />
          <rect x="64" y="48" width="96" height="12" rx="6" fill="#1e293b" />
          <rect x="64" y="48" width="72" height="12" rx="6" fill="#22c55e" />
          <rect x="116" y="138" width="60" height="44" rx="14" fill="#172038" stroke="#60a5fa" strokeWidth="1.5" />
          <circle cx="134" cy="160" r="6" fill="#60a5fa" />
          <circle cx="158" cy="160" r="6" fill="#a78bfa" />
        </g>
      );
    case 'desktop-app':
      return (
        <g>
          <rect x="46" y="26" width="308" height="184" rx="10" fill="#0b1222" stroke="#334155" strokeWidth="2" />
          <rect x="60" y="40" width="68" height="156" rx="6" fill="#111a2e" />
          <rect x="138" y="40" width="202" height="58" rx="6" fill="#14203b" />
          <rect x="138" y="108" width="96" height="88" rx="6" fill="#14203b" />
          <rect x="244" y="108" width="96" height="88" rx="6" fill="#161a3b" stroke="#6366f1" strokeOpacity="0.5" />
          <rect x="176" y="210" width="48" height="16" fill="#1e293b" />
          <rect x="148" y="226" width="104" height="8" rx="4" fill="#334155" />
        </g>
      );
    case 'python-dev':
      return (
        <g>
          <rect x="42" y="28" width="316" height="204" rx="10" fill="#0a101f" stroke="#283548" />
          <rect x="60" y="54" width="110" height="10" rx="3" fill="#60a5fa" />
          <rect x="76" y="74" width="150" height="10" rx="3" fill="#a78bfa" />
          <rect x="92" y="94" width="180" height="10" rx="3" fill="#34d399" />
          <rect x="92" y="114" width="130" height="10" rx="3" fill="#cbd5e1" />
          <rect x="76" y="134" width="160" height="10" rx="3" fill="#38bdf8" />
          <rect x="60" y="164" width="280" height="48" rx="8" fill="#111b30" stroke="#2563eb" strokeOpacity="0.4" />
          <rect x="76" y="182" width="140" height="10" rx="3" fill="#34d399" />
        </g>
      );
    case 'js-dev':
      return (
        <g>
          <rect x="42" y="28" width="316" height="204" rx="10" fill="#0a101f" stroke="#283548" />
          <rect x="62" y="48" width="132" height="164" rx="8" fill="#111a2e" />
          <rect x="76" y="64" width="84" height="9" rx="3" fill="#38bdf8" />
          <rect x="88" y="84" width="90" height="9" rx="3" fill="#818cf8" />
          <rect x="88" y="104" width="70" height="9" rx="3" fill="#60a5fa" />
          <rect x="76" y="124" width="96" height="9" rx="3" fill="#cbd5e1" />
          <rect x="208" y="48" width="130" height="164" rx="8" fill="#131e38" stroke="#3b82f6" strokeOpacity="0.5" />
          <circle cx="273" cy="110" r="28" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <ellipse cx="273" cy="110" rx="44" ry="16" fill="none" stroke="#818cf8" strokeWidth="2" transform="rotate(30 273 110)" />
          <ellipse cx="273" cy="110" rx="44" ry="16" fill="none" stroke="#60a5fa" strokeWidth="2" transform="rotate(-30 273 110)" />
          <circle cx="273" cy="110" r="6" fill="#38bdf8" />
        </g>
      );
    case 'wordpress':
      return (
        <g>
          <rect x="44" y="28" width="312" height="204" rx="10" fill="#0b1222" stroke="#283548" />
          <rect x="44" y="28" width="76" height="204" rx="10" fill="#111a2e" />
          <rect x="56" y="48" width="52" height="10" rx="3" fill="#3b82f6" />
          <rect x="56" y="70" width="52" height="8" rx="3" fill="#64748b" />
          <rect x="56" y="88" width="52" height="8" rx="3" fill="#64748b" />
          <rect x="56" y="106" width="52" height="8" rx="3" fill="#64748b" />
          <rect x="136" y="46" width="202" height="72" rx="8" fill="#15213d" stroke="#3b82f6" strokeOpacity="0.45" />
          <rect x="152" y="64" width="120" height="12" rx="4" fill="#e2e8f0" />
          <rect x="152" y="84" width="84" height="18" rx="5" fill={accentUrl} />
          <rect x="136" y="132" width="96" height="82" rx="8" fill="#131c31" />
          <rect x="242" y="132" width="96" height="82" rx="8" fill="#131c31" />
        </g>
      );
    case 'landing-page':
      return (
        <g>
          <rect x="76" y="20" width="248" height="220" rx="10" fill="#0b1222" stroke="#334155" />
          <rect x="92" y="36" width="216" height="84" rx="8" fill={accentUrl} fillOpacity="0.22" stroke="#3b82f6" strokeOpacity="0.5" />
          <rect x="130" y="54" width="140" height="12" rx="4" fill="#f8fafc" />
          <rect x="150" y="74" width="100" height="8" rx="3" fill="#94a3b8" />
          <rect x="160" y="92" width="80" height="20" rx="6" fill={accentUrl} />
          <rect x="92" y="132" width="66" height="44" rx="6" fill="#131e36" />
          <rect x="167" y="132" width="66" height="44" rx="6" fill="#131e36" />
          <rect x="242" y="132" width="66" height="44" rx="6" fill="#131e36" />
          <rect x="92" y="186" width="216" height="40" rx="6" fill="#111a2e" />
        </g>
      );
    case 'crm':
      return (
        <g>
          <rect x="38" y="28" width="324" height="204" rx="10" fill="#0b1222" stroke="#283548" />
          <rect x="52" y="44" width="90" height="172" rx="8" fill="#111a2e" />
          <rect x="62" y="56" width="70" height="8" rx="3" fill="#60a5fa" />
          <rect x="62" y="74" width="70" height="36" rx="6" fill="#192644" />
          <rect x="62" y="118" width="70" height="36" rx="6" fill="#192644" />
          <rect x="154" y="44" width="90" height="172" rx="8" fill="#111a2e" />
          <rect x="164" y="56" width="70" height="8" rx="3" fill="#a78bfa" />
          <rect x="164" y="74" width="70" height="42" rx="6" fill="#1f1e4a" stroke="#7c3aed" strokeOpacity="0.5" />
          <rect x="164" y="124" width="70" height="36" rx="6" fill="#192644" />
          <rect x="256" y="44" width="90" height="172" rx="8" fill="#111a2e" />
          <rect x="266" y="56" width="70" height="8" rx="3" fill="#34d399" />
          <rect x="266" y="74" width="70" height="46" rx="6" fill="#132e2e" stroke="#10b981" strokeOpacity="0.5" />
        </g>
      );
    case 'automation':
      return (
        <g>
          <line x1="116" y1="84" x2="200" y2="130" stroke="#3b82f6" strokeWidth="2.5" />
          <line x1="116" y1="176" x2="200" y2="130" stroke="#7c3aed" strokeWidth="2.5" />
          <line x1="200" y1="130" x2="292" y2="130" stroke="#34d399" strokeWidth="2.5" />
          <rect x="46" y="58" width="84" height="52" rx="10" fill="#111b32" stroke="#3b82f6" />
          <rect x="46" y="150" width="84" height="52" rx="10" fill="#161938" stroke="#7c3aed" />
          <circle cx="200" cy="130" r="30" fill={accentUrl} />
          <rect x="274" y="102" width="82" height="56" rx="10" fill="#10252a" stroke="#10b981" />
        </g>
      );
    case 'database':
      return (
        <g>
          <ellipse cx="200" cy="64" rx="86" ry="22" fill="#19294d" stroke="#3b82f6" strokeWidth="2" />
          <path d="M114 64 L114 112 A86 22 0 0 0 286 112 L286 64" fill="#111b33" stroke="#3b82f6" strokeWidth="2" />
          <path d="M114 112 L114 156 A86 22 0 0 0 286 156 L286 112" fill="#0e1629" stroke="#6366f1" strokeWidth="2" />
          <path d="M114 156 L114 198 A86 22 0 0 0 286 198 L286 156" fill="#0b1222" stroke="#3b82f6" strokeWidth="2" />
          <circle cx="256" cy="96" r="4" fill="#34d399" />
          <circle cx="256" cy="142" r="4" fill="#60a5fa" />
          <circle cx="256" cy="184" r="4" fill="#a78bfa" />
        </g>
      );
    case 'hosting':
      return (
        <g>
          <rect x="64" y="42" width="272" height="52" rx="8" fill="#111a2e" stroke="#283548" />
          <circle cx="90" cy="68" r="7" fill="#22c55e" />
          <rect x="112" y="62" width="120" height="12" rx="4" fill="#cbd5e1" />
          <rect x="64" y="104" width="272" height="52" rx="8" fill="#111a2e" stroke="#3b82f6" strokeOpacity="0.6" />
          <circle cx="90" cy="130" r="7" fill="#3b82f6" />
          <rect x="112" y="124" width="144" height="12" rx="4" fill="#e2e8f0" />
          <rect x="64" y="166" width="272" height="52" rx="8" fill="#111a2e" stroke="#283548" />
          <circle cx="90" cy="192" r="7" fill="#a78bfa" />
          <rect x="112" y="186" width="104" height="12" rx="4" fill="#94a3b8" />
        </g>
      );
    case 'consultation':
    default:
      return (
        <g>
          <rect x="46" y="34" width="308" height="192" rx="12" fill="#0b1222" stroke="#283548" />
          <rect x="68" y="56" width="110" height="72" rx="8" fill="#14203b" stroke="#3b82f6" strokeOpacity="0.5" />
          <rect x="82" y="74" width="82" height="10" rx="3" fill="#e2e8f0" />
          <rect x="82" y="94" width="60" height="8" rx="3" fill="#60a5fa" />
          <rect x="200" y="56" width="132" height="72" rx="8" fill="#161938" stroke="#7c3aed" strokeOpacity="0.5" />
          <polyline points="216,110 242,92 268,98 310,72" fill="none" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
          <rect x="68" y="142" width="264" height="64" rx="8" fill="#111a2e" />
          <rect x="84" y="160" width="180" height="10" rx="3" fill="#cbd5e1" />
          <rect x="84" y="180" width="120" height="8" rx="3" fill="#64748b" />
        </g>
      );
  }
}
