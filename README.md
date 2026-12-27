# InteractUp — Reimagined Web Platform

A sharp-edged, editorial React and Tailwind CSS web application built for **InteractUp**, a pan-India student and young-professional community network connecting **6,000+ members across 45+ campuses** for public speaking, live corporate audits, startup co-creation, and peer wellness circles.

## Live Demo & Media Archive
- **Live Vercel Deployment:** `https://interactup-reimagined-zeta.vercel.app` *(update with your exact Vercel URL after deployment)*
- **Google Drive Demo & Asset Folder:** `https://drive.google.com/drive/folders/YOUR_DRIVE_FOLDER_ID` *(paste your Google Drive link here)*

---

## Core Modules & Interactive Features

- **Entry Gate & Morphing Pill Navigation (`EntryGate.jsx`, `PillNavbar.jsx`):**
  - 4-bar equalizer opening transition into a floating morphing pill navbar and full 11-module directory drawer with instant **Daylight / Midnight Purple** theme switching.
- **The 30-Second Speaker Booth (`NavbarViews.jsx`):**
  - Browser speech-recognition challenge (`Web Speech API`) that generates spontaneous impromptu topics, runs a 30-second live countdown with equalizer bars, and calculates real-time **Fluency Score**, **Topic Relevance**, **Pace (WPM)**, and **Filler Word** counts.
- **Streak Arena & Conquest System (`StreakArena.jsx`):**
  - **Pause-on-Loss Streak Simulator:** Interactive 6-tier rank ladder (`Bronze 2` → `Gold 1 [Max]`) where losses lock progress without resetting streaks.
  - **Certificate Verification Portal:** Instant credential ID lookup (`IU-CERT-2026-XXXX`), **Conquest Leaderboard**, isometric **Frontier Map**, and **Viral LinkedIn Portfolio Builder**.
- **13+ Specialized Ecosystems (`InitiativesEcosystem.jsx`):**
  - Category-filterable directory across *Soft Skills & Stage*, *Hard Skills & Careers*, *Execution & Startups*, and *Wellness & Global* with inline `.mp4` video and image playback.
- **Circle Matchmaker (`CircleMatchmaker.jsx`):**
  - 3-step interactive diagnostic quiz matching users to personalized initiatives and peer cohorts.
- **Startup Launchpad (`StartupLaunchpad.jsx`):**
  - Weekly MVP check-in guidelines and **Co-Founder Matching Portal** with pitch deck submission modal.
- **College & University Partnerships (`CampusPartnerships.jsx`):**
  - Interactive vertical blur-text benefit scroller and **Collaborate With InteractUp** partnership portal for official campus chapters and pan-India field audits.
- **Live Experience Gallery, Announcements & Mind Nutrients (`NavbarViews.jsx`, `PublicSpeakingFaq.jsx`, `NationalCommitteeSection.jsx`):**
  - Filterable video/photo archive, active slot announcements, hover-to-reveal Public Speaking FAQ, and National Core Committee gallery.

---

## Tech Stack

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS (Zero-radius rectangular geometry, Daylight & Midnight Purple themes)
- **Icons:** Lucide React
- **Browser APIs:** Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`), Intersection Observer API, Clipboard API

---

## Local Setup & Running

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/gowriharshitha9/interactup-reimagined.git](https://github.com/gowriharshitha9/interactup-reimagined.git)
   cd interactup-reimagined
Install dependencies:

Bash
npm install
Start the development server:

Bash
npm run dev
Build for production:

Bash
npm run build
