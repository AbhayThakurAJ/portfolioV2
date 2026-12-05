# Abhayjeet Singh — Developer Portfolio

Minimalist high-contrast monochrome developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Highlights

- **Monochrome Editorial Design & Theme System:** `#FAFAFA` light / `#0A0A0A` dark modes with flicker-free theme persistence and `Inter` + `JetBrains Mono` typography.
- **Scroll-Linked Hero & Portrait Transition:** `< AI & SOFTWARE ENGINEER />` header over a subtle code backdrop with a high-contrast B&W portrait animating smoothly into the Bio section.
- **Interactive Tech Stack Grid:** 3-column inverting badge grid covering Languages & Core, AI/Data/Testing, and Web/DB/Tools.
- **3D Project Folder Archives:** Perspective `rotateX` folder cards that fan out preview sheets on hover and open detail modals with live demo & GitHub links:
  - [Hiring Trend Analysis](https://hiring-trend-analysis-recruit.streamlit.app/) ([Repo](https://github.com/AbhayThakurAJ/hiring-trend-analysis))
  - [AI Career Navigator](https://ai-career-navigator2026.netlify.app/) ([Repo](https://github.com/AbhayThakurAJ/ai-career-navigator))
  - [Student Performance Analyzer](https://student-performance-analyzer-123.streamlit.app/) ([Repo](https://github.com/AbhayThakurAJ/student-performance-analyzer))
- **Wavy Journey Timeline & Credentials:** Scroll-animated SVG `pathLength` timeline (responsive vertical layout on mobile) paired with Academic Records and Certifications.
- **Ask AI Assistant (`/api/chat`):** Floating drawer powered by the Google Gemini API (`gemini-2.5-flash`) with a 300-character input cap, per-IP rate limiting, and a zero-crash local portfolio fallback.
- **Contact Form (`/api/contact`):** One-click email copy, direct contact links, input validation, honeypot spam protection, per-IP rate limiting, and Web3Forms delivery support.
- **Interactive Signature Footer:** Live IST status, quick navigation, and a cursor-spotlight + scroll-parallax `"ABHAYJEET"` wordmark.

## Local Development

```bash
npm install
cp .env.example .env.local
```

Configure `.env.local`:

```env
GEMINI_API_KEY=your_gemini_api_key
WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
