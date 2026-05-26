import Image from "next/image";

export function ArticleVisual({
  priority = false,
  compact = false
}: {
  priority?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[24px] bg-hero-glow ${compact ? "aspect-[16/10]" : "aspect-[16/9]"}`}
    >
      <Image
        src="/article-placeholder.svg"
        alt="IPL article visual placeholder"
        fill
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        sizes={compact ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 1024px) 100vw, 70vw"}
        className="object-cover"
      />
    </div>
  );
}

