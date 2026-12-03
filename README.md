# Mak-IRO website

Pitch build of the Makerere University International Relations Office website. Built with Vue 3, Vite and vue-router.

The design follows advancement.mak.ac.ug (serif display type, Inter body text, warm neutrals, deep section colour), re-keyed to Makerere maroon and gold. The content comes from global.mak.ac.ug and the Office's supplied photos. The structure follows the corrected blueprint ("Mak-IRO Website: Corrected Blueprint"): every line of content is either sourced from global.mak.ac.ug, proposed copy awaiting approval, or held back until the Office supplies it.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes a static site to `dist/`. It is a single-page app, so the host must fall back to `index.html` for unknown paths.

## Where things live

| What | Where |
| --- | --- |
| Design tokens (colour, type, spacing) | `src/styles/base.css` |
| Office details, nav, social links | `src/data/site.js` |
| The six areas of engagement | `src/data/areas.js` |
| World map connections | `src/data/connections.js` |
| News, events, staff, FAQ, resources | `src/data/*.js` |
| Photos (WebP, converted from the supplied zip) | `public/images/` |

## Held back until the Office supplies it

These are built or stubbed but deliberately not shown, so nothing unverified is published.

| Item | Where it lives | To show it |
| --- | --- | --- |
| World map | `src/components/WorldMap.vue`, `src/data/connections.js` (built from photo captions only) | Replace the data with the Office's verified partner register, then add `<WorldMap />` back to the homepage and Global Engagement page |
| Scholarships & fellowships | Removed from `OpportunityCards.vue`, the nav and the footer | Confirm what the Office handles, then re-add the card and link |
| Two staff listings (Vanessa Birungi, Gorret K. Namukwaya) | `pending: true` in `src/data/staff.js` | Not on the live Mak-IRO page. Remove the flag after written confirmation and consent. Ms. Namukwaya is Academic Registrar's office, so list her under "Related offices" |
| Staff biographies, Vice Chancellor biography | Removed | Only add text the person or Office writes or approves |
| Study-abroad process, steps 2 to 6 | `studyAbroadSteps` in `src/data/processes.js`, marked `pending` | Replace with the Office's real process |
| Student journey details (accommodation, health insurance, student services, completion procedures) | Left out of `studentJourney` | Add once the Office confirms them |
| Documents (forms, guidelines, policies) | `src/data/resources.js` | Add approved files only |
| Office location, hours | Contact page and footer show "Kampala, Uganda" only | Add the confirmed address |
| Partner logos, verified statistics, history after 2005 | Not built | Add with a source and date from the Office |

## Before launch

- **Social links:** the live Mak-IRO page lists only X @MakerereGlobal and Facebook MakerereGlobal. The URLs in `src/data/site.js` are built from those handles; confirm the exact profile URLs.
- **Admissions link:** "Study at Makerere" goes to `https://admissions.mak.ac.ug` (the University's online application portal). Admission is handled by the Academic Registrar, not Mak-IRO.
- **Events:** the only item is the European Union - Uganda Research and Study Fair (8 October 2026), from the supplied poster. The poster does not state the organiser; confirm the Office wants it listed.
- **Proposed copy to approve:** tagline, hero text ("global presence and impact"), section taglines ("Your gateway to academic excellence in Africa"), FAQ answers.
- **Colours and fonts:** this build uses maroon and gold with Newsreader headings. Advancement itself uses green and gold with the Larken serif, so decide which the University brand guide requires.
- **Logo:** the header and footer use the official Makerere lockup (crest and wordmark), taken from advancement.mak.ac.ug's `logo.svg` and `logo-white.svg`. The source SVGs are in `brand-src/` and are about 1MB each, so the site ships 1160px transparent WebP renders from `public/brand/` instead. The favicons in `public/` are cropped from the same crest. Confirm with University Communications that this is the current approved version.
- **Forms:** set `VITE_FORM_ENDPOINT` (for example Formspree or a University API route) to receive contact and partnership submissions as JSON. Without it, the forms prepare an email to international@mak.ac.ug. Both forms include a hidden spam-trap field and a data notice linking to the privacy page.
- **Legal pages:** the privacy, accessibility and terms text is a draft for University review.
- **Photos:** the supplied photos came through WhatsApp and are at most 1280px wide. Originals would sharpen the hero and full-width sections. The Rwandan community photo at the Ggolo genocide memorial is included in `public/images/` but is intentionally not shown in the "Life at Makerere" gallery. Every photo needs an owner and consent release before launch.
