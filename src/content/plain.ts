// The whole portfolio as plain Markdown, for AI assistants and crawlers.
// Built from the same data as the designed page, so the two never drift.
import { about, hero, look, person, results, seo, work } from "./site";

export function portfolioMarkdown(siteUrl: string) {
  const lines: string[] = [];
  const add = (...l: string[]) => lines.push(...l);

  add(`# ${person.name}`, "", `> ${seo.description}`, "");
  add(
    `- Role: ${person.role} (${person.focus})`,
    `- Based in: ${person.city}`,
    `- Status: ${person.availability}`,
    `- Email: ${person.email}`,
    ...person.links.map((l) => `- ${l.label}: ${l.href}`),
    `- Resume (PDF): ${siteUrl.replace(/\/$/, "")}${person.resume}`,
    `- Designed portfolio: ${siteUrl}`,
    "",
  );

  add("## In one line", "", `${hero.lead} ${hero.accent}`, "");
  add(
    "## How Cortexa works",
    "",
    look.caption,
    "",
    `- The camera sees: ${look.sees.map((w) => w.text).join(", ")}`,
    `- They hold their gaze on: ${look.sees[0].text}`,
    `- Cortexa says: "${look.says}"`,
    "",
    look.end,
    "",
  );

  add("## Selected work", "");
  for (const w of work) {
    const title = w.href ? `[${w.title}](${w.href})` : w.title;
    add(`- **${title}** (${w.type}, ${w.year}). ${w.org}. Result: ${w.result}. ${w.note}`);
  }
  add("");

  add("## Results", "");
  for (const r of results) add(`- ${r.value} ${r.label}`);
  add("");

  add("## About", "", ...about.paragraphs.flatMap((p) => [p, ""]));
  add("### What I build", "", ...about.services.map((s) => `- ${s}`), "");
  add("### Experience", "", ...about.experience.map((e) => `- ${e.role}, ${e.org} (${e.years})`), "");
  add("### Education", "", `- ${about.education}`, "");
  add("## Contact", "", `Email ${person.email} to hire me or ask about my work.`, "");

  return lines.join("\n");
}
