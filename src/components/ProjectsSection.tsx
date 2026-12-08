import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ASSETS } from "../config/assets";
import { useLanguage } from "../context/LanguageContext";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "../data/portfolio";
import AssetImage from "./AssetImage";
import MinecraftCornerDecoration from "./MinecraftCornerDecoration";
import MinecraftSectionEnvironment from "./MinecraftSectionEnvironment";
import SectionDecoration from "./SectionDecoration";

export default function ProjectsSection() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    category === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    /* PROJECTS — Zigzag RIGHT decoration: hero-project.png */
    <section id="projects" className="mc-section mc-section--projects">
      <SectionDecoration section="projects" />
      <MinecraftSectionEnvironment section="projects" />

      <div className="mc-container mc-section__content">
        <div className="mc-section__head mc-section__head--hero-band">
          <span className="mc-tag">{t({ en: "SELECTED WORK", id: "KARYA PILIHAN" })}</span>
          <h2 className="mc-section__title">{t({ en: "Projects", id: "Proyek" })}</h2>
          <p className="mc-section__sub">
            {t({
              en: "Web applications, enterprise dashboards, spatial Web GIS analytics, machine learning systems, and network engineering builds.",
              id: "Aplikasi web, dasbor operasional, analitik spasial Web GIS, sistem machine learning, dan perancangan infrastruktur jaringan.",
            })}
          </p>
        </div>

        <div
          className="mc-filters"
          role="tablist"
          aria-label={t({ en: "Filter projects", id: "Filter proyek" })}
        >
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={category === cat.key}
              className={`mc-filter-btn${category === cat.key ? " is-active" : ""}`}
              onClick={() => setCategory(cat.key)}
            >
              {t(cat.label)}
            </button>
          ))}
        </div>

        <div className="mc-projects-grid">
          {visibleProjects.map((project, index) => (
            <article key={project.id} className="mc-card mc-project-card mc-has-corners">
              {index === 0 && (
                <MinecraftCornerDecoration
                  src={ASSETS.minecraft.fallingLeaves[0]}
                  position="top-left"
                  size={24}
                  tabletSize={20}
                  mobileSize={18}
                  offsetX={-8}
                  offsetY={-9}
                />
              )}
              {index === 3 && (
                <MinecraftCornerDecoration
                  src={ASSETS.minecraft.fallingLeaves[2]}
                  position="top-right"
                  size={24}
                  tabletSize={20}
                  mobileSize={18}
                  offsetX={-8}
                  offsetY={-9}
                  hideOnMobile
                />
              )}
              {index === 5 && (
                <MinecraftCornerDecoration
                  src={ASSETS.minecraft.fallingLeaves[6]}
                  position="top-left"
                  size={20}
                  tabletSize={18}
                  mobileSize={16}
                  offsetX={-7}
                  offsetY={-8}
                  hideOnMobile
                />
              )}
              {index === 7 && (
                <MinecraftCornerDecoration
                  src={ASSETS.minecraft.fallingLeaves[5]}
                  position="bottom-right"
                  size={20}
                  tabletSize={18}
                  mobileSize={16}
                  offsetX={-7}
                  offsetY={-8}
                  hideOnMobile
                />
              )}
              {index === 9 && (
                <MinecraftCornerDecoration
                  src={ASSETS.minecraft.fallingLeaves[3]}
                  position="bottom-left"
                  size={22}
                  tabletSize={18}
                  mobileSize={16}
                  mirror
                  offsetX={-8}
                  offsetY={-8}
                  hideOnMobile
                />
              )}
              <button
                type="button"
                className="mc-project-card__media"
                onClick={() => setSelected(project)}
                aria-label={`${t({ en: "View details for", id: "Lihat detail" })} ${t(project.title)}`}
              >
                <AssetImage
                  src={project.assetSrc}
                  alt={t(project.title)}
                  fallback={t(project.title)}
                  aspect="16/10"
                />
              </button>

              <div className="mc-card__body">
                <h3 className="mc-card__title mc-project-card__title">{t(project.title)}</h3>

                <div className="mc-card__actions mc-project-card__actions">
                  <button
                    type="button"
                    className="mc-link-btn"
                    onClick={() => setSelected(project)}
                  >
                    {t({ en: "Details", id: "Detail" })}
                  </button>
                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mc-link-btn mc-link-btn--accent"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal via Portal */}
      {selected &&
        createPortal(
          <div
            className="mc-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelected(null)}
          >
            <div className="mc-modal" onClick={(e) => e.stopPropagation()}>
              <div className="mc-modal__head">
                <div className="mc-modal__title-wrap">
                  <h3 id="project-modal-title">{t(selected.title)}</h3>
                  <span className="mc-badge mc-modal__category">
                    {selected.category.toUpperCase()}
                  </span>
                </div>
                <button
                  type="button"
                  className="mc-modal__close"
                  aria-label={t({ en: "Close modal", id: "Tutup modal" })}
                  onClick={() => setSelected(null)}
                >
                  ×
                </button>
              </div>

              <div className="mc-modal__body">
                <AssetImage
                  src={selected.assetSrc}
                  alt={t(selected.title)}
                  fallback={t(selected.title)}
                  aspect="16/10"
                  eager
                />
                <p className="mc-modal__desc">{t(selected.description)}</p>

                {selected.technologies.length > 0 && (
                  <div className="mc-modal__section">
                    <h4>{t({ en: "Technologies", id: "Teknologi" })}</h4>
                    <div className="mc-tech-list">
                      {selected.technologies.map((tech) => (
                        <span key={tech} className="mc-tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selected.features.length > 0 && (
                  <div className="mc-modal__features">
                    <h4>{t({ en: "Key Features", id: "Fitur Utama" })}</h4>
                    <ul>
                      {selected.features.map((feat) => (
                        <li key={feat.title.en}>
                          <strong>{t(feat.title)}:</strong> {t(feat.description)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(selected.githubLink || selected.demoLink) && (
                  <div className="mc-modal__links">
                    {selected.githubLink && (
                      <a
                        href={selected.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mc-btn mc-btn--secondary"
                      >
                        GitHub Repository
                      </a>
                    )}
                    {selected.demoLink && (
                      <a
                        href={selected.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mc-btn mc-btn--primary"
                      >
                        {t({ en: "Open Live Demo", id: "Buka Live Demo" })}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
