import Image from "next/image";

// À garder en phase avec images.remotePatterns dans next.config.ts
const HOTES_OPTIMISES = ["traffy221.wordpress.com"];

function optimisable(src: string) {
  if (src.startsWith("/")) return true;
  try {
    return HOTES_OPTIMISES.includes(new URL(src).hostname);
  } catch {
    return false;
  }
}

/** Image de couverture. Une adresse d'un hôte inconnu s'affiche sans passer par l'optimiseur. */
export default function Cover({
  src,
  sizes,
  priority = false,
  className = "",
  alt = "",
}: {
  src: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  alt?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-line ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        unoptimized={!optimisable(src)}
        className="object-cover"
      />
    </div>
  );
}
