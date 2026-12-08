import { ASSETS } from "../config/assets";
import { useLanguage } from "../context/LanguageContext";
import { PROFILE_INFO } from "../data/portfolio";
import MinecraftCornerDecoration from "./MinecraftCornerDecoration";
import MinecraftSectionEnvironment from "./MinecraftSectionEnvironment";
import SectionDecoration from "./SectionDecoration";
import EducationRiver from "./education/EducationRiver";

export default function AboutEducationSection() {
  const { t } = useLanguage();

  return (
    <>
      {/* ABOUT ME — Zigzag RIGHT decoration: hero-landscape.png */}
      <section id="about" className="mc-section mc-section--about">
        <SectionDecoration section="about" />
        <MinecraftSectionEnvironment section="about" />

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

      {/* EDUCATION — Open Full-Width Minecraft River Adventure */}
      <section id="education" className="mc-section mc-section--education education-journey">
        {/* Hero Education Scenery (hero-education.jpg, 736x414, feathered seamlessly on top-left) */}
        <div className="edu-hero-scenery" aria-hidden="true">
          <img
            src={ASSETS.education.heroBg}
            alt=""
            width={736}
            height={414}
            loading="lazy"
            decoding="async"
            className="edu-hero-scenery__img"
          />
          <div className="edu-hero-scenery__veil" />
        </div>

        <div className="mc-container mc-section__content education-journey__top">
          <div className="mc-section__head education-journey__head">
            <span className="mc-tag">{t({ en: "MILESTONES", id: "PENDIDIKAN" })}</span>
            <h2 className="mc-section__title">
              {t({ en: "Education Journey", id: "Riwayat Pendidikan" })}
            </h2>
            <p className="mc-section__sub">
              {t({
                en: "An open Minecraft river adventure tracing my learning journey from elementary school through Computer Science & Software Engineering.",
                id: "Petualangan sungai Minecraft terbuka yang menelusuri perjalanan belajar saya dari sekolah dasar hingga Ilmu Komputer & Rekayasa Perangkat Lunak.",
              })}
            </p>
          </div>
        </div>

        {/* Full-width Open River World (outside narrow card box) */}
        <div className="education-journey__world">
          <EducationRiver />
        </div>
      </section>
    </>
  );
}
