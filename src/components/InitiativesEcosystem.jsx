import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const FILTER_TABS = [
  { id: 'all', label: 'All Initiatives (13)' },
  { id: 'soft-skills', label: 'Soft Skills & Stage' },
  { id: 'hard-skills', label: 'Hard Skills & Careers' },
  { id: 'execution', label: 'Execution & Startups' },
  { id: 'wellness', label: 'Wellness & Global' },
];

// === ALL 13 SPECIALIZED ECOSYSTEMS (PASTE YOUR .mp4 OR IMAGE URLs IN media: '') ===
const INITIATIVES_DATA = [
  {
    id: 'core-student',
    category: 'soft-skills',
    badge: 'Mock Interviews & Contests',
    title: 'Core Student Community',
    desc: 'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
    media: 'https://interactup.in/assets/initiatives/core-community.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    id: 'professionals',
    category: 'hard-skills',
    badge: 'Networking & Career Moves',
    title: 'InteractUp Professionals',
    desc: 'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
    media: 'https://interactup.in/assets/initiatives/professionals.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    id: 'fluency-weekend',
    category: 'soft-skills',
    badge: 'Soft & Interpersonal Skills',
    title: 'Fluency & Weekend Sessions',
    desc: 'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—free for all members.',
    media: 'https://interactup.in/assets/initiatives/fluency.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    id: 'mind-nutrients',
    category: 'hard-skills',
    badge: 'Valuations, AI & Strategy',
    title: 'Mind Nutrients',
    desc: 'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    media: 'https://interactup.in/assets/initiatives/mind-nutrients.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    id: 'live-projects',
    category: 'execution',
    badge: 'Audits, Research & Corporate',
    title: 'Live Projects',
    desc: 'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    media: 'https://interactup.in/assets/initiatives/live-projects.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: '#live-projects',
  },
  {
    id: 'inspire-talk',
    category: 'hard-skills',
    badge: 'Leaders & Founders',
    title: 'InspireTalk (Leadership)',
    desc: 'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
    media: 'https://interactup.in/assets/initiatives/inspire-talk.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    id: 'theatre-group',
    category: 'soft-skills',
    badge: 'Stage Acting & Expression',
    title: 'Theatre Group',
    desc: 'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
    media: 'https://interactup.in/assets/initiatives/theatre-group.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    id: 'linkedin-branding',
    category: 'hard-skills',
    badge: 'Profile & Audience Growth',
    title: 'LinkedIn Personal Branding',
    desc: 'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.',
    media: 'https://interactup.in/assets/initiatives/linkedin-branding.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    id: 'blueprint-syndicate',
    category: 'execution',
    badge: 'Build & Test New Ideas',
    title: 'Blueprint Syndicate',
    desc: 'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.',
    media: 'https://interactup.in/assets/initiatives/blueprint-syndicate.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
  },
  {
    id: 'startup-group',
    category: 'execution',
    badge: 'Funding Expos & Summits',
    title: 'Start-Up Group',
    desc: 'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
    media: 'https://interactup.in/assets/initiatives/startup-group.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
  },
  {
    id: 'connect-circle',
    category: 'wellness',
    badge: 'Friendships & Wellbeing',
    title: 'Connect Circle',
    desc: 'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.',
    media: 'https://interactup.in/assets/initiatives/connect-circle.mp4',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSe3nTzLVauoKqW4Id1f9com6kNzV_T5M8M__3EqkxrlFcV_1A/viewform',
  },
  {
    id: 'interactup-social',
    category: 'wellness',
    badge: 'Schools & Community Care',
    title: 'InteractUp Social',
    desc: 'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
    media: 'https://interactup.in/assets/initiatives/interactup-social.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    id: 'interactup-international',
    category: 'wellness',
    badge: 'Global Delegates & Summits',
    title: 'InteractUp International',
    desc: 'Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.',
    media: 'https://interactup.in/assets/initiatives/interactup-international.mp4', // <-- PASTE VIDEO OR PHOTO URL HERE
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
];

export default function InitiativesEcosystem({ daylight }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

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
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const visibleCards =
    activeFilter === 'all'
      ? INITIATIVES_DATA
      : INITIATIVES_DATA.filter((item) => item.category === activeFilter);

  return (
    <section
      ref={sectionRef}
      id="initiatives-ecosystem"
      className={`relative w-full py-24 sm:py-32 px-5 sm:px-10 border-t transition-colors duration-500 ${
        daylight
          ? 'border-zinc-200 bg-[#faf8ff] text-zinc-950'
          : 'border-zinc-800/80 bg-[#06050a] text-white'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* === EDITORIAL HEADER (NO BOXES) === */}
        <div
          className={`max-w-3xl transition-all duration-700 ease-out ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <p className="font-mono-tech text-[11px] font-bold tracking-[0.22em] text-purple-600 dark:text-purple-400 uppercase">
            13 SPECIALIZED ECOSYSTEMS // INTERACTUP DIRECTORY
          </p>

          <h2 className="mt-3 font-display text-3xl sm:text-5xl uppercase tracking-tight leading-[1.02]">
            EVERYTHING UNDER ONE{' '}
            <span className="underline decoration-purple-600 decoration-4 underline-offset-8">
              ROOF
            </span>
          </h2>

          <p
            className={`mt-4 text-sm sm:text-base leading-relaxed ${
              daylight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            From conquering stage fear and financial valuation to live industry
            projects and global exchanges—every initiative is built for holistic
            growth.
          </p>
        </div>

        {/* === SHARP RECTANGULAR FILTER TABS === */}
        <div
          style={{ transitionDelay: '120ms' }}
          className={`mt-10 flex flex-wrap items-center gap-2 border-b pb-6 transition-all duration-700 ease-out ${
            daylight ? 'border-zinc-200' : 'border-zinc-800'
          } ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`rounded-none border px-4 py-2.5 font-mono-tech text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-purple-600 bg-purple-600 text-white'
                    : daylight
                    ? 'border-zinc-300 bg-transparent text-zinc-700 hover:border-zinc-950 hover:text-zinc-950'
                    : 'border-zinc-800 bg-transparent text-zinc-400 hover:border-purple-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* === 2-COLUMN EDITORIAL GRID === */}
        <div
          key={activeFilter}
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {visibleCards.map((item, idx) => {
            const hasMedia = Boolean(item.media && item.media.trim());

            return (
              <article
                key={item.id}
                style={{ animationDelay: `${idx * 55}ms` }}
                className={`animate-slide-text group flex flex-col justify-between rounded-none border transition-all duration-300 ${
                  daylight
                    ? 'border-zinc-200 bg-white hover:border-purple-600'
                    : 'border-zinc-800/90 bg-[#0b0814] hover:border-purple-500'
                }`}
              >
                <div>
                  {/* Render Video / Image ONLY when a URL is provided */}
                  {hasMedia && (
                    <div className="relative aspect-video w-full overflow-hidden border-b border-current/10 bg-black">
                      {item.media.match(/\.(mp4|webm|ogg)(\?.*)?$/i) ? (
                        <video
                          src={item.media}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : item.media.includes('youtube.com') ||
                        item.media.includes('youtu.be') ? (
                        <iframe
                          src={item.media
                            .replace('watch?v=', 'embed/')
                            .replace('youtu.be/', 'www.youtube.com/embed/')}
                          title={item.title}
                          allow="autoplay; encrypted-media"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      ) : (
                        <img
                          src={item.media}
                          alt={item.title}
                          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      )}
                    </div>
                  )}

                  {/* Clean Editorial Content */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] font-bold tracking-widest uppercase">
                      <span className="text-purple-600 dark:text-purple-400">
                        {item.badge}
                      </span>
                      <span className="opacity-40">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl sm:text-2xl uppercase tracking-tight">
                      {item.title}
                    </h3>

                    <p
                      className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                        daylight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Minimal Bottom Action Link */}
                <div
                  className={`px-6 sm:px-7 py-4 border-t ${
                    daylight ? 'border-zinc-100' : 'border-zinc-800/70'
                  }`}
                >
                  <a
                    href={item.href}
                    target={item.href.startsWith('#') ? undefined : '_blank'}
                    rel={item.href.startsWith('#') ? undefined : 'noreferrer'}
                    className="inline-flex items-center gap-2 font-mono-tech text-xs font-extrabold tracking-wider uppercase text-zinc-950 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors"
                  >
                    <span>Explore Track</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}