// Store links and badge-style buttons shared by /download and the home page.
// The apps ship only through the stores.

export const APP_STORE_URL = 'https://apps.apple.com/app/id6805307609';
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.attayyibun.at_tayyibun';

export function AppleLogo({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.54c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.87-.76-1.48.02-2.84.86-3.6 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.7.71 2.87.69 1.18-.02 1.93-1.08 2.65-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.32-3.5zM14.86 5.6c.6-.74 1.01-1.76.9-2.78-.87.04-1.93.58-2.56 1.31-.56.65-1.06 1.7-.93 2.7.97.08 1.97-.5 2.59-1.23z" />
    </svg>
  );
}

export function PlayLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.6 1.8c-.3.3-.4.7-.4 1.2v18c0 .5.1.9.4 1.2l10-10.2-10-10.2zm11.1 11.3l2.6 2.6-11.2 6.4c-.4.2-.9.3-1.2.1l9.8-9.1zm0-2.2L4.9 1.8c.3-.2.8-.1 1.2.1l11.2 6.4-2.6 2.6zm3.8.2l-2.8 2.9 2.8 2.9 3.1-1.8c.9-.5.9-1.7 0-2.2l-3.1-1.8z" />
    </svg>
  );
}

const badgeClass =
  'inline-flex items-center gap-3 h-14 min-w-[11.5rem] pl-4 pr-5 rounded-xl bg-[#0b0b12] text-white ' +
  'border border-white/15 transition hover:-translate-y-0.5 hover:shadow-lg ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold-500)] ' +
  'focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]';

export function AppStoreBadge() {
  return (
    <a
      href={APP_STORE_URL}
      className={badgeClass}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download At-Tayyibun on the App Store"
    >
      <AppleLogo />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[11px] font-medium opacity-80">Download on the</span>
        <span className="text-xl font-semibold tracking-tight">App Store</span>
      </span>
    </a>
  );
}

export function GooglePlayBadge() {
  return (
    <a
      href={PLAY_STORE_URL}
      className={badgeClass}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get At-Tayyibun on Google Play"
    >
      <PlayLogo />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[11px] font-medium uppercase tracking-wide opacity-80">Get it on</span>
        <span className="text-xl font-semibold tracking-tight">Google Play</span>
      </span>
    </a>
  );
}

export function StoreBadges({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <AppStoreBadge />
      <GooglePlayBadge />
    </div>
  );
}
