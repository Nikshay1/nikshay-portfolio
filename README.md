# Nikshay Yadav, portfolio

My portfolio site. Built with [Astro](https://astro.build), [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering), on the same design as my [portfolio template](https://github.com/Nikshay1/portfolio-template).

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Edit it

- **Text:** everything is in [`src/content/site.ts`](src/content/site.ts). The home page, the text-only [`/ai/`](src/pages/ai.astro) page and [`/llms.txt`](src/pages/llms.txt.ts) are all built from it.
- **Photos:** in [`src/assets/`](src/assets/). `portrait.jpg` is 4:5, `avatar.jpg` is a small square face, and `intro-blur.jpg` is a heavily blurred copy for the opening film.
- **Resume:** `public/Nikshay-Yadav-Resume.pdf`, the copy without a phone number.
- **Domain:** set `site` in [`astro.config.mjs`](astro.config.mjs). Canonical and share-image tags appear once it is set.
- **Share image:** `public/og.png`, 1200 × 630.

The opening film plays once per browser session, and any key or click skips it. Visitors who prefer reduced motion get the same content without it.

The Cortexa film is in `public/film/`: one cut for desktop, a taller one for phones, and their first and last frames as posters. `credits.txt` there lists the 3D models used; keep it with the film.

The footer flowers are [halftone-flowers](https://github.com/LucasHJin/halftone-flowers) by Lucas Jin (MIT), copied into `src/vendor/`.
