import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { TechStack } from "@/components/TechChip";
import { site } from "@/data/site";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description: `Technical skills of ${site.name}: programming languages, AI and LLM engineering, frontend, backend, databases, cloud, DevOps and testing.`,
};

export default function SkillsPage() {
  return (
    <section className="shell py-16 md:py-24">
      <p className="eyebrow">Skills</p>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.8rem,6vw,4.6rem)] leading-[0.92] text-ink">
        The stack behind the <span className="accent-serif">work</span>
      </h1>
      <p className="lede mt-6 max-w-2xl">
        {skillGroups.length} areas, from programming languages and LLM engineering to cloud
        infrastructure, testing and software architecture.
      </p>

      <div className="skill-groups mt-14">
        {skillGroups.map((group, index) => (
          <article
            key={group.id}
            id={group.id}
            className="skill-group scroll-mt-28"
            data-skill={group.id}
            style={{ "--i": index } as CSSProperties}
          >
            <div className="skill-group-shell">
              <div className="skill-group-head">
                <span className="skill-group-index" aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="skill-group-title">{group.title}</h2>
              </div>
              <TechStack items={group.items} className="mt-5" />
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 flex flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">Spoken languages</p>
          <p className="display mt-4 text-2xl text-ink">{site.languages.join(", ")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/experience" className="btn btn-primary">
            View experience
            <span className="btn-arrow" aria-hidden>
              →
            </span>
          </Link>
          <Link href="/resume" className="btn btn-secondary">
            Open resume
          </Link>
        </div>
      </div>
    </section>
  );
}
