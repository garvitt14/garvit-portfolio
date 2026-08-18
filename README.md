# 🚀 Garvit Thakur — Portfolio (React + TypeScript + Three.js)

A 3D, interactive developer portfolio built with **React**, **TypeScript**, **Three.js**, **GSAP**, and **WebGL**.

Based on the open-source MIT-licensed template by Redoyanul Haque (https://github.com/red1-for-hek/portfolio-website), customized with my own content, projects, and branding.

---

## ✨ Highlights

- **3D / WebGL experience** powered by **Three.js**, with a rigged character model
- Smooth scroll-based animations with **GSAP**
- Modern **React + TypeScript** codebase
- Fast, responsive UI (desktop + mobile)

---

## 🧰 Tech Stack

- **React**
- **TypeScript**
- **Three.js / WebGL**
- **GSAP**
- **HTML / CSS / JavaScript**

---

## 🛠️ Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## 📁 Before you deploy

- Add your own headshot to `public/images/mypic.png` and re-enable the mobile photo block in `src/components/Landing.tsx`
- Replace the `github` link in `src/config.ts` project entries with real repo URLs where you have `"#"` placeholders
- Set a `GROQ_API_KEY` environment variable on Vercel if you want to wire up `api/chat.js` to a chat UI (currently unused, left in as a starting point)

## 📄 License

MIT — see `LICENSE`. Original template © Redoyanul Haque.
