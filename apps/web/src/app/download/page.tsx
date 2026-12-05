import type { Metadata } from 'next';
import { Smartphone, Clock } from 'lucide-react';
import { Navbar } from '@/components/Navbar';

// The apps ship only through the stores. Set PLAY_STORE_URL to null to show
// the Android card as "coming soon" instead.
const APP_STORE_URL = 'https://apps.apple.com/app/id6805307609';
const PLAY_STORE_URL: string | null =
  'https://play.google.com/store/apps/details?id=com.attayyibun.at_tayyibun';

export const metadata: Metadata = {
  title: 'Get the app | At-Tayyibun',
  description:
    'Get the At-Tayyibun app for iPhone, iPad and Android to browse profiles and manage contact requests from your phone.',
};

function AppleLogo() {
  return (
    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.54c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.87-.76-1.48.02-2.84.86-3.6 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.7.71 2.87.69 1.18-.02 1.93-1.08 2.65-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.32-3.5zM14.86 5.6c.6-.74 1.01-1.76.9-2.78-.87.04-1.93.58-2.56 1.31-.56.65-1.06 1.7-.93 2.7.97.08 1.97-.5 2.59-1.23z" />
    </svg>
  );
}

function PlayLogo() {
  return (
    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.6 1.8c-.3.3-.4.7-.4 1.2v18c0 .5.1.9.4 1.2l10-10.2-10-10.2zm11.1 11.3l2.6 2.6-11.2 6.4c-.4.2-.9.3-1.2.1l9.8-9.1zm0-2.2L4.9 1.8c.3-.2.8-.1 1.2.1l11.2 6.4-2.6 2.6zm3.8.2l-2.8 2.9 2.8 2.9 3.1-1.8c.9-.5.9-1.7 0-2.2l-3.1-1.8z" />
    </svg>
  );
}

export default function DownloadPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-32 pb-16">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6"
              style={{ background: 'var(--color-gold-100)' }}
            >
              <Smartphone className="w-8 h-8" style={{ color: 'var(--color-gold-500)' }} />
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Get the <span className="text-gradient-gold">app</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
              Browse profiles and manage contact requests from your phone. Same
              account, same privacy rules as the website.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="card p-8 text-center">
              <a
                href={APP_STORE_URL}
                className="btn-primary w-full"
                target="_blank"
                rel="noopener noreferrer"
              >
                <AppleLogo />
                App Store
              </a>
              <p className="mt-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                iPhone and iPad &middot; iOS 15 and above
              </p>
            </div>

            <div className="card p-8 text-center">
              {PLAY_STORE_URL ? (
                <a
                  href={PLAY_STORE_URL}
                  className="btn-primary w-full"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlayLogo />
                  Google Play
                </a>
              ) : (
                <span className="btn-secondary w-full cursor-default" aria-disabled="true">
                  <Clock className="w-5 h-5 mr-2" />
                  Google Play: coming soon
                </span>
              )}
              <p className="mt-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                Android 7.0 and above
              </p>
            </div>
          </div>

          <p className="mt-8 text-sm text-center" style={{ color: 'var(--color-text-muted)' }}>
            Sign in with the same account you use on this website. Everything also
            works here in your browser.
          </p>
        </div>
      </section>
    </div>
  );
}
