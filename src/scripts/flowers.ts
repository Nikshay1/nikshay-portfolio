// The halftone flowers at the very bottom of the page, from the
// halftone-flowers library (MIT, Lucas Jin), vendored in src/vendor.
//
// Setting it up takes a few long frames, so that waits for moments when the
// page isn't being scrolled: first the code and shaders, once the band is
// near, then the field itself, once the band is on screen. The library's own
// grow-in is off because it can't keep a smooth frame rate at this width; the
// canvas fades in with CSS instead.

// Picked by looking at a few; the same seed grows the same composition.
const SEED = 23;

const FIRST_BUTTERFLY_MS = 1500;

// The library's own blue ramp, on the page's paper so the canvas blends into
// the page with no visible edge.
const COLORS = {
  background: "#f7f7f5",
  light: "#a9c5ef",
  ink: "#3a6fd8",
  dark: "#16295f",
};

function options(width: number) {
  const phone = width < 600;
  return {
    seed: SEED,
    colors: COLORS,
    cell: phone ? 5 : 6,
    density: phone ? 0.9 : 0.55,
    // The system cursor (and the site's own dot) stays; no pointer mark.
    pointer: false,
    settings: {
      spawn: { enabled: false },
      layout: {
        // Big enough to read as flowers on a short, wide band.
        flowerSize: { share: 0.16, min: 40, max: 90 },
        bouquet: { reach: [0.6, 0.8] as [number, number] },
        meadow: { height: [0.42, 0.18] as [number, number] },
      },
      // Mostly butterflies, a few bees. The cursor tail needs no setting: it
      // is drawn on this canvas, so it can't appear anywhere else on the page.
      insects: { every: 10, most: 2, odds: [3, 1] as [number, number] },
    },
  };
}

/** Resolves once the page hasn't scrolled for a moment. */
function still() {
  return new Promise<void>((done) => {
    const finish = () => {
      removeEventListener("scroll", wait);
      done();
    };
    let timer = setTimeout(finish, 200);
    const wait = () => {
      clearTimeout(timer);
      timer = setTimeout(finish, 200);
    };
    addEventListener("scroll", wait, { passive: true });
  });
}

/** Runs `then` once, when `el` comes into range. */
function whenSeen(el: Element, options: IntersectionObserverInit, then: () => void) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    then();
  }, options);
  observer.observe(el);
}

export function initFlowers() {
  const band = document.querySelector<HTMLElement>(".sf-flowers");
  const canvas = band?.querySelector("canvas");
  if (!band || !canvas) return;

  whenSeen(band, { rootMargin: "2500px" }, () => {
    const engine = import("../vendor/halftone-flowers/flowers/index");
    void Promise.all([import("../vendor/halftone-flowers/halftone/glPrinter"), still()]).then(([m]) => m.warmUp());

    whenSeen(band, { threshold: 0.2 }, async () => {
      const [{ FlowerEngine, FieldEmitter }] = await Promise.all([engine, still()]);
      const field = new FlowerEngine(canvas, options(band.clientWidth), new FieldEmitter());
      requestAnimationFrame(() => canvas.classList.add("is-in"));
      // Don't make the first visitor wait for a random arrival.
      setTimeout(() => field.release("butterfly"), FIRST_BUTTERFLY_MS);
    });
  });
}
