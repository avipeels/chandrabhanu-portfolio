---
name: movie-theatre-app-design
description: Reference the Final Portfolio Figma page when building or reviewing the Movie Ticket Booking App entry in this portfolio.
---

# Final Portfolio reference for the Movie Ticket Booking App

## Chandrabhanu portfolio v3 homepage map

Use this section when implementing the homepage from the current Figma home frame. It records the homepage visual language only; it does not update the Movie Ticket Booking App case-study styling below.

### Source and scope

- Figma file: `wdCcgjyCw5oqF2z2NHECF5` — *1. Movie Theatre App - 07.03*.
- Homepage frame: `Home page- new` (`763:327`), linked at `?node-id=763-327`.
- The inspected desktop frame is approximately 1732 px wide and 6,076 px tall. It includes the top introduction, belief and contribution sections, case studies, and design explorations in one long artboard. Implement only the homepage components requested; do not treat lower sections visible in this long artboard as a request to change their separate routes.
- The frame has absolute desktop geometry. Keep its semantic order while adapting sections and collage imagery responsively; do not scale the full canvas down as one image.

### Visual language observed

- Canvas is white. Large content panels use warm off-white `#F8F6F4` with a fine deep-indigo `#2E295C` border. The accent is a muted, dark purple-indigo rather than the previous portfolio green.
- Top and bottom edges use wide photographic collage strips. A second low-opacity image layer and inset shadow add depth around the collage. The intro also uses a multi-photo collage with a translucent indigo-to-gray overlay and large white text.
- Identity and top navigation are black. The navigation reads `Work`, `Teaching`, `About` and sits across the upper right; `Chandra Bhanu` sits upper left. Both use bold Montserrat at 24 px in the source frame.
- Display headings use Bree Serif, generally 40 px with approximately 42 px line height, in `#2E295C`. Observed examples include `Hi, I am Chandra.`, `Case Studies`, `Other Design Explorations`, and `What I believe in?`.
- Body copy uses Montserrat Regular at 20 px with 42 px line height. Emphasis in the intro paragraph uses Montserrat SemiBold. The visible intro text describes a multidisciplinary designer, architecture and education background, and the goal of `IMPACT AT SCALE`.
- The intro collage carries a large Bree Serif statement in white at 40 px / 72 px line height. `Get in Touch` is a white, semibold Montserrat 20 px label on a deep-indigo rounded rectangle (`#2E295C`), approximately 228 × 53 px with 12 px corners.
- Project years use Montserrat Regular at 16 px in near-black. Project names overlay their imagery in white Bree Serif at 22 px, supported by a vertical indigo-to-transparent gradient. The visible first project set includes Design Task – Enterprise Bot (2026), Nexa Cinemas (2025), Udgam Bank (2025), Navigation App (2025), Action! on the City (2023), Tokyo Anti-Library (2018), and Sankalp School (2018). Follow the current design frame's names and ordering when implementing.
- The intro includes a small illustrated Chandra icon near the lower-left of the collage. Preserve it as a distinct visual element if the matching local asset is available.

### Homepage implementation notes

- Treat this map as the current homepage source of truth and the earlier white/green homepage description in this skill as a superseded visual direction for the home route. Keep that older description only where it is needed to explain the case-study reference.
- Reuse exact matching local assets for the collage, portraits, and project thumbnails. Use `next/image` and meaningful alternative text for informative photos; decorative collage layers should have empty alt text.
- Keep the text in semantic document order: identity/navigation, introduction, contact action, then the homepage sections and project links represented in the chosen scope. Use native links for navigation and calls to action.
- Preserve the frame's contrast between editorial serif headlines and clean sans-serif navigation/body copy. Do not substitute the project shell's earlier green title bands or make all typography Montserrat.
- Values above are taken from the desktop node. The node does not define responsive breakpoints; reflow the collage and card grid deliberately on smaller screens while preserving reading order and legibility.

This is a portfolio-page reference. Do not use the source Movie Theatre App screen system (the dark magenta mobile UI) as the visual language for the portfolio site.

## Source of truth

