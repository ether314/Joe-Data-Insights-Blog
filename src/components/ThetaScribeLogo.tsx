import Image from "next/image";

interface ThetaScribeLogoProps {
  className?: string;
  size?: number;
}

/** Theta Scribe brand mark (96 px copy of public/images/theta-scribe-icon.png). */
export function ThetaScribeLogo({ className = "", size = 36 }: ThetaScribeLogoProps) {
  return (
    <Image
      src="/theta-scribe-logo.png"
      alt=""
      width={size}
      height={size}
      className={className}
      aria-hidden
      priority
    />
  );
}
