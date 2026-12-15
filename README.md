<div align="center">

# Vimal Singh — Interactive Developer Portfolio

**Full-Stack & AI/ML Engineer · Java 21 + Spring Boot + Next.js · Edge Computer Vision · Cybersecurity**

[![Live Demo](https://img.shields.io/badge/Live-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=00E5FF)](https://vimal-singh-portfolio.vercel.app)
[![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

</div>

---

## ✨ Highlights

- **Real-Time Anime Landscape & Fluid Simulation (`components/FluidBackground.tsx`)**:
  - Multi-layer sunset-to-twilight parallax mountain landscape with a stylized traveler silhouette.
  - **60fps HTML5 Canvas physics simulation**: gravity-accelerated waterfall streams (`vy += g * dt`), plunge-pool splash droplets, expanding concentric water ripples, shimmering lake reflections, sinusoidal wing-flapping birds, wind-driven swaying grass blades, and drifting dust motes / twilight fireflies.
- **Featured Engineering Projects (`data/resumeData.ts`)**:
  - **Embryology AI & Incubator Monitor** (`BTP-Project`), **ZeroTrace®**, **StudyZone Management System**, **LibraryOS**, **RoadGuard AI**, **GreenWipe**, **OreNexus**, and **CodeCollab**, with interactive modals and live demo links.
- **AI Portfolio Assistant (`components/AIChat.tsx` + `services/geminiService.ts`)**:
  - Gemini-powered Q&A assistant with an instant offline fallback grounded in verified resume data.
- **Printable ATS Resume Mode (`components/ClassicResumeView.tsx`)**:
  - One-click switch between the interactive portfolio view and a clean, print-ready resume sheet.
- **Performance Optimized**:
  - Code-split Rollup chunks (`react-vendor`, `motion-vendor`, `icons-vendor`, `ai-vendor`), lazy-loaded modals/views, and zero-re-render `requestAnimationFrame` cursor & card tilt interactions.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6, Framer Motion, Tailwind CSS, Lucide Icons, Three.js
- **AI Assistant**: `@google/genai` (Gemini 2.5 Flash)
- **Audio & Effects**: Web Audio API (`services/audioService.ts`), `canvas-confetti`

---

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check and build for production
npm run lint
npm run build
```

> Optional: Set `GEMINI_API_KEY` in `.env.local` to enable live Gemini responses in the portfolio chat assistant (falls back to verified local responses when unset).
