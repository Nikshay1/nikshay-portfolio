// Cortexa in one short film, seen through the glasses. It plays when it scrolls
// into view and can be stopped or replayed. Phones get a taller cut.
export function initLook(animate: boolean) {
  const film = document.querySelector<HTMLVideoElement>(".lk-film video");
  const btn = document.querySelector<HTMLButtonElement>(".lk-btn");
  if (!film || !btn) return;

  const tall = matchMedia("(max-width: 700px) and (orientation: portrait)").matches;
  if (tall) {
    film.src = `${film.dataset.tall}.mp4`;
    film.poster = `${film.dataset.tall}-end.jpg`;
  }
  // Without motion the last frame stands in, and the film waits for a click.
  if (!animate) return;

  film.controls = false;
  film.poster = tall ? `${film.dataset.tall}-start.jpg` : film.dataset.start!;
  btn.hidden = false;

  let stopped = false;
  // Scrolling past quickly interrupts play(), which is fine. Anything else
  // means the browser will not autoplay, so hand over its own controls.
  const play = () =>
    film.play().catch((err: DOMException) => {
      if (err.name === "AbortError") return;
      film.controls = true;
      btn.hidden = true;
    });
  const label = () => (btn.textContent = film.ended ? "Play again" : film.paused ? "Play" : "Pause");
  for (const e of ["play", "pause", "ended"]) film.addEventListener(e, label);
  label();

  btn.addEventListener("click", () => {
    stopped = !film.paused;
    if (stopped) film.pause();
    else play();
  });

  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) film.pause();
    else if (e.intersectionRatio >= 0.5 && !stopped && !film.ended) play();
  }, { threshold: [0, 0.5] }).observe(film);
}
