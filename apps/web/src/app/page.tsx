import Link from 'next/link';
import Image from 'next/image';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { Heart, Shield, Users, Clock, ChevronRight, Star, Quote, Lock, Sparkles, Smartphone } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { auth } from '@/lib/auth';
import { pageMetadata } from '@/lib/seo';
import { StoreBadges } from '@/components/app-download/StoreBadges';
import { PhoneMockup } from '@/components/app-download/PhoneMockup';

export const metadata = pageMetadata({
  path: '/',
  title: 'At-Tayyibun | Muslim Matrimony in the United States',
  description:
    'At-Tayyibun is a privacy-first, halal-oriented matrimony platform designed for Muslims in the United States. Find your righteous spouse with dignity and respect.',
});

const successStories = [
  {
    names: 'Omar & Fatima',
    location: 'Chicago, IL',
    quote: 'What stood out was how respectful the process was. No endless chatting - just a contact request, family involvement, and a halal path to marriage. Jazakallahu Khairan to the At-Tayyibun team.',
    year: '2024',
  },
];

const features = [
  {
    icon: Shield,
    title: 'Privacy Sanctuary',
    description: 'No real photos, ever. Profiles show a cartoon avatar, and contact details are shared only when you approve a request.',
  },
  {
    icon: Users,
    title: 'Guardian-Led Process',
    description: 'Parents, guardians, or siblings can create profiles and manage connections. Family involvement from the very first step.',
  },
  {
    icon: Heart,
    title: 'Halal-Oriented',
    description: 'Designed for nikah, not dating. Respectful communication focused on serious marriage intentions.',
  },
  {
    icon: Lock,
    title: 'Data Encrypted',
    description: 'Last names, bios and biodata, including guardian details, are encrypted at rest with AES-256-GCM. Our Privacy Policy lists what is and is not encrypted.',
  },
];

