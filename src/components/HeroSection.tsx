import { useEffect, useState } from "react";
import { ASSETS } from "../config/assets";
import { useLanguage } from "../context/LanguageContext";
import { PROFILE_INFO } from "../data/portfolio";
import MinecraftCornerDecoration from "./MinecraftCornerDecoration";
import MinecraftIdCard from "./MinecraftIdCard";
import VoxelBrandMark from "./VoxelBrandMark";

export default function HeroSection() {
  const { t } = useLanguage();
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [gifReady, setGifReady] = useState(false);
  const [gifError, setGifError] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const showAnimatedGif = !reducedMotion && !gifError;

  return (
    <section id="top" className="mc-hero">
      {/* Full-bleed 100%-width Uncropped Animated Minecraft GIF (natural 540x286 aspect ratio) */}
      <div className="hero-background" aria-hidden="true">
        <img
          src={ASSETS.hero.poster}
          alt=""
          className="hero-background-gif hero-background-gif--poster"
          width={540}
          height={286}
          loading="eager"
          decoding="async"
        />

        {showAnimatedGif && (
          <img
            src={ASSETS.hero.animation}
            alt=""
            className={`hero-background-gif hero-background-gif--anim${gifReady ? " is-ready" : ""}`}
            width={540}
            height={286}
            loading="eager"
            decoding="async"
            onLoad={() => setGifReady(true)}
            onError={() => setGifError(true)}
          />
        )}

        <div className="hero-background-overlay" />
      </div>

      {/* Hero Content Overlay (z-index above GIF; pointer events fully interactive) */}
      <div className="hero-content">
        <div className="mc-container mc-hero__grid">
          {/* Left: Editorial Intro, CTAs, Statistics */}
          <div className="mc-hero__copy mc-has-corners">
            {/* Focal Minecraft Tree & Nature Corner Decorations */}
            <MinecraftCornerDecoration
              src={ASSETS.hero.trees}
              position="top-right"
              size={136}
              tabletSize={98}
              mobileSize={58}
              offsetX={-14}
              offsetY={0}
              eager
              className="mc-corner-decor--hero-tree"
            />
            <MinecraftCornerDecoration
              src={ASSETS.hero.trees}
              position="top-left"
              size={98}
              tabletSize={74}
              mobileSize={46}
              mirror
              offsetX={-12}
              offsetY={0}
              eager
              className="mc-corner-decor--hero-tree"
            />
            <MinecraftCornerDecoration
              src={ASSETS.minecraft.fallingLeaves[6]}
              position="bottom-right"
              size={32}
              tabletSize={26}
              mobileSize={20}
              offsetX={-10}
              offsetY={-12}
              sway
              eager
            />
            <MinecraftCornerDecoration
              src={ASSETS.minecraft.fallingLeaves[3]}
              position="bottom-left"
              size={34}
              tabletSize={26}
              mobileSize={20}
              rotate={-14}
              offsetX={-12}
              offsetY={-12}
              hideOnMobile
              eager
            />
            <div className="mc-eyebrow">
              <VoxelBrandMark size={18} className="mc-eyebrow__icon" />
              <span>
                {t({
                  en: "SOFTWARE ENGINEERING · BINUS UNIVERSITY",
                  id: "REKAYASA PERANGKAT LUNAK · BINUS UNIVERSITY",
                })}
              </span>
            </div>

            <h1 className="mc-hero__title">
              {t({ en: "Hi, I'm", id: "Halo, Saya" })}{" "}
              <span className="mc-hero__accent">{PROFILE_INFO.name}</span>
            </h1>

            <p className="mc-hero__subtitle">{t(PROFILE_INFO.role)}</p>

            <p className="mc-hero__lead">
              {t({
                en: "Building reliable web applications, interactive Web GIS geodashboards, and practical machine learning systems with clean architecture and thoughtful craftsmanship.",
                id: "Membangun aplikasi web yang andal, geodashboard Web GIS interaktif, dan sistem machine learning praktis dengan arsitektur rapi serta kode yang terstruktur.",
              })}
            </p>

            <div className="mc-hero__cta">
              <a href="#projects" className="mc-btn mc-btn--primary">
                {t({ en: "Explore Projects", id: "Lihat Proyek" })}
              </a>
              <a href="#contact" className="mc-btn mc-btn--secondary">
                {t({ en: "Contact Me", id: "Hubungi Saya" })}
              </a>
            </div>

            <div className="mc-hero__stats">
              <div className="mc-stat">
                <span className="mc-stat__value">10+</span>
                <span className="mc-stat__label">
                  {t({ en: "Projects Built", id: "Proyek Selesai" })}
                </span>
              </div>
              <div className="mc-stat__divider" aria-hidden="true" />
              <div className="mc-stat">
                <span className="mc-stat__value">{PROFILE_INFO.gpa}</span>
                <span className="mc-stat__label">
                  {t({ en: "Current GPA", id: "IPK Kumulatif" })}
                </span>
              </div>
              <div className="mc-stat__divider" aria-hidden="true" />
              <div className="mc-stat">
                <span className="mc-stat__value">9</span>
                <span className="mc-stat__label">
                  {t({ en: "Certifications", id: "Sertifikasi" })}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Physically-Connected Minecraft Lanyard & ID Card (preserved intact) */}
          <div className="mc-hero__card-col">
            <MinecraftIdCard />
          </div>
        </div>
      </div>
    </section>
  );
}
