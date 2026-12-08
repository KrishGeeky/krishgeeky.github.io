# Sai Krishna's portfolio

A one-page portfolio for a software engineer who tests for a living. Dark, with a
slow aurora glow and a field of dots that lights up under the cursor, glass cards,
and a test run that plays out next to the name.

Things on the page that respond to you:

- **The background.** Dots near the cursor light up and lean away from it. Click
  or tap anywhere and a ring of light crosses them.
- **The command menu.** Press Cmd or Ctrl + K (or `/`) to jump to any section,
  copy the email address or start the bug hunt, without touching the mouse.
- **The name.** It decodes into place on load, and again when you hover it.
- **About.** The opening paragraph lights up word by word as you scroll through it.
- **Experience.** On wide screens a panel follows you down the list; the version of
  the role you are reading rolls into place like a counter.
- **Testing.** The report runs when you reach it: four suites side by side, each
  check ticking off in turn. "Run again" replays it.
- **The bug report.** A sample report for one of the planted bugs. "Reproduce it"
  puts that bug on the page, and the report's status follows it: open, then fixed.
- **Skills.** A switch picks a level and fades everything else.
- **The footer.** The name in outline, filled with colour where the cursor is.

It also has a game in it. Press "Plant the bugs" near the bottom and five bugs
appear on the page; an inspector switches on, and visitors find and fix them
against the clock.

## Run it

Needs Node.js 20.9 or newer.

```bash
yarn install
yarn dev
```

Then open http://localhost:3000.

## Build it

```bash
yarn build
```

This writes a plain static site to `out/`. There is no server code, so it can be
hosted anywhere that serves files (Vercel, Netlify, GitHub Pages).

## Publish it

The site is published in two places, and both are free.

**GitHub Pages** serves it at https://krishgeeky.github.io/Portfolio/. To put
the current code there:

```bash
yarn pages
```

That builds the site for the Pages address and replaces the `gh-pages` branch
with the result. The change shows up within a minute or two.

**Vercel** is connected to the repository: pushing to `main` publishes the site
there, and any other branch gets its own preview address.

Link previews (the card that shows when the address is pasted into LinkedIn,
Slack or WhatsApp) need the site's full address. `yarn pages` sets it for GitHub
Pages, and on Vercel it is worked out from the project's production domain, so
there is nothing to set on either. Anywhere else, or to use a custom domain, set
it yourself:

```bash
NEXT_PUBLIC_SITE_URL=https://your-address.example yarn build
```

Without it the page still works; only the preview image address is wrong.

## The CV

`/cv` is the same content laid out as a one-page CV, and the "Download CV"
buttons hand out `public/Sai-Krishna-CV.pdf`, which is a print of that page.
After changing the content, make the PDF again (it needs Chrome installed):

```bash
yarn cv
```

## Change what it says

All the text lives in one file: [`content/site.ts`](content/site.ts). Edit it there
and the page updates. Work history, skills, the test list, the lines of the hero's
test run, the planted bugs, the sample bug report and the CV summary are all in
that file.

## Change how it looks

Colours and the glow are variables at the top of
[`app/globals.css`](app/globals.css). The three typefaces (Space Grotesk for
headings, DM Sans for text, JetBrains Mono for the terminal) are set in
[`app/layout.tsx`](app/layout.tsx).

## How it is put together

```
app/
  layout.tsx        fonts and page metadata
  page.tsx          the page, top to bottom
  globals.css       colours, type, components and every animation
  cv/               the one-page CV and its print styles
  icon.svg, apple-icon.png            the tab and home-screen icons
  opengraph-image.png, twitter-image.png   the link preview picture
components/
  Nav.tsx             the floating navigation pill
  CommandPalette.tsx  the command menu (Cmd/Ctrl + K)
  Hero.tsx            name, tagline and the test run beside them
  hero/               the typed role line, the decoding name and the test-run terminal
  Marquee.tsx         the two bands of skills that scroll past
  sections/           one file per section of the page
    WorkRail.tsx      the panel that follows the experience list
    TestBoard.tsx     the test report that runs
    Report.tsx        the sample bug report that follows a planted bug
    SkillBoard.tsx    the skills and their level switch
  fx/
    Aurora.tsx        the background glow
    Field.tsx         the dots that react to the cursor (a canvas)
    Effects.tsx       scroll reveals, progress bar, read-along text, cursor light
  bug-hunt/           the planted bugs, the inspector, the tracker and its messages
content/
  site.ts             every word on the page
lib/
  site.ts             the address the site is published at
  style.ts            small helpers for per-element colour and animation delay
  palette.ts          opens the command menu from anywhere
scripts/
  make-cv.mjs         prints /cv to the PDF (run by `yarn cv`)
  publish-pages.mjs   builds for GitHub Pages and publishes it (run by `yarn pages`)
```

## Motion and accessibility

- Everything animated is switched off for people whose system asks for reduced
  motion; the page then simply shows its finished state.
- Sections fade in on scroll only when JavaScript is running. Without it, nothing
  is hidden.
- Every control is reachable by keyboard and at least 44px tall for touch.
- The command menu follows the combobox pattern: arrow keys move, Enter runs,
  Escape closes and hands focus back to where it was.
- The dot field only draws while something on it is lit. Left alone, it costs nothing.
- Text that animates letter by letter (the name, the test tally) is paired with a
  plain copy for screen readers.

Built with Next.js, React, TypeScript, Tailwind CSS and Lucide icons.