export default async function HomePage() {
  // Signed-in users have no use for the marketing page — and better-auth's
  // default post-verification callback drops them here. Resolve the session on
  // the server so they never see a flash of the logged-out landing page.
  let signedIn = false;
  try {
    signedIn = !!(await auth.api.getSession({ headers: await headers() }));
  } catch {
    // Session lookup hits the database. This is the public landing page, so a
    // DB hiccup must not take it down — fall through and render it logged-out.
  }
  if (signedIn) {
    redirect('/browse');
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ============ HERO SECTION ============ */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        {/* Light mode: warm gradient. Dark mode: original dark gradient */}
        <div className="absolute inset-0 dark:bg-gradient-dark" style={{ background: 'var(--color-bg)' }} />
        <div className="absolute inset-0 dark:bg-gradient-glow" />

        {/* Mobile only: hero image as full background */}
        <div className="absolute inset-0 lg:hidden">
          <Image
            src="/hero-couple-sunset-light.webp"
            alt=""
            fill
            className="object-cover object-[center_20%] scale-[1.18] dark:hidden"
            priority
          />
          <Image
            src="/hero-couple-sunset.webp"
            alt=""
            fill
            className="object-cover object-[center_20%] scale-[1.18] hidden dark:block"
            priority
          />
          {/* Light-mode overlay — fades image into page color at bottom */}
          <div className="absolute inset-0 dark:hidden" style={{
            background: 'linear-gradient(180deg, rgba(250,248,245,0.15) 0%, rgba(250,248,245,0.5) 38%, rgba(250,248,245,0.9) 62%, #FAF8F5 80%)'
          }} />
          {/* Dark-mode overlay */}
          <div className="absolute inset-0 hidden dark:block" style={{
            background: 'linear-gradient(180deg, rgba(15,15,26,0.15) 0%, rgba(15,15,26,0.5) 38%, rgba(15,15,26,0.9) 62%, #0f0f1a 80%)'
          }} />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, var(--color-gold-500) 0%, transparent 70%)' }}
        />
        <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, var(--color-gold-500) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="animate-fade-in">
              {/* Quranic Ayah */}
              <div className="mb-8 inline-block">
                <div className="card px-6 py-4 border-l-4" style={{ borderLeftColor: 'var(--color-gold-500)' }}>
                  <p className="text-xl sm:text-2xl font-serif leading-relaxed mb-2" dir="rtl" lang="ar" style={{ color: 'var(--color-gold-500)' }}>
                    &#1575;&#1604;&#1591;&#1617;&#1614;&#1610;&#1617;&#1616;&#1576;&#1614;&#1575;&#1578;&#1615; &#1604;&#1616;&#1604;&#1591;&#1617;&#1614;&#1610;&#1617;&#1616;&#1576;&#1616;&#1610;&#1606;&#1614; &#1608;&#1614;&#1575;&#1604;&#1591;&#1617;&#1614;&#1610;&#1617;&#1616;&#1576;&#1615;&#1608;&#1606;&#1614; &#1604;&#1616;&#1604;&#1591;&#1617;&#1614;&#1610;&#1617;&#1616;&#1576;&#1614;&#1575;&#1578;&#1616;
                  </p>
                  <p className="text-sm italic" style={{ color: 'var(--color-text-secondary)' }}>
                    &ldquo;Good women are for good men, and good men are for good women.&rdquo;
                  </p>
                  <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                    — Surah An-Nur (24:26)
                  </p>
                </div>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ color: 'var(--color-text)' }}>
                Find Your{' '}
                <span className="font-serif italic text-gradient-gold">Half,</span>
                <br />
                Preserving Sacred Values
              </h1>

              <p className="text-lg sm:text-xl mb-8 max-w-xl leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                At-Tayyibun is a privacy-first matrimony platform designed for Muslims
                in the United States. Parents and guardians can create profiles and connect
                on behalf of their families.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup" className="btn-primary px-8 py-4 text-lg">
                  Create Account
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Link>
                <Link href="/browse" className="btn-secondary px-8 py-4 text-lg">
                  Browse Profiles
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="mt-10 flex flex-wrap gap-6 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" style={{ color: 'var(--color-gold-500)' }} />
                  <span>Privacy-First</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" style={{ color: 'var(--color-gold-500)' }} />
                  <span>Family Involvement</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" style={{ color: 'var(--color-gold-500)' }} />
                  <span>Guardian-Led</span>
                </div>
              </div>

              <Link
                href="/download"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold hover:opacity-80 transition"
                style={{ color: 'var(--color-gold-500)' }}
              >
                <Smartphone className="w-4 h-4" />
                Get the app for iPhone and Android
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right: Hero Image */}
            <div className="hidden lg:flex justify-center animate-slide-up">
              <div className="relative w-[460px] h-[460px]">
                {/* Gold ambient glow */}
                <div
                  className="absolute -inset-8 blur-3xl opacity-25 pointer-events-none"
                  style={{ background: 'radial-gradient(circle at center, var(--color-gold-500) 0%, transparent 65%)' }}
                />
                {/* Image — overflow-hidden + scale crops the decorative border */}
                <div className="relative w-full h-full rounded-3xl overflow-hidden">
                  <Image
                    src="/hero-couple-sunset-light.webp"
                    alt="Muslim couple overlooking a coastal sunset together"
                    fill
                    className="object-cover scale-[1.18] origin-center dark:hidden"
                    priority
                  />
                  <Image
                    src="/hero-couple-sunset.webp"
                    alt="Muslim couple overlooking a coastal sunset together"
                    fill
                    className="object-cover scale-[1.18] origin-center hidden dark:block"
                    priority
                  />
                  {/* Bottom page-blend gradient */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, var(--color-bg) 0%, transparent 100%)' }}
                  />
                  {/* Subtle side fades */}
                  <div
                    className="absolute inset-y-0 left-0 w-12 pointer-events-none"
                    style={{ background: 'linear-gradient(to right, var(--color-bg) 0%, transparent 100%)' }}
                  />
                  <div
                    className="absolute inset-y-0 right-0 w-12 pointer-events-none"
                    style={{ background: 'linear-gradient(to left, var(--color-bg) 0%, transparent 100%)' }}
                  />
                  {/* Top fade */}
                  <div
                    className="absolute top-0 left-0 right-0 h-12 pointer-events-none"
                    style={{ background: 'linear-gradient(to bottom, var(--color-bg) 0%, transparent 100%)' }}
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 card px-4 py-2 flex items-center gap-2 shadow-soft whitespace-nowrap z-10">
                  <Sparkles className="w-4 h-4" style={{ color: 'var(--color-gold-500)' }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>Halal Connections</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES SECTION ============ */}
      <section className="py-24" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--color-gold-500)' }}>
              Why At-Tayyibun
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
              Built on <span className="text-gradient-gold">Sacred Principles</span>
            </h2>
            <p className="max-w-2xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
              Every feature designed with Islamic values and your privacy at its core.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="card p-6 text-center group hover:border-gold-500/30 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors"
                  style={{ backgroundColor: 'var(--color-gold-100)' }}
                >
                  <f.icon className="w-7 h-7" style={{ color: 'var(--color-gold-500)' }} />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2" style={{ color: 'var(--color-text)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--color-gold-500)' }}>
              Simple & Respectful
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold" style={{ color: 'var(--color-text)' }}>
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create Profile', desc: 'You or your guardian signs up and creates a profile with basic information and a cartoon avatar.' },
              { step: '02', title: 'Browse & Connect', desc: 'Browse profiles. Found someone compatible? Send a contact request through the platform.' },
              { step: '03', title: 'Families Connect', desc: 'Once a request is accepted, the member chooses to share a guardian\'s contact or their own. The sender views it once through a sign-in link. Families take it from there.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="text-5xl font-heading font-bold mb-4 text-gradient-gold opacity-60">{item.step}</div>
                <h3 className="font-heading text-xl font-semibold mb-2" style={{ color: 'var(--color-text)' }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SUCCESS STORIES ============ */}
      <section className="py-24" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--color-gold-500)' }}>
              Blessed Unions
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
              <span className="text-gradient-gold">A Success Story</span>
            </h2>
            <p className="max-w-2xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
              Alhamdulillah, one couple shares their path to a blessed union through At-Tayyibun.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {successStories.map((story) => (
              <div key={story.names} className="card p-6 relative">
                <Quote className="w-8 h-8 absolute top-4 right-4 opacity-10" style={{ color: 'var(--color-gold-500)' }} />
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" style={{ color: 'var(--color-gold-500)' }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                  &ldquo;{story.quote}&rdquo;
                </p>
                <div className="pt-4" style={{ borderTop: '1px solid var(--color-border)' }}>
                  <p className="font-semibold" style={{ color: 'var(--color-gold-500)' }}>{story.names}</p>
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{story.location} &middot; Married {story.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ GET THE APP ============ */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <p className="text-sm font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--color-gold-500)' }}>
              iPhone &middot; iPad &middot; Android
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
              Take At-Tayyibun <span className="text-gradient-gold">with you</span>
            </h2>
            <p className="mb-8 max-w-xl mx-auto lg:mx-0" style={{ color: 'var(--color-text-secondary)' }}>
              Browse profiles and answer contact requests from your phone. Same account,
              same privacy rules as the website.
            </p>
            <StoreBadges className="justify-center lg:justify-start" />
            <Link
              href="/download"
              className="inline-flex items-center mt-6 text-sm font-semibold hover:opacity-80 transition"
              style={{ color: 'var(--color-gold-500)' }}
            >
              More about the app
              <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="relative flex justify-center">
            <div
              className="absolute inset-0 blur-3xl opacity-20 pointer-events-none"
              style={{ background: 'radial-gradient(circle at center, var(--color-gold-500) 0%, transparent 60%)' }}
            />
            <div className="relative flex items-end">
              <PhoneMockup
                src="/app/requests.webp"
                alt="Contact requests in the At-Tayyibun app"
                className="hidden sm:block w-48 lg:w-52 -mr-12 mb-8 -rotate-6"
              />
              <PhoneMockup
                src="/app/browse.webp"
                alt="Browsing profiles in the At-Tayyibun app"
                className="w-56 lg:w-64 z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA SECTION ============ */}
      <section className="py-24" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6" style={{ color: 'var(--color-text)' }}>
            Begin Your Search Today
          </h2>
          <p className="mb-8 max-w-xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
            Join Muslim families across the United States.
          </p>
          <Link href="/signup" className="btn-primary px-8 py-4 text-lg inline-flex">
            Create Account
            <ChevronRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="py-12" style={{ borderTop: '1px solid var(--color-border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Logo */}
            <div className="flex items-center justify-center md:justify-start gap-3">
              <Image
                src="/at-tayyibun-logo.png"
                alt="At-Tayyibun Logo"
                width={36}
                height={36}
                className="rounded-full"
              />
              <span className="font-heading font-semibold text-gradient-gold">At-Tayyibun</span>
            </div>

            {/* Links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              <Link href="/about" className="hover:opacity-80 transition">Our Story</Link>
              <Link href="/download" className="hover:opacity-80 transition">Get the App</Link>
              <Link href="/privacy" className="hover:opacity-80 transition">Privacy Policy</Link>
              <Link href="/terms" className="hover:opacity-80 transition">Terms of Use</Link>
              <Link href="/contact" className="hover:opacity-80 transition">Support</Link>
            </div>

            {/* Copyright */}
            <p className="text-sm text-center md:text-right" style={{ color: 'var(--color-text-muted)' }}>
              &copy; {new Date().getFullYear()} At-Tayyibun. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