- Figma file: `wdCcgjyCw5oqF2z2NHECF5` — *1. Movie Theatre App - 07.03*
- Page: `Final Portfolio` (`509:97`)
- Card grid source: `Group 155` (`549:59`). The implementation uses semantic card markup with image assets under `public/images`, rather than retaining flattened card exports.
- The Movie Ticket Booking App appears as the middle card on `Home page option 5` (`509:158`), alongside Navigation App for Indian Cities, Tokyo Anti-Library, Sankalp School, Urban Simulation Board Game, and Drawings.
- The previously linked `521:39` node is a flattened image inside `Project 6` (the navigation-app case study). It is not the Movie Ticket Booking App source and should not drive this page's styling.

## Portfolio home composition

- Desktop canvas: 1728 px wide; the visible home artboard is 1728 × 1437 px.
- A full-width collage/hero image occupies the top ~378 px.
- Below it is a generous white page with a left-aligned identity block, right-aligned `Work` / `About` navigation, and a discipline line below the name.
- The work grid is three columns of 330 px cards. Card x positions are approximately 299, 699, and 1099 px; the second row begins around y 988 px. The gap is approximately 70 px horizontally and 72 px vertically.
- Each project card is an exported/composited visual (the Figma file stores these as vectors), with the year above the card and a solid dark-green title band at the bottom.
- The Movie Ticket Booking App card is the middle card in the first row, dated `2025` in the Final Portfolio screenshot. Keep its card placement and hierarchy consistent with the other projects.

## Confirmed visual system

- Background: white (`#FFFFFF`).
- Default text: black (`#000000`).
- Active identity and navigation accent: dark green (`#165C12`). This is the main portfolio accent; do not replace it with the movie app's magenta.
- Card title band: dark green matching the identity accent, with white uppercase title text.
- In the web implementation, keep the year outside the image frame and the title band static; only the image layer should scale on hover.
- Imagery is editorial and image-led; preserve the artwork crop and let the green title block provide the stable label area.
- The design is intentionally airy and asymmetric: large margins, a broad hero image, and compact project cards surrounded by white space.

## Typography

The dominant family is Montserrat:

| Usage | Style | Source size |
| --- | --- | --- |
| Portfolio name | Montserrat Bold, green | 32 px |
| Work / About navigation | Montserrat Regular or SemiBold | 16 px |
| Discipline/subtitle line | Montserrat Regular | 16 px |
| Project year | Montserrat Regular | 16 px |
| Project/card title | Montserrat Bold, uppercase, white on green | 32 px |
| Case-study section heading | Montserrat Bold | 24 px |
| Case-study body | Montserrat Regular | 16 px |
| Image credit/caption | Montserrat Regular | 12 px, white when over imagery |

Poppins appears only in a few contact/footer variants, and Figma Hand appears in small annotation details. Use Montserrat for the portfolio implementation unless reproducing one of those exact variants.

All observed text uses automatic line height and zero letter-spacing. Keep the typography calm and editorial; avoid the condensed, high-density type scale from the mobile movie-app screens.

## Responsive implementation intent

- Preserve the visual hierarchy at smaller widths: hero/collage first, identity and nav next, then a single-column card stack or intentional two-column grid.
- Keep the green title band attached to each card and maintain readable white uppercase text.
- Use the current project data for the Movie Ticket Booking App, but replace any movie-app-specific magenta/dark screen styling in the portfolio shell with the Final Portfolio white/green system.
- Use responsive gutters and `next/image`; do not recreate the Figma's flattened vectors or rely on absolute desktop coordinates.

## Implementation checklist

1. Treat `Final Portfolio` (`509:97`) and `Home page option 5` (`509:158`) as the visual reference.
2. Use white, black, and `#165C12` for the portfolio shell and project-card labels.
3. Use Montserrat at the sizes above; do not import the mobile app's magenta/dark screen token set.
4. Keep the Movie Ticket Booking App as a project card/content item within this portfolio composition.
5. Revisit the Final Portfolio screenshot when matching image crop, card spacing, hero composition, or navigation placement.
