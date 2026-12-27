import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Briefcase,
  X,
  ChevronDown,
} from 'lucide-react';

const LIVE_PROJECT_TRACKS = [
  {
    id: 'mystery-audit',
    title: 'Mystery Audit',
    shortDesc: 'Pan-India store, branch & customer experience audits',
    badge: 'Past Live Project',
    badgeType: 'past',
    tagRight: 'Pan-India Multidisciplinary Cohort',
    fullDesc:
      'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across multiple Indian cities by trained student & campus observers.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    id: 'fixed-asset-audit',
    title: 'Fixed Asset Audit',
    shortDesc: 'Physical asset verification, tagging & location reconciliation',
    badge: 'Past Live Project',
    badgeType: 'past',
    tagRight: 'Pan-India Audit & Operations Taskforce',
    fullDesc:
      'Physical asset verification, asset tagging, serial reconciliation, and branch condition reporting executed across distributed corporate offices, clinics, and retail locations.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    id: 'stock-audit',
    title: 'Stock Audit',
    shortDesc: 'Warehouse & retail physical inventory verification',
    badge: 'Past Live Project',
    badgeType: 'past',
    tagRight: 'Supply Chain & Retail Verification Unit',
    fullDesc:
      'End-to-end physical inventory counts, SKU reconciliation, expiry & damage checks, and warehouse compliance reporting delivered with fast turnaround across regional hubs.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    id: 'market-research',
    title: 'Pan-India Market & Youth Research',
    shortDesc: 'Primary field surveys, retail checks & youth consumer insights',
    badge: 'Pan-India Track',
    badgeType: 'track',
    tagRight: '45+ Campus Research Network',
    fullDesc:
      'Structured primary field surveys, retail shelf-checks, competitor benchmarking, and authentic Gen-Z / campus consumer insights gathered across Tier-1, Tier-2 & Tier-3 cities.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    id: 'campus-activation',
    title: 'Campus Activation & Youth Awareness',
    shortDesc: '45+ campus outreach, product launches & brand awareness drives',
    badge: 'Pan-India Track',
    badgeType: 'track',
    tagRight: 'National Corporate & Skill Teams',
    fullDesc:
      'High-trust youth awareness campaigns, campus ambassador sprints, product sampling, and interactive workshops reaching 6,000+ community members across premier Indian colleges.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    id: 'corporate-collab',
    title: 'Corporate Collaborations & Competitions',
    shortDesc: 'Custom corporate collaborations, case leagues & managed competitions',
    badge: 'Pan-India Track',
    badgeType: 'track',
    tagRight: 'Turnkey Competition Operations',
    fullDesc:
      'End-to-end execution of flagship national case challenges, pitch battles, and talent scouting contests—from problem design and campus outreach to industry jury panels.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
];

const SUBTITLE_FULL_TEXT =
  'Bridging academics and the real corporate world—our vetted pan-India cohorts of multidisciplinary student leaders across all branches execute structured on-ground assignments across Indian cities.';

export default function LiveProjectsSection({ daylight }) {
  const [expandedTrackId, setExpandedTrackId] = useState(null);
  const [collabModalOpen, setCollabModalOpen] = useState(false);

  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    let idx = 0;
    const startDelay = setTimeout(() => {
      const typer = setInterval(() => {
        idx += 1;
        setTypedText(SUBTITLE_FULL_TEXT.slice(0, idx));
        if (idx >= SUBTITLE_FULL_TEXT.length) {
          clearInterval(typer);
        }
      }, 18);

      return () => clearInterval(typer);
    }, 450);

    return () => clearTimeout(startDelay);
  }, [inView]);

  const toggleTrack = (id) => {
    setExpandedTrackId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="live-projects"
        className={`relative w-full py-20 sm:py-28 px-5 sm:px-10 border-t transition-colors duration-500 ${
          daylight
            ? 'border-purple-200/70 bg-[#faf8ff] text-zinc-950'
            : 'border-purple-500/20 bg-[#06050a] text-white'
        }`}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* LEFT 5 COLUMNS: Plain Editorial Eyebrow + Animated Heading + Typewriter Copy + Single CTA */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="font-mono-tech text-[11px] font-bold tracking-[0.18em] text-purple-600 dark:text-purple-400 uppercase">
                LIVE PROJECTS &amp; REAL-WORLD EXECUTION — PAN-INDIA REACH (45+ CITIES)
              </p>

              <h2 className="mt-4 font-display text-3xl sm:text-5xl uppercase leading-[1.04]">
                <span className="block overflow-hidden py-0.5">
                  <span
                    className={`block transition-all duration-700 ease-out ${
                      inView
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-full opacity-0'
                    }`}
                  >
                    Hands-On{' '}
                    <span className="underline decoration-purple-600 decoration-4 underline-offset-8">
                      Live Projects
                    </span>
                  </span>
                </span>
                <span className="block overflow-hidden py-0.5 mt-1">
                  <span
                    style={{ transitionDelay: '160ms' }}
                    className={`block transition-all duration-700 ease-out ${
                      inView
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-full opacity-0'
                    }`}
                  >
                    Beyond Textbooks
                  </span>
                </span>
              </h2>

              <p
                className={`mt-5 min-h-[104px] text-sm sm:text-[15px] leading-relaxed ${
                  daylight ? 'text-zinc-600' : 'text-zinc-300'
                }`}
              >
                {typedText}
                {typedText.length < SUBTITLE_FULL_TEXT.length && (
                  <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-purple-500 animate-pulse" />
                )}
              </p>

              <div className="mt-8">
                <button
                  onClick={() => setCollabModalOpen(true)}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 font-mono-tech text-xs font-extrabold tracking-wider uppercase transition-all duration-200 hover:scale-[1.02] cursor-pointer ${
                    daylight
                      ? 'bg-zinc-950 text-white hover:bg-purple-600 shadow-sm'
                      : 'bg-white text-zinc-950 hover:bg-purple-500 hover:text-white shadow-[0_0_24px_rgba(147,51,234,0.25)]'
                  }`}
                >
                  <span>EXPLORE LIVE PROJECT COLLABORATIONS →</span>
                </button>
              </div>
            </div>

            {/* RIGHT 7 COLUMNS: Touch/Click Track Accordion */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono-tech text-xs font-bold uppercase">
                  Past &amp; Active Live Project Tracks
                </span>
                <span className="font-mono-tech text-[11px] opacity-60">
                  Touch any track to view details
                </span>
              </div>

              <div className="space-y-3">
                {LIVE_PROJECT_TRACKS.map((track) => {
                  const isOpen = expandedTrackId === track.id;
                  return (
                    <div
                      key={track.id}
                      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? daylight
                            ? 'border-purple-600 bg-purple-50/75 shadow-sm'
                            : 'border-purple-400 bg-purple-950/30 shadow-[0_0_24px_rgba(147,51,234,0.18)]'
                          : daylight
                          ? 'border-purple-200/85 bg-white hover:border-purple-400'
                          : 'border-purple-500/20 bg-[#110c20] hover:border-purple-500/45'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleTrack(track.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-3 p-4 sm:p-5 text-left cursor-pointer"
                      >
                        <div>
                          <div className="font-bold text-sm sm:text-base">
                            {track.title}
                          </div>
                          <div
                            className={`mt-1 text-xs ${
                              daylight ? 'text-zinc-600' : 'text-zinc-400'
                            }`}
                          >
                            {track.shortDesc}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className={`rounded-full px-3 py-1 font-mono-tech text-[10px] font-bold uppercase ${
                              track.badgeType === 'past'
                                ? 'bg-emerald-500/15 text-emerald-500'
                                : 'bg-amber-500/15 text-amber-500'
                            }`}
                          >
                            {track.badge}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-purple-500' : 'opacity-55'
                            }`}
                          />
                        </div>
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          isOpen
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div
                            className={`border-t px-4 sm:px-5 pb-5 pt-4 ${
                              daylight
                                ? 'border-purple-200/80'
                                : 'border-purple-500/20'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]">
                              <span className="inline-flex items-center gap-1.5 font-bold text-purple-500 uppercase">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                {track.tagRight}
                              </span>
                            </div>

                            <p
                              className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${
                                daylight ? 'text-zinc-700' : 'text-zinc-200'
                              }`}
                            >
                              {track.fullDesc}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2">
                              {track.cities.map((city) => (
                                <span
                                  key={city}
                                  className={`rounded-full border px-3 py-1 font-mono-tech text-[10px] font-semibold ${
                                    daylight
                                      ? 'border-purple-200 bg-[#faf8ff] text-zinc-700'
                                      : 'border-purple-500/25 bg-[#0a0713] text-zinc-300'
                                  }`}
                                >
                                  {city}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MODAL: COLLABORATE WITH INTERACTUP
         ===================================================================== */}
      {collabModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs">
          <div
            className={`animate-modal-rise relative w-full max-w-xl rounded-3xl border p-6 sm:p-8 shadow-2xl ${
              daylight
                ? 'border-purple-200 bg-[#faf8ff] text-zinc-950'
                : 'border-purple-500/35 bg-[#0d0a18] text-white'
            }`}
          >
            <div className="flex items-center justify-between border-b border-current/10 pb-4">
              <h3 className="font-display text-xl sm:text-2xl uppercase">
                🤝 Collaborate With InteractUp
              </h3>
              <button
                onClick={() => setCollabModalOpen(false)}
                className="rounded-full border border-current/15 p-2 hover:bg-purple-600 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-xs sm:text-sm opacity-80">
              Choose how your college or organization would like to partner with
              InteractUp&apos;s pan-India network (6,000+ members across 45+
              campuses):
            </p>

            <div className="mt-5 space-y-3">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSe3nTzLVauoKqW4Id1f9com6kNzV_T5M8M__3EqkxrlFcV_1A/viewform"
                target="_blank"
                rel="noreferrer"
                className={`block rounded-2xl border p-4 transition-all hover:border-purple-500 ${
                  daylight
                    ? 'border-purple-200 bg-white'
                    : 'border-purple-500/25 bg-[#140f24]'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-sm">
                  <span>🏛️ College Collaboration / Campus Chapter</span>
                  <ArrowUpRight className="h-4 w-4 text-purple-500" />
                </div>
                <p className="mt-1 text-xs opacity-70">
                  Host Immersion programs, speaking/casing cohorts &amp; launch
                  InteractUp on campus
                </p>
              </a>

              <a
                href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                target="_blank"
                rel="noreferrer"
                className={`block rounded-2xl border p-4 transition-all hover:border-purple-500 ${
                  daylight
                    ? 'border-purple-200 bg-white'
                    : 'border-purple-500/25 bg-[#140f24]'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-sm">
                  <span>💼 Pan-India Live Project &amp; Field Audits</span>
                  <ArrowUpRight className="h-4 w-4 text-purple-500" />
                </div>
                <p className="mt-1 text-xs opacity-70">
                  Mystery Audits, Fixed Asset Audits, Stock Audits &amp;
                  pan-India field research
                </p>
              </a>

              <a
                href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                target="_blank"
                rel="noreferrer"
                className={`block rounded-2xl border p-4 transition-all hover:border-purple-500 ${
                  daylight
                    ? 'border-purple-200 bg-white'
                    : 'border-purple-500/25 bg-[#140f24]'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-sm">
                  <span>🏆 Branded Competition &amp; Youth Awareness</span>
                  <ArrowUpRight className="h-4 w-4 text-purple-500" />
                </div>
                <p className="mt-1 text-xs opacity-70">
                  End-to-end flagship competitions &amp; authentic campus
                  branding across India
                </p>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}