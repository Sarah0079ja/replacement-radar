import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  alt?: string;
};

export function BrandLogo({ className, alt = "" }: BrandLogoProps) {
  return (
    <Image
      className={className}
      src="/responsehvac-logo.png"
      alt={alt}
      width={512}
      height={512}
      priority={false}
      style={{ display: "block", objectFit: "contain", background: "transparent", border: 0, borderRadius: 0, color: "transparent", fontSize: 0 }}
    />
  );
}
