interface BrandLogoProps {
  size?: number;
}

export function BrandLogo({ size = 30 }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-sm"
    >
      <defs>
        <linearGradient id="f2f-bg" x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E67A28" />
          <stop offset="55%" stopColor="#C95B12" />
          <stop offset="100%" stopColor="#8F3205" />
        </linearGradient>
        <linearGradient id="f2f-bowl" x1="30" y1="64" x2="98" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF9F2" />
          <stop offset="100%" stopColor="#FFE6CC" />
        </linearGradient>
        <linearGradient id="f2f-leaf" x1="62" y1="18" x2="94" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="100%" stopColor="#22A06B" />
        </linearGradient>
        <linearGradient id="f2f-flame" x1="44" y1="22" x2="66" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#FFF7ED" />
        </linearGradient>
      </defs>

      <rect width="128" height="128" rx="32" fill="url(#f2f-bg)" />
      <rect x="4" y="4" width="120" height="120" rx="28" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="2" />
      <circle cx="64" cy="60" r="38" fill="#FFF3E0" fillOpacity="0.1" />
      <path d="M55 58C43 51 41 37 52 24C51 35 61 38 61 48C61 52 58.5 55.5 55 58Z" fill="url(#f2f-flame)" />
      <path d="M40 58C35 52 35 44 41 39C40 45 45 48 45 53C45 55.2 43.2 57 40 58Z" fill="#FFE8C2" fillOpacity="0.9" />
      <path d="M65 55C65 37 78 24 94 22C93 39 81 53 65 55Z" fill="url(#f2f-leaf)" />
      <path d="M66 54C73 45 81 36 89 27" stroke="#ECFDF5" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.85" />
      <path d="M22 65C22 61.5 24.8 59 28.5 59H99.5C103.2 59 106 61.5 106 65C106 67.5 104 69 101.5 69H26.5C24 69 22 67.5 22 65Z" fill="#FFF8EE" />
      <path d="M30 69H98C98 89.5 82.8 103 64 103C45.2 103 30 89.5 30 69Z" fill="url(#f2f-bowl)" />
      <path d="M64 74L67.3 82.7L76 86L67.3 89.3L64 98L60.7 89.3L52 86L60.7 82.7L64 74Z" fill="#C95B12" />
      <circle cx="80" cy="77" r="2.2" fill="#E67A28" />
    </svg>
  );
}
