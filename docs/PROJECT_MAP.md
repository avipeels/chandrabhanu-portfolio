# Chandra Bhanu Portfolio — Project Map

This document inventories the current portfolio checkout and its design references as a starting point for v3. It records what is present today; it does not define the v3 visual direction.

## Project at a glance

- **Product:** Chandra Bhanu's multidisciplinary design portfolio.
- **Current implementation:** Next.js App Router, TypeScript, React 19, Tailwind CSS v4; package scripts use npm/yarn/pnpm.
- **Current content areas:** Home, curated Projects, About, and six work/case-study routes.
- **SEO domain in code:** `https://www.chandrabhanudosapati.in` (`app/seo.ts`).
- **v3 goal:** Start a new portfolio version while retaining the useful source content and Figma design history collected here.

## Application structure

| Area | Route / entry | Implementation |
| --- | --- | --- |
| Shared shell | `app/layout.tsx` | Root metadata, Montserrat font, global CSS, shared Footer |
| Home | `/` | `app/page.tsx` → `app/homepage.tsx`; paper texture, upper/lower collage images, identity statement and two destination links |
| Curated projects | `/projects` | `app/projects/page.tsx` → `CuratedProjectsPage`; featured project rows plus a small miscellaneous gallery |
| About | `/about` | `app/about/page.tsx` → `AboutPage`; personal identity collage, beliefs, journey, inspiration and footer |
| Case studies | `/work/*` | Route metadata wrappers in `app/work/`, page composition in `app/components/` |
| SEO | `app/seo.ts`, `app/robots.ts`, `app/sitemap.ts` | Shared metadata helper and crawl routes |
| Styles | `app/globals.css` | Tailwind import, local font face, theme variables, paper background and small utility classes |
| Local design guidance | `skills/` | Next.js implementation guidance and a Figma-derived movie-project reference |

### Current work routes

| Route | Page component | Primary asset group |
| --- | --- | --- |
| `/work/movie-ticket-booking-app` | `MovieTicketBookingPage` | `public/images/movieapp/` |
| `/work/navigation-app-for-indian-cities` | `IndianCitiesNavigationPage` | `public/images/indian_cities/` |
| `/work/tokyo-anti-library` | `TokyoAntiLibraryPage` | `public/images/tokyo_*.png`, `tokyo-anti-library.png` |
| `/work/urban-simulation-board-game` | `UrbanSimulationBoardGamePage` | `public/images/board_game/`, `board-game-29108c.png` |
| `/work/sankalp-school` | `SankalpSchoolPage` | `public/images/sankalp/`, `school-project-2068ee.png` |
| `/work/drawings` | `DrawingsPage` | `public/images/drawings/`, `drawings-514a7a.png` |

`app/components/curated-projects-data.ts` is the source for the five featured project cards and the smaller art gallery. Current featured order is Nexa Cinemas (2025), Google Maps – Redesign (2026), Tokyo Anti-Library (2018), ACTION! On the Nagar (2016), and Sankalp School (2018). The gallery includes Drawings, Graphic Design, and Anamorphic Illusions; only Drawings currently has a route.

## Content and asset inventory

- **Home:** The copy describes an architecture and education background and a move into UX for broader social impact. Images are `/images/v2/home-collage-top.png`, `/images/v2/home-collage-bottom.png`, and `/images/v2/chandra-identity-mark.png`; paper texture is `/images/v2/home-paper-texture.jpg`.
- **Projects:** Five featured work items are data-driven. Card imagery points to movie app, Indian city maps, Tokyo library, board game, and Sankalp assets. Supporting art points to `/images/v2/` assets.
- **About:** `app/components/about-v2-data.ts` stores beliefs, disciplines, a 2012–2025 education/work timeline, identity labels, five personal photos, and book/film images. The section bands and images live under `/images/v2/about/`.
- **Case studies:** Long-form text and image ordering live in the page components and corresponding `*-data.ts` modules. Image groups are kept in named folders under `public/images/` where available.
- **Shared imagery:** `public/images/figma-navigation-source.png` and `figma-urban-source.png` are used as route/social preview sources. Several top-level legacy banner images coexist with the newer folders.
- **Fonts:** Montserrat is configured through `next/font/google` in `app/layout.tsx`; a local Montserrat Subrayada file is declared in `globals.css`. The handwriting stack is a system fallback list rather than a bundled font.

## Figma reference map

