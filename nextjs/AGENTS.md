# AGENTS.md: film festival website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a short film festival, cinema season or screening series, with a programme, passes and a submissions call. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion, before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Interactive parts and what they rely on:
  - `components/ui/NavBar.tsx` (the nav: phone menu, hide on scroll down): `.nav__menu`, `.m-btn__label`, `.nav__list`, `data-open-label`, and the classes `is-open`, `is-scrolled`, `is-hidden` on the header
  - `components/ui/PassesSection.tsx` (Standard / Concession switch): `.ps__switch`, `data-tier`, `.ps__price`
  - `components/ui/OffSection.tsx` (the opening gets `is-off` while off screen)
- Selectors the scene scripts use: `.op__stage` `.op-window` (opening), `.st__list` `.st__item` `.st__cut` (strands), `.pr__frame` `.pr__word` (premiere), `.vn__stage` `.vn__track` (venues).
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Cut Short` is 9, `In competition` is 14, `The jury` is 8, `Venues` is 6, `Questions` is 9, `Passes` is 6, `Write to us` is 11.
- The strands list is built for up to eight rows: the scene CSS addresses rows 1 to 8 by position, and its script clones each name into a lower half, so keep the name inside the span with class `st__cut`. The venues row is three panels in a grid until the scene turns it into one row.
- The wordmark in the first screen is split into the words "Cut" and "Short" in two spans, and the second word holds the window photo.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #000000 (page ground, the dark behind the title's window word, the label colour on the white pill buttons), `--color-2` #ffffff (text, the title letters, the pill and icon buttons), `--color-3` #0f0f0f (raised panels: strands, ticket bodies and stubs, contact panel, submissions card), `--color-4` #a8a8a8 (secondary text, bracketed captions, strand names, the outline of the price switch), `--color-5` #4f4f4f (the unlit manifesto words, slashes between strands, the dashed line above each price), `--color-6` #272727 (rules between rows and sections, progress bar tracks), `--color-7` #ff5b1f (the ember accent: focus outline, progress bars, step numbers, list dashes, the lit edge of the manifesto, the hover fill of the white pill buttons). It is the only colour. Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, social): real value in, attribute out; no value, remove the row (no image: drop the Open Graph image in `app/layout.tsx`).
- Get a pass button in the nav and Get a festival pass button on the first screen, Book opening night in the opening night section: now `#passes`; owner's target: your ticket shop or booking page, or keep `#passes` once the buy buttons are connected.
- Submit a film button in the submissions section: now a mailto link to the submissions address with the subject "Film submission"; owner's target: your submissions platform (FilmFreeway, Eventive or a form) or keep the mailto.
- Buy a festival pass and Buy a day ticket buttons (`components/ui/PassesSection.tsx`, the `TICKETS` array): now mailto links to the box office address; owner's target: the checkout or ticket page of each pass.
- Instagram, Letterboxd and Vimeo links in the footer (`components/sections/SiteFooter.tsx`): now the home pages of those sites; owner's target: the festival's own profiles.
- The name Cut Short (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (15, Unsplash: opening 1, manifesto 1, selection 4, premiere 1, jury 4, submit 1, venues 3): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Festival: "Cut Short", an international festival of films under twenty minutes, Glasgow, 11-17 Nov 2026, the 14th edition, "every November since 2013", "seven nights, three cinemas, forty-two films", twenty-six countries (title, description, opening, manifesto, selection, venues).
- Programme: the four featured films with directors, countries, runtimes, loglines and slots, and opening night "Red Hour", Tue 11 Nov, 19:30, 17 min (selection, premiere).
- Strands and their days: eight strands (International Competition, Scottish Shorts, Animation, Documentary, After Dark Fri and Sat at 23:00, First Films, Music Video, Rescued Reels) (opening list, strands).
- People: festival director Ruaridh Bell, his story of a church hall and a bedsheet, and the jurors Saoirse Dunne, Tomasz Wilk, Leila Haddad and Daniel Mensah with roles, cities and quotes; the portraits are stock photos of other people and their alt texts name the demo people (manifesto, jury).
- Prize: "£5,000 and the closing-night slot" for the Cut Short Prize (selection, jury).
- Submissions: entries open on 1 March, "Submissions for 2027", films finished after 1 January 2026, free entry for students and first-time filmmakers, the dates in August and 15 September, two programmers watch every film, what selected filmmakers get (opening card, submit).
- Venues: The Grand Hall, The Dome, Trongate Night Cinema, their addresses and which strands play where, "within a ten-minute walk" (venues; the placeholders replace the street addresses).
- Prices and concessions: Festival pass £68 (£45), Day ticket £16 (£11), what each includes, "no booking fees, ever", who counts as concession (passes).
- Policies in the FAQ: access and hearing loops, captioned screenings, relaxed matinees, ages, English subtitles, refunds and moving day tickets (faq).
- Contact: the four email addresses, the office address "1 Example Street, Glasgow G1 0ZZ" and the phone +44 141 000 0000 are placeholders; "We read everything, usually within two days" (contact, footer).
- Copyright line "© 2026 Cut Short Festival · Glasgow" and the closing line "See you in the dark." (footer).

## Known limits
- Scroll-driven animations need a browser that supports animation-timeline (Chrome, Edge and Safari today; Firefox does not yet). Elsewhere the scroll scenes, the entrance effects and the smooth wheel stay off and the page is the finished static layout; only the title's load-in and the still's slow drift play. With reduced motion those stop too, while the nav's hide on scroll and the hover fills keep running.
- Without JavaScript the phone menu button cannot open the overlay, and the Standard / Concession switch cannot change prices, so the Standard prices stay. The FAQ works without JavaScript.
- The bracketed captions (12.5 px) and the strand days (11 px) are grey #a8a8a8 on black, about 9:1 contrast; keep any replacement grey at least that light.
- The opening and the opening night screens are held for about one screen of scrolling each, and the venues row for the width of its panels; on very short screens the sticky stages may crop the text, and the first screen is built for at least 560 px of height.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Cut Short left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` #000000, `on-surface` #ffffff, `surface` #0f0f0f, `caption` #a8a8a8, `unlit` #4f4f4f, `rule` #272727, `secondary` #ff5b1f. Fonts: `font-stack-sans-headline`, `font-stack-sans-text`, `font-stack-sans-notch`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - text links: `.m-link`;
  - panels and cards: `.m-surface`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
