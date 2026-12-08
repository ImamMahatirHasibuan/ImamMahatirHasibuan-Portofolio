import { useLanguage } from "../../context/LanguageContext";
import type { JournalChapter } from "./journalData";

type Props = {
  chapter: JournalChapter;
  mode: "desktop" | "mobile";
  activePhotoIdx: number;
  onSelectPhotoIdx: (idx: number) => void;
  onZoomPhoto: (src: string, alt: string) => void;
};

/**
 * Scrapbook photo gallery for each chapter's 2 original experience photos.
 * - Desktop: 5 varied dual-photo scrapbook layouts sized strictly to fit the locked page height.
 * - Mobile: Compact 1-photo scrapbook showcase + accessible [Photo 1 | Photo 2] pill switcher
 *   so both original photos remain accessible with zero height jump.
 */
export default function JournalPhotoGallery({
  chapter,
  mode,
  activePhotoIdx,
  onSelectPhotoIdx,
  onZoomPhoto,
}: Props) {
  const { t } = useLanguage();
  const titleText = t(chapter.activity.title);

  if (mode === "mobile") {
    const safeIdx = activePhotoIdx < chapter.activity.images.length ? activePhotoIdx : 0;
    const src = chapter.activity.images[safeIdx];
    const alt = `${titleText} — ${t({ en: "Photo", id: "Foto" })} ${safeIdx + 1}`;
    const isWide = chapter.layoutVariant === "panorama-stack";

    return (
      <div className="mc-journal-mobile-gallery">
        <figure className={`mc-journal-polaroid mc-journal-polaroid--mobile${isWide ? " is-wide" : ""}`}>
          <span className="mc-journal-polaroid__tape" aria-hidden="true" />
          <button
            type="button"
            className="mc-journal-polaroid__trigger"
            onClick={(e) => {
              e.stopPropagation();
              onZoomPhoto(src, alt);
            }}
            aria-label={t({
              en: `Enlarge ${alt}`,
              id: `Perbesar ${alt}`,
            })}
          >
            <span className="mc-journal-polaroid__frame">
              <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="mc-journal-polaroid__img"
              />
            </span>
            <span className="mc-journal-polaroid__foot">
              <span className="mc-journal-polaroid__num">
                {t({
                  en: `FIELD LOG #0${safeIdx + 1} / 0${chapter.activity.images.length}`,
                  id: `DOKUMENTASI #0${safeIdx + 1} / 0${chapter.activity.images.length}`,
                })}
              </span>
              <span className="mc-journal-polaroid__zoom-cue" aria-hidden="true">
                ⤢
              </span>
            </span>
          </button>
        </figure>

        {chapter.activity.images.length > 1 && (
          <div
            className="mc-journal-photo-switcher"
            role="tablist"
            aria-label={t({ en: "Select chapter photograph", id: "Pilih foto dokumentasi" })}
          >
            {chapter.activity.images.map((imgSrc, idx) => (
              <button
                key={imgSrc}
                type="button"
                role="tab"
                aria-selected={safeIdx === idx}
                className={`mc-journal-photo-pill${safeIdx === idx ? " is-active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPhotoIdx(idx);
                }}
              >
                {t({ en: `Photo ${idx + 1}`, id: `Foto ${idx + 1}` })}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`mc-journal-photos mc-journal-photos--${chapter.layoutVariant}`}>
      {chapter.activity.images.map((src, idx) => {
        const alt = `${titleText} — ${t({ en: "Photo", id: "Foto" })} ${idx + 1}`;
        return (
          <figure
            key={src}
            className={`mc-journal-polaroid mc-journal-polaroid--${idx + 1}`}
          >
            <span className="mc-journal-polaroid__tape" aria-hidden="true" />
            <button
              type="button"
              className="mc-journal-polaroid__trigger"
              onClick={(e) => {
                e.stopPropagation();
                onZoomPhoto(src, alt);
              }}
              aria-label={t({
                en: `Enlarge ${alt}`,
                id: `Perbesar ${alt}`,
              })}
            >
              <span className="mc-journal-polaroid__frame">
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  className="mc-journal-polaroid__img"
                />
              </span>
              <span className="mc-journal-polaroid__foot">
                <span className="mc-journal-polaroid__num">
                  {t({ en: `FIELD LOG #0${idx + 1}`, id: `DOKUMENTASI #0${idx + 1}` })}
                </span>
                <span className="mc-journal-polaroid__zoom-cue" aria-hidden="true">
                  ⤢
                </span>
              </span>
            </button>
          </figure>
        );
      })}
    </div>
  );
}