The current Figma references all point to file key `wdCcgjyCw5oqF2z2NHECF5`. That file key has appeared in two contexts: the v2 portfolio design model, and a Movie Theatre App file whose `Final Portfolio` page contains portfolio-specific artwork. Keep these contexts distinct.

### Portfolio v2 frames

| Frame | Node | Status in connected Figma | Recorded contents / use |
| --- | --- | --- | --- |
| Home | `672:265` | **Stale pointer:** connected read returned “node not found” on 2026-12-13 | Earlier verified record describes a 1728×1174 paper-texture landing page, top/bottom collage bands, identity, architecture-to-UX statement, and two large gray pill links. Do not treat this node as currently available without locating its replacement. |
| Projects | `672:266` | **Read succeeds** on 2026-12-13 | Long editorial project page; identity/nav header, five image-left and colored-information-right feature panels with crop marks, an “Out of the Blue” three-item gallery, and social footer. Project names include Nexa Cinemas, Google Maps – Redesign, Tokyo Anti-Library, ACTION! On the Nagar, and Sankalp School. |
| About | `672:267` | **Read succeeds** on 2026-12-13 | Collage-led narrative with “Who am I?”, beliefs, journey timeline, books/films inspiration, and shared footer. Existing repo data and `/images/v2/about/` map closely to these sections. |

Earlier review notes say these are visual references, not breakpoint specifications. Preserve semantic reading order and deliberately reflow the desktop collage at narrow widths rather than shrinking a fixed desktop canvas.

### “Final Portfolio” reference in the Movie Theatre App file

The local skill `skills/movie-theatre-app-design/SKILL.md` records this reference:

- Page `Final Portfolio` (`509:97`); card grid source `Group 155` (`549:59`); home option frame `509:158`.
- Described desktop home canvas is 1728 px wide, with a collage/hero, white identity/navigation area, and three-column project cards. It documents a white/black/dark-green (`#165C12`) portfolio shell, Montserrat typography, and a responsive card-stack intent.
- The skill explicitly warns not to use the movie app's magenta screen system as the portfolio style and not to confuse node `521:39` (a flattened image inside the navigation case study) with the movie-project source.
- **Current verification:** reads of `509:97` and `509:158` did not resolve in the connected Figma context on 2026-12-13. Treat the skill as a recorded prior inspection, not a live-verified pointer. The file key and node pointers may need updating before using this as v3 direction.

### Repository Figma traces

- `skills/movie-theatre-app-design/SKILL.md` is the most detailed Figma-specific local reference.
- `public/images/figma-navigation-source.png` and `public/images/figma-urban-source.png` are source/preview artifacts; route metadata uses them for the Navigation and Urban Simulation case-study previews.
- `public/images/v2/` and `public/images/v2/about/` hold assets aligned to the v2 Home and About visual model.
- The current app uses semantic project markup and `next/image`; the skill advises keeping responsive gutters and not coding flattened desktop coordinates directly.

## Existing decisions useful for v3

- Keep routes server-rendered by default; use client components only for browser APIs, events, or client hooks.
- Use `next/image`, meaningful alternative text, responsive `sizes` for fill images, and priority only for the above-the-fold LCP image.
- Keep route SEO in the Metadata API and use the shared `createPageMetadata` helper where it still fits.
- Preserve the authored content and project imagery unless the v3 direction intentionally replaces it.
- Figma layouts are desktop visual references; mobile should reflow in semantic order.
- The local Movie Theatre Figma skill applies to the movie project card/page context; it should not silently define the overall v3 brand direction.

## Known gaps to settle during v3 planning

1. Find or confirm the current Home frame, since the recorded `672:265` pointer no longer resolves.
2. Find or confirm the live `Final Portfolio` and home-option nodes, since `509:97` and `509:158` did not resolve in the connected read.
3. Confirm whether the v2 Projects/About visual system is a starting point, historical content reference, or to be retired.
4. Define which current case studies and miscellaneous work belong in v3, and whether any should be retired or added.
5. Confirm whether the current production domain and SEO metadata remain valid for v3.

## Useful files

- Project guide: `AGENTS.md`
- Routes and page composition: `app/`, `app/components/`
- Project content: `app/components/curated-projects-data.ts`, `app/components/about-v2-data.ts`, and the case-study `*-data.ts` modules
- SEO: `app/seo.ts`, `app/sitemap.ts`, `app/robots.ts`
- Figma reference: `skills/movie-theatre-app-design/SKILL.md`
- Framework guidance: `skills/next-best-practices/SKILL.md`
- Visual assets: `public/images/`
