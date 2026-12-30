import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { makeGoo } from "./goo";

// Cortexa in one scroll. While the section is pinned, a gaze wanders over what
// the camera sees and settles on one thing. Holding it there fills a ring, then
// the words melt into ink and the spoken sentence forms out of it.
const HOLD = 0.3; // the gaze has settled and the ring starts to fill
const MELT = 0.48;
const FORM = 0.62;
const DONE = 0.82;

const ramp = (p: number, from: number, to: number) => gsap.utils.clamp(0, 1, (p - from) / (to - from));

export function initLook(animate: boolean) {
  const sec = document.querySelector<HTMLElement>(".look");
  if (!sec) return;
  if (!animate) {
    sec.classList.add("is-static");
    return;
  }

  const scene = sec.querySelector<HTMLElement>(".lk-scene")!;
  const words = [...scene.querySelectorAll<HTMLElement>(".lk-word")];
  const said = sec.querySelector<HTMLElement>(".lk-said")!;
  const end = sec.querySelector<HTMLElement>(".lk-end")!;
  const gaze = sec.querySelector<HTMLElement>(".lk-gaze")!;
  const state = sec.querySelector<HTMLElement>(".lk-state")!;
  const gooScene = makeGoo(scene);
  const gooSaid = makeGoo(said);
  const ease = gsap.parseEase("power2.inOut");

  // The gaze reads upwards and ends on the first word, the one it chooses.
  const path = [...words].reverse();
  let stops: { x: number; y: number }[] = [];
  const measure = () => {
    const gap = parseFloat(getComputedStyle(scene).fontSize) * 0.22 + gaze.offsetWidth / 2;
    stops = path.map((w) => ({
      x: w.offsetLeft + w.offsetWidth + gap,
      y: w.offsetTop + w.offsetHeight / 2,
    }));
  };

  const render = (p: number) => {
    const at = ramp(p, 0.06, HOLD - 0.02) * (stops.length - 1);
    const i = Math.min(Math.floor(at), stops.length - 2);
    const t = ease(at - i);
    const x = stops[i].x + (stops[i + 1].x - stops[i].x) * t;
    const y = stops[i].y + (stops[i + 1].y - stops[i].y) * t;
    const held = ramp(p, HOLD, MELT - 0.04);
    gaze.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    gaze.style.setProperty("--held", String(held));
    gaze.style.opacity = String(1 - ramp(p, MELT - 0.02, MELT + 0.02));

    // Shades of grey rather than opacity: the ink effect cuts off anything
    // see-through.
    words.forEach((w, n) => w.style.setProperty("--ink-mix", `${n === 0 ? 50 + 50 * held : 50 - 32 * held}%`));

    const melting = p < FORM;
    scene.style.visibility = melting ? "" : "hidden";
    said.style.visibility = melting ? "hidden" : "";
    if (melting) gooScene.set(ramp(p, MELT, FORM) ** 1.6);
    else gooSaid.set((1 - ramp(p, FORM, DONE)) ** 1.6);

    const shown = ramp(p, DONE - 0.04, DONE + 0.06);
    end.style.opacity = String(shown);
    end.style.visibility = shown ? "" : "hidden";

    const label = p < HOLD ? "Look" : melting ? "Hold" : "Speak";
    if (state.textContent !== label) state.textContent = label;
  };

  measure();
  render(0);
  ScrollTrigger.create({
    trigger: sec,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => render(self.progress),
    onRefresh: (self) => {
      measure();
      render(self.progress);
    },
  });
}
