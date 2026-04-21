# Kommu Vyshnavi – Portfolio

Single-page portfolio built with **React** and **Vite**. Content and contact: Kommu Vyshnavi (Data Science & AI Engineer).

## Run locally

### 1. Install Node.js (Windows)

If `node` or `npm` is not recognized, install Node.js LTS with Windows Package Manager:

```powershell
winget install OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
```

Close and reopen your terminal, then verify:

```powershell
node -v
npm -v
```

### 2. Install dependencies and run

```powershell
cd c:\Users\JAGADEESH\portfolio-react
npm install
npm run dev
```

Open the URL shown in the terminal (e.g. http://localhost:5173).

---

## Build for production

```powershell
npm run build
```

Output is in `dist/`. Deploy to Vercel, Netlify, or GitHub Pages.

---

Place your photo at `public/profile.jpg`. The hero section flips between "VK" initials and your photo every 3.5 seconds. To change the path, edit `profileImage` in `src/data/content.js`.

## Certificates

Place certificate images in `public/certificates/`. Update paths in `src/data/content.js` under `certifications`. Each cert can have `title`, `issuer`, and `image`. Click a cert to open the full image in a new tab.

## Structure

- **Global styles**: `src/index.css` (variables, base, layout, shared animations)
- **Sections**: One folder per section under `src/components/`, each with `.jsx` and `.css`
- **Scroll reveal**: `src/hooks/useScrollReveal.js` (IntersectionObserver, respects `prefers-reduced-motion`)

---

## Contact

- **Email**: kommuvyshnavi28@gmail.com
- **LinkedIn**: [Kommu Vyshnavi](https://www.linkedin.com/in/kommu-vyshnavi-759a80290/)
- **GitHub**: [Vyshnavi-kommu](https://github.com/Vyshnavi-kommu)
