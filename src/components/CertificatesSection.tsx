import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ASSETS } from "../config/assets";
import { useLanguage } from "../context/LanguageContext";
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
} from "../data/portfolio";
import AssetImage from "./AssetImage";
import MinecraftCornerDecoration from "./MinecraftCornerDecoration";
import MinecraftSectionEnvironment from "./MinecraftSectionEnvironment";
import SectionDecoration from "./SectionDecoration";

export default function CertificatesSection() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<CertificateCategory>("all");
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const visibleCerts =
    category === "all" ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === category);

  useEffect(() => {
    if (!activeCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCert]);

  return (
    /* CERTIFICATES — Zigzag LEFT decoration: hero-certificates.png (mirrored) */
    <section id="certificates" className="mc-section mc-section--certificates">
      <SectionDecoration section="certificates" />
      <MinecraftSectionEnvironment section="certificates" />

      <div className="mc-container mc-section__content">
        <div className="mc-section__head mc-section__head--right mc-section__head--hero-band">
          <span className="mc-tag">{t({ en: "CREDENTIALS", id: "SERTIFIKASI" })}</span>
          <h2 className="mc-section__title">
            {t({ en: "Certificates", id: "Sertifikat" })}
          </h2>
          <p className="mc-section__sub">
            {t({
              en: "Verified coursework, seminar participation, programming fundamentals, and language proficiency credentials.",
              id: "Sertifikasi kursus terverifikasi, partisipasi seminar, dasar pemrograman, dan kemampuan bahasa Inggris.",
            })}
          </p>
        </div>

        <div
          className="mc-filters mc-filters--right"
          role="tablist"
          aria-label={t({ en: "Filter certificates", id: "Filter sertifikat" })}
        >
          {CERTIFICATE_CATEGORIES.map((cat) => (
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

        <div className="mc-certs-grid">
          {visibleCerts.map((cert, index) => (
            <article key={cert.id} className="mc-card mc-cert-card mc-cert-frame mc-has-corners">
              {index === 0 && (
                <MinecraftCornerDecoration
                  src={ASSETS.minecraft.fallingLeaves[8]}
                  position="top-left"
                  size={20}
                  tabletSize={18}
                  mobileSize={16}
                  offsetX={-7}
                  offsetY={-9}
                />
              )}
              {index === 3 && (
                <MinecraftCornerDecoration
                  src={ASSETS.minecraft.fallingLeaves[7]}
                  position="top-right"
                  size={20}
                  tabletSize={18}
                  mobileSize={16}
                  offsetX={-7}
                  offsetY={-9}
                  hideOnMobile
                />
              )}
              {index === 4 && (
                <MinecraftCornerDecoration
                  src={ASSETS.minecraft.fallingLeaves[6]}
                  position="top-right"
                  size={20}
                  tabletSize={18}
                  mobileSize={16}
                  offsetX={-7}
                  offsetY={-9}
                  hideOnMobile
                />
              )}
              {index === 6 && (
                <MinecraftCornerDecoration
                  src={ASSETS.minecraft.fallingLeaves[1]}
                  position="bottom-left"
                  size={22}
                  tabletSize={18}
                  mobileSize={16}
                  offsetX={-8}
                  offsetY={-8}
                  hideOnMobile
                />
              )}
              {index === visibleCerts.length - 1 && visibleCerts.length > 1 && (
                <MinecraftCornerDecoration
                  src={ASSETS.minecraft.fallingLeaves[4]}
                  position="bottom-right"
                  size={24}
                  tabletSize={20}
                  mobileSize={16}
                  offsetX={-8}
                  offsetY={-8}
                  hideOnMobile
                />
              )}
              <button
                type="button"
                className="mc-cert-card__media"
                onClick={() => setActiveCert(cert)}
                title={cert.title}
                aria-label={`${t({ en: "Preview", id: "Pratinjau" })} ${cert.title}`}
              >
                <AssetImage
                  src={cert.assetSrc}
                  alt={cert.title}
                  fallback={cert.title}
                  aspect="4/3"
                  fit="contain"
                />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal via Portal */}
      {activeCert &&
        createPortal(
          <div
            className="mc-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={() => setActiveCert(null)}
          >
            <div className="mc-modal mc-modal--cert" onClick={(e) => e.stopPropagation()}>
              <div className="mc-modal__head">
                <div className="mc-modal__title-wrap">
                  <h3 id="cert-modal-title">{activeCert.title}</h3>
                  {activeCert.issuer && (
                    <span className="mc-badge mc-badge--green mc-modal__category">
                      {activeCert.issuer}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className="mc-modal__close"
                  aria-label={t({ en: "Close preview", id: "Tutup pratinjau" })}
                  onClick={() => setActiveCert(null)}
                >
                  ×
                </button>
              </div>
              <div className="mc-modal__body">
                <AssetImage
                  src={activeCert.assetSrc}
                  alt={activeCert.title}
                  fallback={activeCert.title}
                  aspect="4/3"
                  fit="contain"
                  eager
                />
                <p className="mc-modal__desc">{t(activeCert.desc)}</p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
