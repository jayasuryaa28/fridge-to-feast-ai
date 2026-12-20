interface BrandLogoProps {
  size?: number;
}

export function BrandLogo({ size = 30 }: BrandLogoProps) {
  return (
    <img
      src="./icons/logo.png"
      alt="Fridge to Feast logo"
      width={size}
      height={size}
      className="shrink-0 rounded-xl object-cover shadow-sm"
    />
  );
}
