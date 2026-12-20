import type { Metadata } from "next";
import { siteConfig, type SkillLevel } from "@/config/site";

export const metadata: Metadata = { title: "About" };

const levelLabel: Record<SkillLevel, string> = {
  1: "学習中",
  2: "個人開発で使える",
  3: "チーム開発で使える",
};

function LevelDots({ level }: { level: SkillLevel }) {
  return (
    <span className="flex items-center gap-1" title={levelLabel[level]}>
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          aria-hidden
          className={`h-2 w-2 rounded-full ${n <= level ? "bg-foreground" : "bg-foreground/20"}`}
        />
      ))}
      <span className="sr-only">{levelLabel[level]}</span>
    </span>
  );
}

export default function AboutPage() {
  const { author, skills, timeline } = siteConfig;

  return (
    <div className="space-y-14">
      <section>
        <h1 className="text-2xl font-bold">About</h1>
        <p className="mt-4 text-lg font-semibold">
          {author.name}
          <span className="ml-3 text-sm font-normal opacity-70">
            {author.role}
          </span>
        </p>
        <div className="mt-4 space-y-3 leading-relaxed">
          {author.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold">スキル</h2>
        <p className="mt-2 text-sm opacity-70">
          ●の数は目安です（1: 学習中 / 2: 個人開発で使える / 3: チーム開発で使える）
        </p>
        <div className="mt-4 grid gap-6 sm:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="font-semibold">{group.category}</h3>
              <ul className="mt-2 space-y-2">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <span>{skill.name}</span>
                    <LevelDots level={skill.level} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold">経歴・活動</h2>
        <ol className="mt-4 space-y-4 border-l border-black/15 pl-5 dark:border-white/20">
          {timeline.map((item) => (
            <li key={item.period + item.title}>
              <p className="text-sm opacity-70">{item.period}</p>
              <p>{item.title}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
