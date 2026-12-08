import Image from "next/image";
import type { Photo } from "@/content/photos";

export function SiteImage({
  photo,
  priority = false,
  fill = false,
  sizes = "(max-width: 800px) 100vw, 1120px",
  className,
}: {
  photo: Photo;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  className?: string;
}) {
  if (fill) {
    return (
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        style={{ objectFit: "cover" }}
      />
    );
  }
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
