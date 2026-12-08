# Apex Restaurant India - seasonal menu landing page

A responsive single-page React landing page for the Apex Restaurant India seasonal menu campaign.
Visitors can browse three featured dishes and register interest in menu updates.

> Registration here means *interest in menu updates* - it is not a reservation or payment.
> The form is validated locally only. **Nothing is sent over the network or stored.**

## Tech stack

- React 19 (functional components and hooks only)
- Vite 6 (`@vitejs/plugin-react`)
- CSS Modules, semantic HTML5, Flexbox and CSS Grid
- Original SVG illustrations (no external images or fonts)

## Setup

Requires Node.js 22 and npm.

```bash
npm install        # install dependencies
npm run dev        # start the dev server, then open the localhost URL Vite prints
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

`dist/` and `node_modules/` are git-ignored; do not commit them.

## Deploy (Vercel or Netlify)

| Setting          | Value           |
| ---------------- | --------------- |
| Framework preset | Vite            |
| Build command    | `npm run build` |
| Output directory | `dist`          |
| Node version     | 22              |

## Project structure

```
src/
  main.jsx                      entry point, imports global styles
  App.jsx                       page shell: skip link, Header, main, Footer
  index.css                     design tokens (palette, spacing) and base styles
  assets/                       logo.svg, hero.svg, dish_1-3.svg
  utils/validate.js             pure validation rules for the form
  components/
    Header/                     brand + accessible mobile menu (button, aria-expanded)
    Hero/                       eyebrow, heading, subtitle, "Join our table" CTA, hero image
    Menu/                       three dish cards (1 column mobile, 3 columns tablet/desktop)
    RegistrationForm/           controlled form with accessible validation
    Footer/                     brand + copyright (also the #about target)
```

## Behaviour notes

**Navigation** - Menu `#menu`, Register `#register`, About `#about` (the footer). On screens under 768px
the nav collapses behind a menu button (`aria-expanded` / `aria-controls`); Escape or choosing a link closes it.

**Registration form rules**

| Field              | Rule                                                        |
| ------------------ | ----------------------------------------------------------- |
| Full name          | Trimmed, 2-80 characters                                    |
| Email address      | Must look like `name@domain.tld`                            |
| Preferred location | Bengaluru, Hyderabad or Pune                                |
| Consent checkbox   | Required                                                    |

On an invalid submit each failing field shows its own message (linked with `aria-describedby`, flagged with
`aria-invalid`), what the visitor typed is kept, and focus moves to the first invalid field. On a valid submit
the page shows "Thanks! Your details passed validation. No registration was sent." and clears the fields.

**Accessibility** - skip link, landmarks (`header`, `nav`, `main`, `section`, `footer`), labelled controls,
visible focus rings, descriptive alt text, a polite live region for the success message, and
`prefers-reduced-motion` respected for smooth scrolling.

**Performance** - SVG assets only, dish images lazy-loaded, hero image given explicit dimensions and high fetch priority,
no web fonts, no third-party scripts.
