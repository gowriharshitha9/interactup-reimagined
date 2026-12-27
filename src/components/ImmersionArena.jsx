import React, { useState } from 'react';
import {
  ArrowUpRight,
  Sparkles,
  X,
  Mic,
  Handshake,
  Briefcase,
  Heart,
  GraduationCap,
  Award,
  Flame,
  LayoutGrid,
} from 'lucide-react';

const CAROUSEL_CARDS = [
  {
    id: 1,
    badge: 'ACTIVE COMPETITION',
    title: "BE A CO-FOUNDER: BUILD INDIA'S NEXT SOCIAL EXPERIENCES BRAND",
    description:
      'An experiential entrepreneurship competition by InteractUp for aspiring founders to build a scalable venture in social experiences—identify market opportunities, design business models, and pitch for up to ₹1,00,000 in investment.',
    ctaText: 'APPLY NOW & REGISTER',
    href: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
    actionType: 'link',
  },
  {
    id: 2,
    badge: 'ACTIVE COMPETITION',
    title: 'INTERACTUP NEXUS NATIONAL HACKATHON',
    description:
      'A multi-round, project-based competition where innovation meets technology. Redesign, develop, and deploy a functional reimagined InteractUp experience for a ₹50,000 prize pool, ₹50,000 deployment bonus, and internships.',
    ctaText: 'APPLY NOW & REGISTER',
    href: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645',
    actionType: 'link',
  },
  {
    id: 3,
    badge: 'ACTIVE COMPETITION',
    title: 'VALUATION VANGUARD 2026: LIVE MENTORSHIP & FINANCIAL MODELLING',
    description:
      'Master financial modelling and company valuation from fundamentals to advanced real-world institutional cases with live practitioner mentorship and national certification.',
    ctaText: 'APPLY NOW & REGISTER',
    href: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496',
    actionType: 'link',
  },
  {
    id: 4,
    badge: 'ACTIVE COMPETITION',
    title: 'THE GREAT DEBATE: DELIMITATION & FUTURE OF REPRESENTATION',
    description:
      'A national-level debate inviting students and young professionals to tackle constitutional questions around population-based representation, federal fairness, crossfire rebuttals, and rapid policy reasoning.',
    ctaText: 'APPLY NOW & REGISTER',
    href: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496',
    actionType: 'link',
  },
  {
    id: 5,
    badge: 'ACTIVE COMPETITION',
    title: 'IMPROMPTU DEBATES & STAGE PRESENCE',
    description:
      'Ditch the stage fright! Register for this quick, fun impromptu speaking challenge. Get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge. 100% friendly and supportive.',
    ctaText: 'APPLY NOW & REGISTER',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    actionType: 'link',
  },
  {
    id: 6,
    badge: 'CORE FELLOWSHIP',
    title: 'NATIONAL CORE COMMITTEE & CAMPUS CHAPTER LEAD',
    description:
      'Lead InteractUp at your university. Host weekly speaking circles, organize national showcases, and build verifiable campus leadership alongside 45+ partner institutions.',
    ctaText: 'APPLY NOW & REGISTER',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSe3nTzLVauoKqW4Id1f9com6kNzV_T5M8M__3EqkxrlFcV_1A/viewform',
    actionType: 'link',
  },
  {
    id: 7,
    badge: 'LIVE WORKSHOP',
    title: 'CONNECT CIRCLE WELLNESS MIXER',
    description:
      'Looking to make authentic friends? Jump into our next curated wellness session! Share stories, play bonding games, and connect with peers who support your mental health and soft-skills goals.',
    ctaText: 'APPLY NOW & REGISTER',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    actionType: 'link',
  },
  {
    id: 8,
    badge: 'BRAND IMPACT & FOOTPRINT',
    title: 'NATIONAL IMPACT & ACHIEVEMENTS SHOWCASE',
    description:
      '6,000+ Community Members across 45+ Premier Campuses • 120+ Public Speaking & Debate Showcases. Discover how InteractUp builds real leadership, live projects & national impact across India.',
    ctaText: 'EXPLORE IMPACT REPORT →',
    actionType: 'modal',
  },
];

