import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Send, ShieldCheck, ChevronRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import {
  AppleLogo,
  PlayLogo,
  StoreBadges,
  APP_STORE_URL,
  PLAY_STORE_URL,
} from '@/components/app-download/StoreBadges';
import { PhoneMockup } from '@/components/app-download/PhoneMockup';

export const metadata: Metadata = {
  title: 'Get the app | At-Tayyibun',
  description:
    'Get the At-Tayyibun app for iPhone, iPad and Android to browse profiles and manage contact requests from your phone.',
};

const highlights = [
  {
    icon: Search,
    title: 'Browse profiles',
    text: 'Search and filter profiles, wherever you are.',
  },
  {
    icon: Send,
    title: 'Send and answer requests',
    text: 'Incoming and outgoing contact requests, all in one place.',
  },
  {
    icon: ShieldCheck,
    title: 'Same privacy as the website',
    text: 'Cartoon avatars only. Contact details are shared only when you approve.',
  },
];

const qrCodes = [
  { name: 'App Store', device: 'iPhone and iPad', href: APP_STORE_URL, qr: '/app/qr-app-store.svg', Logo: AppleLogo },
  { name: 'Google Play', device: 'Android phones', href: PLAY_STORE_URL, qr: '/app/qr-google-play.svg', Logo: PlayLogo },
];

export default function DownloadPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div
          className="absolute -top-24 right-0 w-[36rem] h-[36rem] rounded-full opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--color-gold-500) 0%, transparent 70%)' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in text-center lg:text-left">
            <p className="text-sm font-medium uppercase tracking-widest mb-4" style={{ color: 'var(--color-gold-500)' }}>
              iPhone &middot; iPad &middot; Android
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ color: 'var(--color-text)' }}>
              At-Tayyibun,{' '}
              <span className="font-serif italic text-gradient-gold">in your pocket</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              Browse profiles and manage contact requests from your phone. Free to
              download. Sign in with the same account you use on the website.
            </p>

            <StoreBadges className="justify-center lg:justify-start" />

            <p className="mt-4 text-xs" style={{ color: 'var(--color-text-muted)' }}>
              iOS 15 or later &middot; Android 7.0 or later
            </p>

            <ul className="mt-10 space-y-5 max-w-md mx-auto lg:mx-0 text-left">
              {highlights.map((h) => (
                <li key={h.title} className="flex gap-4">
                  <span
                    className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: 'var(--color-gold-100)' }}
                  >
                    <h.icon className="w-5 h-5" style={{ color: 'var(--color-gold-500)' }} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold" style={{ color: 'var(--color-text)' }}>{h.title}</span>
                    <span className="block text-sm" style={{ color: 'var(--color-text-secondary)' }}>{h.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Phones */}
          <div className="relative flex justify-center animate-slide-up">
            <div
              className="absolute inset-0 blur-3xl opacity-25 pointer-events-none"
              style={{ background: 'radial-gradient(circle at center, var(--color-gold-500) 0%, transparent 60%)' }}
            />
            <div className="relative flex items-end">
              <PhoneMockup
                src="/app/welcome.webp"
                alt="At-Tayyibun app welcome screen"
                className="hidden sm:block w-56 lg:w-60 -mr-16 mb-10 -rotate-6 opacity-95"
              />
              <PhoneMockup
                src="/app/browse.webp"
                alt="Browsing profiles in the At-Tayyibun app"
                className="w-60 lg:w-72 z-10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ QR CODES (computers only) ============ */}
      <section className="hidden md:block py-20" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-3" style={{ color: 'var(--color-text)' }}>
              On a computer?
            </h2>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Point your phone&apos;s camera at the code for your phone.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 max-w-2xl mx-auto">
            {qrCodes.map((q) => (
              <a
                key={q.name}
                href={q.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover p-8 flex flex-col items-center text-center"
              >
                <div className="rounded-2xl bg-white p-4 ring-1 ring-black/5">
                  <Image src={q.qr} alt={`QR code for At-Tayyibun on ${q.name}`} width={160} height={160} unoptimized />
                </div>
                <span className="mt-6 flex items-center gap-2 font-semibold" style={{ color: 'var(--color-text)' }}>
                  <q.Logo className="w-5 h-5" />
                  {q.name}
                </span>
                <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{q.device}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============ BROWSER FALLBACK ============ */}
      <section className="py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Prefer not to install anything? Everything in the app also works here in your browser.
          </p>
          <Link href="/signup" className="inline-flex items-center mt-4 font-semibold hover:opacity-80 transition" style={{ color: 'var(--color-gold-500)' }}>
            Create an account on the website
            <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
