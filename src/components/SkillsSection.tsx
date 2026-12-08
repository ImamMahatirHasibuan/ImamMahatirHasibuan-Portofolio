import { type CSSProperties } from "react";
import { ASSETS } from "../config/assets";
import { useLanguage } from "../context/LanguageContext";
import { SKILL_GROUPS } from "../data/portfolio";
import { SKILL_VISUAL_MAP } from "../utils/skillIcons";
import MinecraftCornerDecoration from "./MinecraftCornerDecoration";
import MinecraftSectionEnvironment from "./MinecraftSectionEnvironment";
import SectionDecoration from "./SectionDecoration";

type SlotVars = CSSProperties & Record<`--${string}`, string>;

function CategoryIcon({ id }: { id: string }) {
  switch (id) {
    case "languages":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
          <path d="M8 7L3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14" />
        </svg>
      );
    case "frameworks":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
          <path d="M12 3l9 5-9 5-9-5 9-5z" />
          <path d="M3 13l9 5 9-5M3 17.5l9 5 9-5" />
        </svg>
      );
    case "libraries":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3" />
          <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
          <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      );
  }
}

export default function SkillsSection() {
  const { t } = useLanguage();

  return (
    /* SKILLS — Minecraft Skill Inventory / Technology Collection */
    <section id="skills" className="mc-section mc-section--skills">
      <SectionDecoration section="skills" />
      <MinecraftSectionEnvironment section="skills" />

      <div className="mc-container mc-section__content">
        <div className="mc-section__head">
          <span className="mc-tag">{t({ en: "STACK & TOOLING", id: "TEKNOLOGI & KEAHLIAN" })}</span>
          <h2 className="mc-section__title">
            {t({ en: "Technical Skills", id: "Keahlian Teknis" })}
          </h2>
          <p className="mc-section__sub">
            {t({
              en: "Languages, frameworks, libraries, and databases used across full-stack, Web GIS, and machine learning projects.",
              id: "Bahasa pemrograman, framework, library, dan basis data yang digunakan pada proyek full-stack, Web GIS, dan machine learning.",
            })}
          </p>
        </div>

        <div className="mc-skills-grid">
          {SKILL_GROUPS.map((group, index) => {
            const isFrameworks = group.id === "frameworks";
            const itemCountLabel = t({
              en: `${group.items.length} ITEMS`,
              id: `${group.items.length} ITEM`,
            });

            return (
              <div
                key={group.id}
                className={`mc-skill-panel mc-skill-panel--${group.id} mc-has-corners`}
              >
                {/* Subtle Minecraft nature corner accents */}
                {index === 0 && (
                  <MinecraftCornerDecoration
                    src={ASSETS.minecraft.fallingLeaves[2]}
                    position="top-right"
                    size={32}
                    tabletSize={24}
                    mobileSize={18}
                    offsetX={-10}
                    offsetY={-12}
                  />
                )}
                {index === 1 && (
                  <MinecraftCornerDecoration
                    sprite="grassTuftSm"
                    position="bottom-right"
                    size={26}
                    tabletSize={22}
                    mobileSize={18}
                    offsetX={-8}
                    offsetY={-8}
                  />
                )}
                {index === 2 && (
                  <MinecraftCornerDecoration
                    src={ASSETS.minecraft.fallingLeaves[0]}
                    position="bottom-left"
                    size={28}
                    tabletSize={22}
                    mobileSize={18}
                    mirror
                    offsetX={-10}
                    offsetY={-10}
                    hideOnMobile
                  />
                )}
                {index === 3 && (
                  <MinecraftCornerDecoration
                    src={ASSETS.minecraft.fallingLeaves[7]}
                    position="top-right"
                    size={22}
                    tabletSize={18}
                    mobileSize={16}
                    offsetX={-7}
                    offsetY={-10}
                    sway
                  />
                )}

                <header className="mc-skill-panel__head">
                  <div className="mc-skill-panel__title-group">
                    <span className="mc-skill-panel__icon" aria-hidden="true">
                      <CategoryIcon id={group.id} />
                    </span>
                    <div>
                      <h3 className="mc-skill-panel__title">{t(group.title)}</h3>
                      <span className="mc-skill-panel__code">{group.badge}</span>
                    </div>
                  </div>

                  <span className="mc-skill-panel__count">{itemCountLabel}</span>
                </header>

                <div
                  className={`mc-inv-grid mc-inv-grid--${group.id}`}
                  role="list"
                  aria-label={t(group.title)}
                >
                  {group.items.map((skill) => {
                    const visual = SKILL_VISUAL_MAP[skill.name];
                    const slotStyle: SlotVars = {
                      "--slot-accent": visual?.accent ?? "#5a9336",
                    };

                    return (
                      <div
                        key={skill.name}
                        role="listitem"
                        className={`mc-inv-slot${isFrameworks ? " mc-inv-slot--featured" : ""}`}
                        style={slotStyle}
                      >
                        <span className="mc-inv-slot__accent-dot" aria-hidden="true" />
                        <span className="mc-inv-slot__sparkle" aria-hidden="true" />

                        <div className="mc-inv-slot__icon-wrap">
                          {visual && (
                            <img
                              src={visual.iconSrc}
                              alt={`${skill.name} logo`}
                              width={isFrameworks ? 42 : 34}
                              height={isFrameworks ? 42 : 34}
                              loading="lazy"
                              decoding="async"
                              className="mc-inv-slot__logo"
                            />
                          )}
                        </div>

                        <div className="mc-inv-slot__text">
                          <span className="mc-inv-slot__name">{skill.name}</span>
                          <span className="mc-inv-slot__tag">{skill.tag}</span>
                        </div>

                        <span className="mc-inv-slot__tooltip" role="tooltip">
                          {t(group.title)} · {skill.tag}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
