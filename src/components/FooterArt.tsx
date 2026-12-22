// Faint line drawings of the tools of the trade behind the footer: a cinema camera,
// a clapperboard, a microphone and a strip of film.
export default function FooterArt() {
  return (
    <svg className="ft-art" viewBox="0 0 1600 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {/* cinema camera, big, on the right */}
      <g transform="translate(980 120)">
        <circle cx="120" cy="70" r="70" /><circle cx="120" cy="70" r="14" /><circle cx="120" cy="70" r="44" strokeDasharray="6 10" />
        <circle cx="290" cy="70" r="70" /><circle cx="290" cy="70" r="14" /><circle cx="290" cy="70" r="44" strokeDasharray="6 10" />
        <rect x="40" y="150" width="340" height="190" rx="14" />
        <rect x="80" y="185" width="110" height="70" rx="6" />
        <circle cx="330" cy="200" r="10" />
        <path d="M380 205 L430 190 L430 300 L380 285" />
        <path d="M430 175 L540 130 L540 360 L430 315 Z" />
        <path d="M460 190 L460 300 M500 170 L500 320" />
        <path d="M150 340 L110 520 M210 340 L210 520 M270 340 L310 520 M90 520 L330 520" />
        <path d="M40 260 L0 260 L0 300 L40 300" />
      </g>
      {/* clapperboard, tilted, on the left */}
      <g transform="translate(80 300) rotate(-10)">
        <rect x="0" y="60" width="280" height="190" rx="8" />
        <path d="M0 60 L280 60 L280 100 L0 100 Z" />
        <path d="M30 60 L60 100 M90 60 L120 100 M150 60 L180 100 M210 60 L240 100" />
        <path d="M0 60 L270 0 L280 36 L8 96" />
        <path d="M40 22 L64 62 M110 8 L132 46 M180 -6 L200 30" transform="translate(0 0)" />
        <path d="M24 140 L256 140 M24 190 L256 190 M140 100 L140 250" />
      </g>
      {/* microphone, centre */}
      <g transform="translate(640 260)">
        <rect x="0" y="0" width="80" height="150" rx="40" />
        <path d="M10 40 L70 40 M10 70 L70 70 M10 100 L70 100" />
        <path d="M-30 110 C-30 200 110 200 110 110" />
        <path d="M40 180 L40 260 M0 260 L80 260" />
      </g>
      {/* film strip along the bottom */}
      <g transform="translate(-20 560) rotate(-3)">
        <path d="M0 0 L1660 0 M0 70 L1660 70" />
        {Array.from({ length: 42 }, (_, i) => <rect key={i} x={10 + i * 40} y="10" width="20" height="12" rx="2" />)}
        {Array.from({ length: 42 }, (_, i) => <rect key={`b${i}`} x={10 + i * 40} y="48" width="20" height="12" rx="2" />)}
      </g>
    </svg>
  );
}
