# Akash S: Portfolio

A personal portfolio built with React and Vite. Plain CSS, no UI framework, and only two font packages as extra dependencies.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build      # creates the dist/ folder
npm run preview    # serves dist/ locally to check it
```

Upload the contents of `dist/` to any static host (Vercel, Netlify, GitHub Pages).

## Where to edit things

| What | Where |
| --- | --- |
| Text, projects, skills, education, certificates, links | `src/data/content.js` |
| Colours, fonts, spacing | `:root` at the top of `src/styles/main.css` |
| Page sections | `src/components/` |
| Photo, project images | `public/img/` |
| Resume PDF | `public/Akash_S_Resume.pdf` (replace the file, keep the name) |
| Certificate PDFs | `public/certificates/` |

## Notes

- The "Download resume" buttons use `public/Akash_S_Resume.pdf`.
- Project images are WebP files. Replace them with files of the same name, or change the paths in `src/components/Projects.jsx`.
- After deploying, update the `canonical` and `og:` URLs in `index.html` if your site address changes.

## If Windows blocks the install ("Application Control policy has blocked this file")

Some managed laptops block the native files Vite normally uses. This project's `package.json` already swaps them for WebAssembly versions (see `overrides`), so just run a clean install:

```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json -ErrorAction SilentlyContinue
npm install
npm run dev
```
