/** Illustrated street map of the neighbourhood with the venue pinned. Decorative SVG; swap for an embed if you like. */
export function AreaMap({ label }: { label: string }) {
  return (
    <figure className="relative overflow-hidden border border-line bg-[#f3eee6]">
      <svg viewBox="0 0 600 420" role="img" aria-label={label} className="block h-auto w-full">
        <rect width="600" height="420" fill="#f3eee6" />
        <path d="M-20 300 C 120 260, 220 340, 360 300 S 560 230, 640 260 L640 420 L-20 420Z" fill="#cfd8d6" />
        <path d="M-20 300 C 120 260, 220 340, 360 300 S 560 230, 640 260" fill="none" stroke="#b5c3c0" strokeWidth="2" />
        <g stroke="#ffffff" strokeWidth="14" strokeLinecap="round" fill="none">
          <path d="M40 60 L560 120" />
          <path d="M80 250 L540 200" />
          <path d="M200 20 L250 280" />
          <path d="M420 10 L400 240" />
        </g>
        <g stroke="#e3dbcf" strokeWidth="6" strokeLinecap="round" fill="none">
          <path d="M40 170 L300 150" />
          <path d="M320 60 L330 230" />
        </g>
        <g fill="#e6dfd3">
          <rect x="70" y="85" width="110" height="60" />
          <rect x="270" y="105" width="110" height="80" />
          <rect x="440" y="130" width="90" height="55" />
          <rect x="90" y="185" width="90" height="45" />
        </g>
        <path d="M60 110 l20 0" stroke="#9a9189" strokeDasharray="2 4" />
        <text x="250" y="355" fill="#6f7f7c" fontFamily="Crimson Pro, serif" fontSize="18" fontStyle="italic">The river</text>
        <text x="455" y="105" fill="#7d5e35" fontFamily="Crimson Pro, serif" fontSize="14" letterSpacing="2">LANTERN ROW</text>
        <g transform="translate(395 226)">
          <circle r="28" fill="#b08d57" opacity="0.18">
            <animate attributeName="r" values="18;32;18" dur="3s" repeatCount="indefinite" />
          </circle>
          <path d="M0 -26 C 14 -26 20 -16 20 -8 C 20 6 0 18 0 18 C 0 18 -20 6 -20 -8 C -20 -16 -14 -26 0 -26Z" fill="#16110e" />
          <circle cy="-8" r="6" fill="#d4b37c" />
        </g>
        <g transform="translate(250 268)">
          <rect x="-10" y="-10" width="20" height="20" fill="#5f5750" />
          <text y="5" textAnchor="middle" fill="#fff" fontFamily="sans-serif" fontSize="11" fontWeight="700">T</text>
        </g>
      </svg>
    </figure>
  )
}
