import { ASSETS } from "../config/assets";
import { useLanguage } from "../context/LanguageContext";
import { EDUCATION_LIST, PROFILE_INFO } from "../data/portfolio";
import MinecraftCornerDecoration from "./MinecraftCornerDecoration";
import SectionDecoration from "./SectionDecoration";

export default function AboutEducationSection() {
  const { t } = useLanguage();

  return (
    <>
      {/* ABOUT ME — Zigzag RIGHT decoration: hero-landscape.png */}
      <section id="about" className="mc-section mc-section--about">
        <SectionDecoration section="about" />

        <div className="mc-container mc-section__content">
          <div className="mc-section__head">
            <span className="mc-tag">{t({ en: "ABOUT ME", id: "TENTANG SAYA" })}</span>
            <h2 className="mc-section__title">
              {t({
                en: "Crafting Practical Software & Data Systems",
                id: "Merancang Perangkat Lunak & Sistem Data Praktis",
              })}
            </h2>
          </div>

          <div className="mc-about-layout">
            <div className="mc-about-prose">
              <p>
                {t({
                  en: "I am a Computer Science student at Binus University specializing in Software Engineering. My core focus centers on building reliable, accessible web applications and data-driven systems with clean code and maintainable architecture.",
                  id: "Saya adalah mahasiswa Ilmu Komputer di Binus University dengan spesialisasi Rekayasa Perangkat Lunak. Fokus utama saya adalah membangun aplikasi web dan sistem berbasis data yang andal, mudah diakses, serta berarsitektur bersih.",
                })}
              </p>
              <p>
                {t({
                  en: "Through academic coursework and hands-on engineering projects, I work with React, TypeScript, Laravel, and Python—building everything from enterprise building management dashboards and Web GIS flood analysis tools to computer vision and NLP applications.",
                  id: "Melalui perkuliahan dan proyek mandiri, saya terbiasa menggunakan React, TypeScript, Laravel, dan Python—membangun mulai dari dasbor manajemen properti dan geodashboard Web GIS analisis banjir hingga aplikasi computer vision dan NLP.",
                })}
              </p>

              <div className="mc-about-highlights">
                <div className="mc-about-pill mc-has-corners">
                  <MinecraftCornerDecoration
                    src={ASSETS.minecraft.fallingLeaves[0]}
                    position="top-left"
                    size={22}
                    tabletSize={18}
                    mobileSize={16}
                    offsetX={-9}
                    offsetY={-9}
                  />
                  <span className="mc-about-pill__k">
                    {t({ en: "University", id: "Universitas" })}
                  </span>
                  <strong className="mc-about-pill__v">{PROFILE_INFO.university}</strong>
                </div>
                <div className="mc-about-pill">
                  <span className="mc-about-pill__k">{t({ en: "Focus", id: "Fokus" })}</span>
                  <strong className="mc-about-pill__v">Full-Stack · Web GIS · AI</strong>
                </div>
                <div className="mc-about-pill mc-has-corners">
                  <MinecraftCornerDecoration
                    src={ASSETS.minecraft.fallingLeaves[6]}
                    position="bottom-right"
                    size={20}
                    tabletSize={18}
                    mobileSize={16}
                    offsetX={-7}
                    offsetY={-8}
                  />
                  <span className="mc-about-pill__k">
                    {t({ en: "Location", id: "Lokasi" })}
                  </span>
                  <strong className="mc-about-pill__v">{PROFILE_INFO.location}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION — Zigzag LEFT decoration: hero-background.png (mirrored) */}
      <section id="education" className="mc-section mc-section--education">
        <SectionDecoration section="education" />

        <div className="mc-container mc-section__content">
          <div className="mc-section__head mc-section__head--right">
            <span className="mc-tag">{t({ en: "MILESTONES", id: "PENDIDIKAN" })}</span>
            <h2 className="mc-section__title">
              {t({ en: "Education Journey", id: "Riwayat Pendidikan" })}
            </h2>
            <p className="mc-section__sub">
              {t({
                en: "Academic foundation in Computer Science and Software Engineering alongside continuous practical development.",
                id: "Fondasi akademik di bidang Ilmu Komputer dan Rekayasa Perangkat Lunak disertai pengembangan proyek praktis.",
              })}
            </p>
          </div>

          <div className="mc-timeline mc-timeline--narrow mc-timeline--right">
            {EDUCATION_LIST.map((edu, index) => (
              <article
                key={edu.name}
                className={`mc-timeline__item${edu.current ? " is-current" : ""}`}
              >
                <div className="mc-timeline__node" aria-hidden="true" />
                <div className="mc-timeline__card mc-has-corners">
                  {index === 0 && (
                    <>
                      <MinecraftCornerDecoration
                        src={ASSETS.minecraft.fallingLeaves[3]}
                        position="top-right"
                        size={32}
                        tabletSize={26}
                        mobileSize={20}
                        offsetX={-10}
                        offsetY={-12}
                      />
                      <MinecraftCornerDecoration
                        src={ASSETS.minecraft.fallingLeaves[8]}
                        position="bottom-right"
                        size={22}
                        tabletSize={18}
                        mobileSize={16}
                        offsetX={-7}
                        offsetY={-8}
                        hideOnMobile
                      />
                    </>
                  )}
                  {index === 2 && (
                    <MinecraftCornerDecoration
                      src={ASSETS.minecraft.fallingLeaves[5]}
                      position="bottom-right"
                      size={22}
                      tabletSize={18}
                      mobileSize={16}
                      offsetX={-7}
                      offsetY={-8}
                      hideOnMobile
                    />
                  )}
                  <div className="mc-timeline__meta">
                    <span className="mc-timeline__years">{edu.years}</span>
                    {edu.current && (
                      <span className="mc-badge mc-badge--green">
                        {t({ en: "Current", id: "Sedang Berjalan" })}
                      </span>
                    )}
                  </div>
                  <h3 className="mc-timeline__name">{edu.name}</h3>
                  <p className="mc-timeline__level">{t(edu.level)}</p>
                  {edu.major && <p className="mc-timeline__major">{t(edu.major)}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