// Exact 7-row table data for "VIEW ALL LIST" modal
const ACTIVE_COMPETITIONS_TABLE = [
  {
    title: "Be a Co-Founder: Build India's Next Social Experiences Brand",
    status: '🔥 Active Competition',
    statusStyle: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
    details:
      "Social Experiences Brand Be a Co-Founder: Build India's Next Social Experiences Brand is an experiential entrepreneurship competition by InteractUp, designed for aspiring entrepreneurs who want to move beyond business ideas and build a real, scalable venture in the social experiences industry. Participants will work on identifying market opportunities, developing innovative concepts, designing business models, planning operations, building customer acquisition strategies and solving real-world business challenges. This is not just a business-plan competition but an opportunity to demonstrate your entrepreneurial capabilities, with the strongest performers potentially joining the venture as Co-Founders or founding-team leaders. An investment opportunity of up to ₹1,00,000 awaits the most promising venture, subject to evaluation and mutually agreed terms.",
    href: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
  },
  {
    title: 'InteractUp Nexus National Hackathon',
    status: '🔥 Active Competition',
    statusStyle: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
    details:
      "InteractUp NEXUS National Hackathon is a multi-round, project-based competition where innovation meets technology. Participants will redesign, develop and deploy a functional version of InteractUp's website, pushing the boundaries of creativity, UI/UX and technology using any tools, including AI. With a ₹50,000 prize pool, an additional ₹50,000 exceptional-work bonus and internship opportunities, NEXUS challenges aspiring innovators to turn bold ideas into real-world digital experiences.",
    href: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645',
  },
  {
    title:
      'The Great Debate: Delimitation and The Future of Political Representation',
    status: '🔥 Active Competition',
    statusStyle: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
    details:
      "The Great Debate: Delimitation and the Future of Political Representation is a national-level debate competition that invites students and young professionals to explore one of India's most significant democratic and constitutional questions. Centred on the balance between population-based representation and federal fairness, the competition challenges participants to examine how delimitation could shape India's political landscape, influence regional representation and impact democratic equality. Through assigned-side arguments, crossfire and surprise motions, participants will test their critical thinking, research, public speaking, rebuttal and quick decision-making skills while engaging with opposing perspectives. The competition aims to create an intellectually stimulating platform where ideas are challenged, assumptions are questioned and the strongest arguments prevail.",
    href: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496',
  },
  {
    title:
      'Valuation Vanguard 2026 (live Mentorship: Financial Modelling and Valuation from Basics to Advanced)',
    status: '🔥 Active Competition',
    statusStyle: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
    details:
      'Valuation Vanguard 2026 is a finance-focused competition designed for students and finance enthusiasts interested in investment banking, financial modeling, company valuation, equity research, and corporate finance. Participants will attend free live mentorship sessions covering financial modeling, valuation techniques, investment research, and report writing, followed by a practical research challenge where they select a company, analyze its business model, industry, financial performance, growth opportunities, risks, and valuation, and present their findings through a concise research report. The competition aims to provide hands-on learning, industry exposure, networking opportunities, career guidance, and recognition while helping participants develop practical finance and analytical skills.',
    href: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496',
  },
  {
    title: 'Impromptu debates & Stage Presence',
    status: 'Active Competition',
    statusStyle: 'bg-purple-500/15 text-purple-600 dark:text-purple-300 border-purple-500/30',
    details:
      'Ditch the stage fright! Register for this quick, fun impromptu speaking challenge. Get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge. 100% friendly and supportive.',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    title: 'Connect Circle Wellness Mixer',
    status: 'Live Workshop',
    statusStyle: 'bg-pink-500/15 text-pink-600 dark:text-pink-300 border-pink-500/30',
    details:
      'Looking to make authentic friends? Jump into our next curated wellness session! Share stories, play bonding games, and connect with people who support your mental health and soft-skills goals.',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    title: 'Collaborative Soft Skills Casing Challenge',
    status: 'Ongoing Challenge',
    statusStyle: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30',
    details:
      'Solve practical business and social problems in friendly groups of 3. Excellent for learning team leadership, building active communication skills, and gaining confident collaboration experience.',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
];

const WORK_PATHWAYS = [
  {
    tag: 'STUDENTS',
    accent: 'border-l-sky-500',
    badgeBg: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
    title: 'LEADERSHIP, CAREERS & REAL EXECUTION',
    body: 'Leadership skills, future-ready skills, CV building & interview crack prep, live projects, internships, freelancing opportunities, volunteering opportunities, and resource materials with the latest AI updates.',
  },
  {
    tag: 'WORKING PROFESSIONALS',
    accent: 'border-l-emerald-500',
    badgeBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    title: 'DOMAIN CIRCLES, WEALTH & MEETUPS',
    body: 'Online & offline professional networking meetups, domain-specific communities across Engineering, Medical, Law, Management, Finance & Tech, a Saving & Investment Community, plus additional project & freelancing opportunities.',
  },
  {
    tag: 'STARTUPS & BUILDERS',
    accent: 'border-l-amber-500',
    badgeBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    title: 'FUNDING, SUMMITS & GLOBAL TESTING GROUND',
    body: 'Funding opportunities, latest ecosystem exposure, startup summits, business exposure & meetups, pitching competitions, plus a testing ground where new ideas are tried & tested internationally and by interested builders.',
  },
];

const IMPACT_METRICS = [
  {
    value: '6,000+',
    label: 'Active Student Members',
    sub: 'Across 45+ premier institutions',
  },
  {
    value: '120+',
    label: 'National Showcases',
    sub: 'Impromptu & parliamentary formats',
  },
  {
    value: '45+',
    label: 'Campus Chapters',
    sub: 'Tier-1 B-schools to regional universities',
  },
  {
    value: '15,000+',
    label: 'Peer Connections',
    sub: 'Zero business-card transactional bias',
  },
  {
    value: '98%',
    label: 'Anxiety Reduction',
    sub: 'Reported within first 3 speaking cohorts',
  },
];

const GOODWILL_PILLARS = [
  {
    icon: Mic,
    title: 'Fearless Impromptu Expression',
    desc: 'We throw away rehearsed scripts. Members practice spontaneous 2-minute table topics with instant, loving feedback, making fear on stage vanish forever.',
  },
  {
    icon: Handshake,
    title: 'Non-Transactional Fellowship',
    desc: 'No corporate pretenses or resume bragging. First-year undergrads connect as genuine peers with top-tier MBA scholars and startup builders.',
  },
  {
    icon: Briefcase,
    title: 'Placement & Corporate Edge',
    desc: 'Members master spontaneous case studies, unstructured group discussions, and high-pressure interview storytelling that wins dream placements.',
  },
  {
    icon: Heart,
    title: 'Mental Wellness & Sanctuary',
    desc: 'Academic burnout and social isolation are real. Our weekly curated wellness mixers offer an empathetic space to de-stress and be heard.',
  },
];

const MILESTONES = [
  {
    tag: 'Flagship Event',
    title: 'National Inter-College Impromptu Debate Championship',
    desc: 'Over 1,200 delegates from across 35 campuses competed in spontaneous clash rounds, adjudicated by seasoned debate masters and corporate alumni.',
  },
  {
    tag: 'Community Outreach',
    title: 'Tier-2 & Tier-3 Equal Expression Fellowship',
    desc: 'Sponsored 100% free speech coaching and English fluency cohorts for over 850 students from small-town colleges seeking equal placement footing.',
  },
  {
    tag: 'Executive Mentorship',
    title: 'Corporate Leaders Fireside & Casing Conclave',
    desc: 'Partnered with industry directors and McKinsey/BCG alumni to deliver practical casing masterclasses and boardroom communication simulations.',
  },
];

const TESTIMONIALS = [
  {
    icon: GraduationCap,
    quote:
      'In my first week at B-school, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in top-bracket consulting.',
    author: 'Arjun S.',
    role: 'MBA Student, Class of 2026',
  },
  {
    icon: Sparkles,
    quote:
      'Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.',
    author: 'Rhea K.',
    role: 'Undergraduate Leader, Delhi Chapter',
  },
  {
    icon: Heart,
    quote:
      'The Connect Circles saved my mental health during placement season. Having a group of 5,000 supportive peers behind you makes you unstoppable.',
    author: 'Tanvi M.',
    role: 'Core Committee Member',
  },
];

export default function ImmersionArena({ daylight }) {
  const [impactModalOpen, setImpactModalOpen] = useState(false);
  const [allListOpen, setAllListOpen] = useState(false);

  const loopedCards = [...CAROUSEL_CARDS, ...CAROUSEL_CARDS];

  return (
    <section
      id="immersion"
      className={`relative w-full py-20 sm:py-28 px-5 sm:px-10 border-t transition-colors duration-500 ${
        daylight
          ? 'border-purple-200/70 bg-[#faf8ff] text-zinc-950'
          : 'border-purple-500/20 bg-[#06050a] text-white'
      }`}
    >
      <div className="mx-auto max-w-7xl">
        {/* === TOP HEADER ROW === */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono-tech text-[11px] font-bold tracking-[0.18em] uppercase ${
                daylight
                  ? 'border-purple-300 bg-purple-100/70 text-purple-900'
                  : 'border-purple-500/35 bg-purple-950/50 text-purple-300'
              }`}
            >
              <Flame className="h-3.5 w-3.5 text-purple-500" />
              <span>ACTIVE COMPETITIONS &amp; ECOSYSTEM</span>
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl uppercase tracking-tight">
              DON&apos;T JUST WATCH.{' '}
              <span className="underline decoration-purple-600 decoration-4 underline-offset-8">
                JUMP IN!
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setImpactModalOpen(true)}
              className={`flex items-center gap-2 rounded-xl border-2 px-5 py-3 font-mono-tech text-xs font-extrabold tracking-wider uppercase transition-all cursor-pointer ${
                daylight
                  ? 'border-amber-500 bg-amber-50 text-amber-900 hover:bg-amber-500 hover:text-white'
                  : 'border-amber-400/80 bg-amber-500/10 text-amber-300 hover:bg-amber-400 hover:text-black'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span>OUR IMPACT</span>
            </button>

            <button
              onClick={() => setAllListOpen(true)}
              className={`flex items-center gap-2 rounded-xl border px-5 py-3 font-mono-tech text-xs font-extrabold tracking-wider uppercase transition-all cursor-pointer ${
                daylight
                  ? 'border-purple-300 bg-white text-zinc-900 hover:border-purple-600'
                  : 'border-purple-500/30 bg-[#120d21] text-white hover:border-purple-400'
              }`}
            >
              <LayoutGrid className="h-4 w-4 text-purple-500" />
              <span>VIEW ALL LIST</span>
            </button>
          </div>
        </div>

        {/* === INFINITE CAROUSEL TRACK === */}
        <div className="relative overflow-hidden py-3 -mx-5 px-5 sm:-mx-10 sm:px-10">
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r ${
              daylight ? 'from-[#faf8ff]' : 'from-[#06050a]'
            } to-transparent`}
          />
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l ${
              daylight ? 'from-[#faf8ff]' : 'from-[#06050a]'
            } to-transparent`}
          />

          <div className="animate-infinite-carousel gap-6">
            {loopedCards.map((card, index) => (
              <article
                key={`${card.id}-${index}`}
                className={`flex w-[320px] sm:w-[390px] shrink-0 flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                  daylight
                    ? 'border-purple-200 bg-white text-zinc-950 shadow-[0_10px_30px_rgba(88,28,135,0.06)] hover:border-purple-500'
                    : 'border-purple-500/25 bg-[#0e0b1a] text-white shadow-[0_12px_35px_rgba(0,0,0,0.5)] hover:border-purple-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-[10px] font-bold tracking-wider uppercase ${
                        card.actionType === 'modal'
                          ? 'bg-purple-600 text-white'
                          : 'bg-amber-400 text-black'
                      }`}
                    >
                      <Flame className="h-3 w-3" />
                      {card.badge}
                    </span>
                    <span className="font-mono-tech text-[11px] opacity-45">
                      0{card.id} / 08
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg sm:text-xl uppercase leading-snug">
                    {card.title}
                  </h3>

                  <p
                    className={`mt-3 text-xs sm:text-[13px] leading-relaxed ${
                      daylight ? 'text-zinc-600' : 'text-zinc-300'
                    }`}
                  >
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-current/10">
                  {card.actionType === 'modal' ? (
                    <button
                      onClick={() => setImpactModalOpen(true)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3.5 font-mono-tech text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_0_20px_rgba(147,51,234,0.35)] hover:bg-purple-500 transition-all cursor-pointer"
                    >
                      <span>{card.ctaText}</span>
                    </button>
                  ) : (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-mono-tech text-xs font-extrabold tracking-wider uppercase transition-all ${
                        daylight
                          ? 'bg-zinc-950 text-white hover:bg-purple-600'
                          : 'bg-white text-zinc-950 hover:bg-purple-500 hover:text-white'
                      }`}
                    >
                      <span>{card.ctaText}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* === OUR WORK PROMISE: DEVELOPMENT & HAPPINESS === */}
        <div
          className={`mt-20 rounded-3xl border p-7 sm:p-10 ${
            daylight
              ? 'border-purple-200 bg-white shadow-sm'
              : 'border-purple-500/20 bg-[#0c0916]'
          }`}
        >
          <div className="max-w-2xl">
            <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-purple-500 uppercase">
              OUR WORK PROMISE
            </span>
            <h3 className="mt-2 font-display text-2xl sm:text-4xl uppercase">
              DEVELOPMENT &amp; HAPPINESS
            </h3>
            <p
              className={`mt-2 text-sm leading-relaxed ${
                daylight ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              Dedicated pathways built to accelerate career readiness,
              real-world execution, and authentic growth for every member.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {WORK_PATHWAYS.map((path) => (
              <div
                key={path.tag}
                className={`rounded-2xl border border-l-4 ${path.accent} p-6 transition-colors ${
                  daylight
                    ? 'border-purple-100 bg-[#faf8ff]'
                    : 'border-purple-500/15 bg-[#120e21]'
                }`}
              >
                <span
                  className={`inline-block rounded-md px-3 py-1 font-mono-tech text-[10px] font-bold tracking-widest uppercase ${path.badgeBg}`}
                >
                  {path.tag}
                </span>
                <h4 className="mt-4 font-display text-base sm:text-lg uppercase leading-snug">
                  {path.title}
                </h4>
                <p
                  className={`mt-2.5 text-xs sm:text-[13px] leading-relaxed ${
                    daylight ? 'text-zinc-600' : 'text-zinc-300'
                  }`}
                >
                  {path.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* === MODAL 1: ACTIVE COMPETITIONS & SHOWCASES TABLE ("VIEW ALL LIST") === */}
      {allListOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm">
          <div
            className={`animate-modal-rise relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl border p-6 sm:p-9 shadow-2xl ${
              daylight
                ? 'border-purple-200 bg-[#faf8ff] text-zinc-950'
                : 'border-purple-500/35 bg-[#090711] text-white'
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-current/10 pb-5">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl uppercase">
                  Active Competitions &amp; Showcases
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm opacity-75">
                  Browse active public speaking showcases, debate tournaments,
                  and wellness socials inside the InteractUp ecosystem.
                </p>
              </div>
              <button
                onClick={() => setAllListOpen(false)}
                aria-label="Close Active Competitions Table"
                className="shrink-0 rounded-full border border-current/20 p-2.5 hover:bg-purple-600 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Structured Table */}
            <div
              className={`mt-6 overflow-x-auto rounded-2xl border ${
                daylight
                  ? 'border-purple-200 bg-white'
                  : 'border-purple-500/25 bg-[#100c1e]'
              }`}
            >
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr
                    className={`border-b font-mono-tech text-[11px] font-bold tracking-wider uppercase ${
                      daylight
                        ? 'border-purple-200 bg-purple-50/80 text-purple-950'
                        : 'border-purple-500/25 bg-[#17112b] text-purple-200'
                    }`}
                  >
                    <th className="w-[24%] px-5 py-4">
                      Competition / Event Title
                    </th>
                    <th className="w-[16%] px-4 py-4">Status</th>
                    <th className="w-[46%] px-5 py-4">
                      Details &amp; Soft Skill Focus
                    </th>
                    <th className="w-[14%] px-5 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-current/10 text-xs sm:text-[13px]">
                  {ACTIVE_COMPETITIONS_TABLE.map((row) => (
                    <tr
                      key={row.title}
                      className={`align-top transition-colors ${
                        daylight
                          ? 'hover:bg-purple-50/50'
                          : 'hover:bg-purple-500/8'
                      }`}
                    >
                      <td className="px-5 py-5 font-bold leading-snug">
                        {row.title}
                      </td>
                      <td className="px-4 py-5">
                        <span
                          className={`inline-block rounded-full border px-3 py-1 font-mono-tech text-[10px] font-bold whitespace-nowrap ${row.statusStyle}`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td
                        className={`px-5 py-5 leading-relaxed ${
                          daylight ? 'text-zinc-700' : 'text-zinc-300'
                        }`}
                      >
                        {row.details}
                      </td>
                      <td className="px-5 py-5 text-right">
                        <a
                          href={row.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2.5 font-mono-tech text-[11px] font-bold text-white uppercase whitespace-nowrap shadow-sm hover:bg-purple-500 transition-all"
                        >
                          <span>Quick Apply</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* === MODAL 2: INSTITUTIONAL IMPACT & BRAND REPORT === */}
      {impactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm">
          <div
            className={`animate-modal-rise relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border p-6 sm:p-10 shadow-2xl ${
              daylight
                ? 'border-purple-200 bg-[#faf8ff] text-zinc-950'
                : 'border-purple-500/35 bg-[#090711] text-white'
            }`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-current/10 pb-6">
              <div>
                <span className="inline-block rounded-full bg-purple-600 px-3 py-1 font-mono-tech text-[10px] font-bold tracking-widest text-white uppercase">
                  INSTITUTIONAL IMPACT &amp; BRAND REPORT
                </span>
                <h2 className="mt-3 font-display text-2xl sm:text-4xl uppercase">
                  InteractUp National Impact &amp; Brand Legacy
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm opacity-75">
                  Pan-India Ecosystem Across 6,000+ Members &amp; 45+ Campuses —
                  Audited Execution, Leadership &amp; Industry Collaboration
                </p>
              </div>

              <button
                onClick={() => setImpactModalOpen(false)}
                aria-label="Close Impact Report"
                className="shrink-0 rounded-full border border-current/20 p-2.5 hover:bg-purple-600 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className={`mt-8 rounded-2xl border p-6 sm:p-8 ${
                daylight
                  ? 'border-purple-200 bg-white'
                  : 'border-purple-500/25 bg-[#110c21]'
              }`}
            >
              <span className="font-mono-tech text-xs font-bold text-purple-500 uppercase">
                Global Movement - 6,000+ Voices
              </span>
              <h3 className="mt-2 font-display text-xl sm:text-3xl uppercase">
                WHERE NERVOUS TALKERS BECOME NATIONAL LEADERS.
              </h3>
              <p className="mt-3 text-sm leading-relaxed opacity-80">
                InteractUp was born with a singular mission: to eradicate stage
                anxiety, dismantle transactional networking, and build a
                peer-led sanctuary where college students, young MBAs, and
                aspiring professionals discover the power of their voice.
              </p>
            </div>

            <div className="mt-10">
              <span className="font-mono-tech text-xs font-bold text-purple-500 uppercase">
                01 / Verifiable Scale
              </span>
              <h3 className="mt-1 font-display text-xl sm:text-2xl uppercase">
                National Footprint &amp; Ecosystem Metrics
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {IMPACT_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className={`rounded-2xl border p-4 ${
                      daylight
                        ? 'border-purple-200 bg-white'
                        : 'border-purple-500/20 bg-[#110c21]'
                    }`}
                  >
                    <div className="font-display text-2xl sm:text-3xl text-purple-500">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-extrabold uppercase">
                      {metric.label}
                    </div>
                    <div className="mt-1 text-[11px] opacity-65">
                      {metric.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <span className="font-mono-tech text-xs font-bold text-purple-500 uppercase">
                02 / Institutional Foundations
              </span>
              <h3 className="mt-1 font-display text-xl sm:text-2xl uppercase">
                The Goodwill Pillars of InteractUp
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {GOODWILL_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className={`rounded-2xl border p-5 ${
                        daylight
                          ? 'border-purple-200 bg-white'
                          : 'border-purple-500/20 bg-[#110c21]'
                      }`}
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600/15 text-purple-500">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="mt-3 font-display text-base uppercase">
                        {pillar.title}
                      </h4>
                      <p className="mt-2 text-xs sm:text-[13px] leading-relaxed opacity-80">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-10">
              <span className="font-mono-tech text-xs font-bold text-purple-500 uppercase">
                03 / Institutional Track Record
              </span>
              <h3 className="mt-1 font-display text-xl sm:text-2xl uppercase">
                Landmark Milestones &amp; Hall of Fame
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                {MILESTONES.map((item) => (
                  <div
                    key={item.title}
                    className={`rounded-2xl border p-5 ${
                      daylight
                        ? 'border-purple-200 bg-white'
                        : 'border-purple-500/20 bg-[#110c21]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-purple-600/15 px-2.5 py-1 font-mono-tech text-[10px] font-bold text-purple-500 uppercase">
                      <Award className="h-3 w-3" />
                      {item.tag}
                    </span>
                    <h4 className="mt-3 font-display text-base uppercase leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed opacity-80">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <span className="font-mono-tech text-xs font-bold text-purple-500 uppercase">
                04 / Member Outcomes
              </span>
              <h3 className="mt-1 font-display text-xl sm:text-2xl uppercase">
                Voices of Transformation
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                {TESTIMONIALS.map((t) => {
                  const Icon = t.icon;
                  return (
                    <div
                      key={t.author}
                      className={`flex flex-col justify-between rounded-2xl border p-5 ${
                        daylight
                          ? 'border-purple-200 bg-white'
                          : 'border-purple-500/20 bg-[#110c21]'
                      }`}
                    >
                      <p className="text-xs sm:text-[13px] italic leading-relaxed opacity-85">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div className="mt-4 flex items-center gap-3 border-t border-current/10 pt-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-600 text-white">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-xs font-extrabold uppercase">
                            {t.author}
                          </div>
                          <div className="font-mono-tech text-[10px] opacity-65">
                            {t.role}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 rounded-2xl bg-gradient-to-r from-[#4c1d95] via-[#7e22ce] to-[#581c87] p-7 sm:p-8 text-white">
              <h3 className="font-display text-2xl sm:text-3xl uppercase">
                Ready to Experience the Movement?
              </h3>
              <p className="mt-2 max-w-2xl text-xs sm:text-sm text-purple-100">
                Join 5,000+ ambitious students across India. Participate in our
                next impromptu speaking challenge or bring an InteractUp chapter
                to your college.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-mono-tech text-xs font-extrabold text-zinc-950 uppercase hover:bg-purple-100 transition-colors"
                >
                  <span>Join WhatsApp Community</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSe3nTzLVauoKqW4Id1f9com6kNzV_T5M8M__3EqkxrlFcV_1A/viewform"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-white/20 transition-colors"
                >
                  <span>Partner / Start a Chapter</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}