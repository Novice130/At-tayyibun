import Image from 'next/image';

// A plain phone frame around a real store screenshot (1320x2868, status bar
// and Dynamic Island are already in the image).
export function PhoneMockup({
  src,
  alt,
  className = '',
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative rounded-[2.75rem] bg-[#0b0b12] p-2.5 shadow-2xl ring-1 ring-black/10 dark:ring-white/10 ${className}`}
    >
      <div className="relative aspect-[1320/2868] overflow-hidden rounded-[2.25rem] bg-[var(--color-bg)]">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 280px, 60vw" className="object-cover" priority={priority} />
      </div>
    </div>
  );
}
