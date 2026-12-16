# Eva Jahan · evajahan212.github.io

Personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Motion, Lucide and locally bundled Geist. The home page and seven case studies are generated at build time. Dark navy is the default. The theme button stores a preference in localStorage.

## Local setup

Use Node.js 22.17 or later in the 22.x series and npm. From the repository root run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. No credentials are required. For local metadata overrides copy .env.example to .env.local. Set SITE_URL to the absolute public origin including https before building for production. It defaults to https://evajahan212.github.io and supplies metadata, robots and sitemap URLs.

## Static GitHub Pages deployment

Run `npm run build` to export the complete site into `out/`. Run `npm start` to serve that directory at http://127.0.0.1:3000. No Node.js process is required on the host. Each project has its own directory with an index.html file. Keep the _next assets intact.

1. Open the repository on GitHub and select **Settings → Pages → Build and deployment → Source → GitHub Actions**.
2. Under **Actions**, select **Deploy portfolio to GitHub Pages**, then **Run workflow** on main. This publishes the portfolio publicly. Pushes alone do not trigger the workflow.
3. Check https://evajahan212.github.io/ and reload a project page directly. Repeat step 2 for future releases.

The workflow builds from the lockfile and uploads only the exported site. For a custom domain served from the domain root, set the repository Actions variable SITE_URL to the new origin and configure the domain in Pages settings. A project subdirectory would also require a Next.js basePath.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm start
```

Stop the development server before building. The browser test requires installed Google Chrome and a completed build. It starts and stops its own localhost server on port 3197. It checks five viewport widths, navigation, filtering, theme storage, keyboard tabs, details, email controls, project routes and metadata endpoints. Screenshots go to the OS temporary directory under eva320.png through eva1440.png. The draft test uses a dummy message and never sends email. Use npm start separately to review the production build.

## Portfolio media and games

The six previews in public/projects use four local application captures (Job Portal, TravelMatrix, Pashe Thakbo and MeghBhed), the title excerpt from the EyeGuard test plan and the saved logistic regression plot from the midterm authorship notebook. These are frontend captures and source artifacts. No new model training or clinical evaluation is implied. PlanPro retains a conceptual illustration until the repository is available.

Update the preview tuple on a project in src/data/index.ts with the PNG basename, caption and accessible description. ProjectPreview.tsx shares a native zoom dialog across the homepage and case studies.

Super Tic-Tac-Toe is a two-player local game. The small board map selects a board when the choice is free. Memory pairs is single-player. Switching games or restarting clears the current round. Both games live in src/components/Games.tsx and require no backend.

## Editing

- src/data/index.ts holds the profile, skills, timeline, highlights and project records. Slugs generate routes and sitemap entries. The repo field is the repository name relative to Eva’s GitHub profile. Keep PlanPro unlinked until its owner and URL are confirmed.
- src/app/page.tsx composes the homepage. src/app/projects/[slug]/page.tsx renders case studies. src/app/layout.tsx supplies the shared page frame. Edit globals.css for both theme palettes and responsive rules.
- src/components contains navigation, interactive sections and the SVG illustrations. To replace the monogram or conceptual figures, put owner-approved images in public and use next/image with dimensions, responsive sizes and meaningful alt text. Update the figure labels and captions accordingly.
- src/app also contains the icon, social image, sitemap and crawler settings. tests/browser.mjs provides the Playwright smoke suite.

The download uses public/Eva-Jahan-CV.pdf. Keep the original CV outside public. Use only an owner-approved sanitised PDF for release. Remove phone, referee details and sensitive metadata before placing any asset in public. No certificate files are bundled. When adding approved certificates, use a native modal dialog with focus containment, Escape dismissal and focus restoration.

The contact form validates locally and opens a mailto draft. It depends on a configured email app and long drafts may exceed client URL limits. A visible address and copy button provide a fallback. There is no delivery API or message storage. If adding a provider, keep credentials server-side, validate all fields on the server and apply rate limits and spam protection.

## Vercel

Import the Git repository into Vercel using the Next.js preset and the repository root. Select Node 22.x. Leave the output directory and build command at their defaults. Set SITE_URL for the intended domain in project environment settings and rebuild after any domain change. Check the preview, project links, social image and sitemap before approving public release. The same static export can be served from Vercel.