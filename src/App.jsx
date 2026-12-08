import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Dumbbell,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import Navbar from './components/Navbar';
import TrialModal from './components/TrialModal';
import {
  buildWhatsAppUrl,
  GOOGLE_REVIEWS,
  GYM_INFO,
  HOURS_SCHEDULE,
  MEMBERSHIP_PLANS,
  ONBOARDING_STEPS,
  PROGRAMS,
  TRAINERS,
  TRANSFORMATIONS,
} from './data/gymData';

export default function App() {
  const [trialOpen, setTrialOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0A0A0D] pb-16 text-[#F5F5F7] md:pb-0">
      <Navbar onBookTrial={() => setTrialOpen(true)} />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10">
        {/* Background Photo + Editorial Vignette */}
        <div className="absolute inset-0">
          <img
            src={GYM_INFO.images.hero}
            alt="Muscle Engineer Gym floor in Vinoba Nagara, Shivamogga"
            className="h-full w-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0D] via-[#0A0A0D]/85 to-[#0A0A0D]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D] via-transparent to-[#0A0A0D]/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            {/* Google Rating + Location Pill */}
            <div className="inline-flex flex-wrap items-center gap-3 border border-white/15 bg-[#131318]/90 px-3.5 py-1.5 backdrop-blur-sm">
              <a
                href={GYM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-[#E11D48] transition-colors"
              >
                <Star className="h-3.5 w-3.5 fill-[#E11D48] text-[#E11D48]" />
                <span className="font-mono-num">{GYM_INFO.rating}</span>
                <span className="text-zinc-400 font-normal">on Google Maps</span>
              </a>
              <span className="h-3 w-px bg-white/15" />
              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-[#E11D48]" />
                Vinoba Nagara, Shivamogga
              </span>
            </div>

            {/* Headline */}
            <h1 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[5.25rem]">
              Engineer Your{' '}
              <span className="text-[#E11D48]">Strength.</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Clean, well-maintained strength &amp; conditioning floor on 60 Feet Road.
              Modern free weights, supportive coaches, and flexible batches from{' '}
              <span className="font-mono-num text-white">5:30 AM</span> to{' '}
              <span className="font-mono-num text-white">10:00 PM</span>.
            </p>

            {/* Dual Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => setTrialOpen(true)}
                className="w-full cursor-pointer bg-[#E11D48] px-7 py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#BE123C] sm:w-auto"
              >
                Book a Free Trial
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hi ${GYM_INFO.name}, I saw your website and would like to know about membership and trial timings.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border border-white/20 bg-[#131318]/80 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-white/40 hover:bg-[#1A1A22] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                WhatsApp Us
              </a>
            </div>

            {/* Key Facts Strip */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 sm:max-w-lg">
              <div>
                <div className="font-mono-num text-2xl font-bold text-white sm:text-3xl">
                  4.9<span className="text-[#E11D48]">★</span>
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  Google Rating
                </div>
              </div>
              <div>
                <div className="font-mono-num text-2xl font-bold text-white sm:text-3xl">
                  5:30<span className="text-sm font-normal text-zinc-400">AM</span>
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  Doors Open
                </div>
              </div>
              <div>
                <div className="font-mono-num text-2xl font-bold text-white sm:text-3xl">
                  6<span className="text-sm font-normal text-zinc-400"> Days</span>
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  Mon – Sat
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-STEP ONBOARDING STRIP */}
      <section className="border-b border-white/10 bg-[#131318]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3 md:gap-8">
            {ONBOARDING_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-4 border-l-2 border-[#E11D48]/60 pl-4 md:border-l md:border-white/10"
              >
                <span className="font-mono-num text-sm font-bold text-[#E11D48]">
                  {item.step}
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROGRAMS / TRAINING CATEGORIES */}
      <section id="programs" className="border-b border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E11D48]">
                Training Zones
              </span>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                Built For Every Goal
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Whether you are lifting for the first time or chasing hypertrophy and fat loss,
              our floor is structured around clear, measurable progression.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMS.map((program) => (
              <article
                key={program.id}
                className="group flex flex-col border border-white/10 bg-[#131318] transition-colors hover:border-white/25"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                  <img
                    src={program.image}
                    alt={program.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131318] via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 bg-[#0A0A0D]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-200 backdrop-blur-sm">
                    {program.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {program.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-zinc-300">
                    {program.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="h-1 w-1 bg-[#E11D48]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SOCIAL PROOF: GOOGLE REVIEWS & TRANSFORMATIONS */}
      <section id="reviews" className="border-b border-white/10 bg-[#131318] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Google Rating Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E11D48]">
                <Star className="h-3.5 w-3.5 fill-[#E11D48]" />
                Member Feedback
              </div>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                Rated 4.9★ in Shivamogga
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Feedback themes from local members: clean &amp; hygienic floor, maintained
                equipment, and attentive coaches.
              </p>
            </div>
            <a
              href={GYM_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start border border-white/15 bg-[#0A0A0D] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#E11D48]"
            >
              Read Reviews on Google Maps
              <ArrowUpRight className="h-4 w-4 text-[#E11D48]" />
            </a>
          </div>

          {/* 3 Google Review Cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {GOOGLE_REVIEWS.map((review) => (
              <div
                key={review.reviewer}
                className="flex flex-col justify-between border border-white/10 bg-[#0A0A0D] p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#E11D48]">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-[#E11D48]" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-sm font-semibold text-white">{review.reviewer}</span>
                  <span className="text-xs text-zinc-500">{review.timeAgo}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Member Transformations Preview */}
          <div className="mt-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
                  Member Results Showcase
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Demo preview cards — ready to swap with real Muscle Engineer member photos.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTrialOpen(true)}
                className="cursor-pointer text-xs font-bold uppercase tracking-wider text-[#E11D48] hover:underline"
              >
                Start Your 90-Day Plan &rarr;
              </button>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {TRANSFORMATIONS.map((item) => (
                <div
                  key={item.name}
                  className="border border-white/10 bg-[#0A0A0D] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-xs font-semibold uppercase text-[#E11D48]">
                      {item.timeframe}
                    </span>
                    <span className="border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-zinc-400">
                      Demo Story
                    </span>
                  </div>
                  <div className="mt-3 font-display text-3xl font-extrabold uppercase text-white">
                    {item.result}
                  </div>
                  <div className="mt-1 text-xs font-medium uppercase tracking-wider text-zinc-400">
                    {item.name} &middot; {item.goal}
                  </div>
                  <p className="mt-3 text-sm text-zinc-300">{item.quote}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. MEET THE TRAINERS */}
      <section id="trainers" className="border-b border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E11D48]">
                Coaching Team
              </span>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                Meet The Trainers
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              Sample coach profiles shown for demo — customizable with your team&apos;s real
              names &amp; photos.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TRAINERS.map((trainer) => (
              <div
                key={trainer.name}
                className="overflow-hidden border border-white/10 bg-[#131318]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-zinc-900">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold uppercase text-white">
                      {trainer.name}
                    </h3>
                    <span className="font-mono-num text-xs text-[#E11D48]">
                      {trainer.experience}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-zinc-200">{trainer.role}</p>
                  <p className="mt-3 border-t border-white/10 pt-3 text-xs text-zinc-400">
                    {trainer.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEMBERSHIP PLANS */}
      <section id="plans" className="border-b border-white/10 bg-[#131318] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E11D48]">
              Membership Tiers
            </span>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              Simple, Flexible Plans
            </h2>
            <p className="mt-3 text-sm text-zinc-400">
              Tap any plan to get current batch availability and fee details directly on
              WhatsApp, or book a free trial first.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {MEMBERSHIP_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between border p-7 ${
                  plan.popular
                    ? 'border-[#E11D48] bg-[#0A0A0D]'
                    : 'border-white/10 bg-[#0A0A0D]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {plan.subtitle}
                    </span>
                    {plan.badge && (
                      <span
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${
                          plan.popular
                            ? 'bg-[#E11D48] text-white'
                            : 'border border-white/15 text-zinc-300'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-4xl font-extrabold uppercase text-white">
                    {plan.duration}
                  </h3>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(plan.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                    plan.popular
                      ? 'bg-[#E11D48] text-white hover:bg-[#BE123C]'
                      : 'border border-white/20 bg-[#131318] text-white hover:border-white/40'
                  }`}
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  Ask Fee on WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TIMINGS, LOCATION & EMBEDDED MAP */}
      <section id="location" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Timings + Contact */}
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E11D48]">
                Visit Us
              </span>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                Timings &amp; Location
              </h2>

              {/* Hours Table */}
              <div className="mt-8 border border-white/10 bg-[#131318] p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                  <Clock className="h-4 w-4 text-[#E11D48]" />
                  Operating Hours
                </div>
                <dl className="mt-4 divide-y divide-white/10 text-sm">
                  {HOURS_SCHEDULE.map((row) => (
                    <div key={row.day} className="flex items-center justify-between py-2.5">
                      <dt className="text-zinc-300">{row.day}</dt>
                      <dd
                        className={`font-mono-num text-xs sm:text-sm ${
                          row.open ? 'text-white' : 'text-[#E11D48] font-semibold'
                        }`}
                      >
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Contact Info */}
              <div className="mt-6 space-y-4 border border-white/10 bg-[#131318] p-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
                  <div>
                    <div className="font-semibold text-white">{GYM_INFO.fullName}</div>
                    <p className="mt-1 leading-relaxed text-zinc-400">{GYM_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#E11D48]" />
                  <a
                    href={`tel:+${GYM_INFO.phoneRaw}`}
                    className="font-mono-num text-white hover:text-[#E11D48] transition-colors"
                  >
                    {GYM_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#E11D48]" />
                  <a
                    href={`mailto:${GYM_INFO.email}`}
                    className="text-zinc-300 hover:text-white transition-colors"
                  >
                    {GYM_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Embedded Google Map */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative flex-1 min-h-[300px] overflow-hidden border border-white/10 bg-[#131318] sm:min-h-[380px]">
                <iframe
                  title="Muscle Engineer Gym Shivamogga Google Map"
                  src={GYM_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full min-h-[300px] border-0 grayscale-[20%] contrast-[1.05] sm:min-h-[380px]"
                  allowFullScreen
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-zinc-400">
                  Landmark: Above Murthy Cycles, near Shubhamangala Kalyan Mantapa
                </span>
                <a
                  href={GYM_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E11D48] hover:underline"
                >
                  Open in Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#0A0A0D] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 text-sm text-zinc-400">
            <Dumbbell className="h-4 w-4 text-[#E11D48]" />
            <span>
              <strong className="text-white">{GYM_INFO.fullName}</strong> &middot; Vinoba Nagara,
              Shivamogga
            </span>
          </div>
          <p className="text-xs text-zinc-500">
            Demo website preview &middot; Built with verified Google Maps business details
          </p>
        </div>
      </footer>

      {/* MOBILE STICKY ACTION BAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/15 bg-[#0A0A0D]/95 backdrop-blur-md md:hidden">
        <button
          type="button"
          onClick={() => setTrialOpen(true)}
          className="cursor-pointer bg-[#E11D48] py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white"
        >
          Book Free Trial
        </button>
        <a
          href={buildWhatsAppUrl(
            `Hi ${GYM_INFO.name}, I'd like to enquire about joining the gym.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-3.5 text-xs font-bold uppercase tracking-wider text-white"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          WhatsApp
        </a>
      </div>

      {/* DESKTOP FLOATING WHATSAPP BUTTON */}
      <a
        href={buildWhatsAppUrl(
          `Hi ${GYM_INFO.name}, I'd like to enquire about joining the gym.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#0A0A0D] shadow-lg transition-transform hover:scale-105 md:inline-flex"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp</span>
      </a>

      <TrialModal isOpen={trialOpen} onClose={() => setTrialOpen(false)} />
    </div>
  );
}
