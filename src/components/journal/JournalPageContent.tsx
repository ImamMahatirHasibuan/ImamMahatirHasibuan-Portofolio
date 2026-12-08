import { ASSETS } from "../../config/assets";
import { useLanguage } from "../../context/LanguageContext";
import { PROFILE_INFO } from "../../data/portfolio";
import PixelSprite from "../PixelSprite";
import JournalPhotoGallery from "./JournalPhotoGallery";
import {
  JOURNAL_CHAPTERS,
  TOTAL_EXPERIENCE_COUNT,
  TOTAL_EXPERIENCE_PHOTOS,
  type JournalChapter,
  type JournalStateIndex,
} from "./journalData";

type Props = {
  state: JournalStateIndex;
  side: "left" | "right" | "single";
  isInteractive?: boolean;
  photoMap?: Record<string, number>;
  onSelectPhoto?: (activityId: string, idx: number) => void;
  onNavigateTo: (target: JournalStateIndex) => void;
  onZoomPhoto: (src: string, alt: string) => void;
};

function ExplorerStamp({ kind }: { kind: JournalChapter["stampKind"] }) {
  return (
    <span className={`mc-journal-stamp mc-journal-stamp--${kind}`} aria-hidden="true">
      {kind === "compass" && (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <polygon points="15 9 13 13 9 15 11 11 15 9" fill="currentColor" />
        </svg>
      )}
      {kind === "recycle" && (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 19H4.8a1.8 1.8 0 0 1-1.5-2.8L6 12" />
          <path d="M11 5h4.2a1.8 1.8 0 0 1 1.5 2.8L14 12" />
          <path d="M17 19h2.2a1.8 1.8 0 0 0 1.5-2.8L18 12" />
          <path d="M9 19h6" />
          <path d="M8 9l3-4 3 4" />
        </svg>
      )}
      {kind === "sprout" && (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 20V10" />
          <path d="M12 12C12 8 15.5 5 20 5c0 4.5-3 8-8 8Z" />
          <path d="M12 14C12 10.5 9 8 5 8c0 3.5 2.5 6 7 6Z" />
        </svg>
      )}
      {kind === "lantern" && (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 4h6M10 4V2h4v2" />
          <rect x="7" y="7" width="10" height="12" rx="1.5" />
          <path d="M12 10v6" />
          <path d="M7 21h10" />
        </svg>
      )}
      {kind === "shield" && (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" />
          <path d="M9.5 12l2 2 3.5-4" />
        </svg>
      )}
    </span>
  );
}

export default function JournalPageContent({
  state,
  side,
  isInteractive = true,
  photoMap = {},
  onSelectPhoto,
  onNavigateTo,
  onZoomPhoto,
}: Props) {
  const { t } = useLanguage();

  /* ---------------- STATE 1: OPENING SPREAD / TABLE OF CONTENTS ---------------- */
  if (state === 1) {
    if (side === "single") {
      return (
        <div className="mc-journal-sheet-inner mc-journal-sheet-inner--single mc-journal-mobile-toc">
          <div className="mc-journal-mobile-toc__head">
            <div className="mc-journal-page-eyebrow">
              <ExplorerStamp kind="compass" />
              <span>{t({ en: "TABLE OF CONTENTS", id: "DAFTAR ISI" })}</span>
            </div>
            <h3 className="mc-journal-mobile-toc__title">
              {t({ en: "Five Adventure Chapters", id: "Lima Bab Pengalaman" })}
            </h3>
            <p className="mc-journal-mobile-toc__sub">
              {t({
                en: `${TOTAL_EXPERIENCE_COUNT} Chapters · ${TOTAL_EXPERIENCE_PHOTOS} Field Photos — tap any chapter to jump in.`,
                id: `${TOTAL_EXPERIENCE_COUNT} Bab · ${TOTAL_EXPERIENCE_PHOTOS} Foto Lapangan — ketuk bab untuk membaca.`,
              })}
            </p>
          </div>

          <ol className="mc-journal-toc__list mc-journal-toc__list--mobile">
            {JOURNAL_CHAPTERS.map((ch) => (
              <li key={ch.activity.id} className="mc-journal-toc__item">
                <button
                  type="button"
                  className="mc-journal-toc__btn mc-journal-toc__btn--mobile"
                  tabIndex={isInteractive ? 0 : -1}
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigateTo(ch.stateIndex);
                  }}
                >
                  <span className="mc-journal-toc__num">{ch.chapterNum}</span>
                  <span className="mc-journal-toc__title">{t(ch.activity.title)}</span>
                  <span className="mc-journal-toc__pg">p.{ch.pageLeft}</span>
                </button>
              </li>
            ))}
          </ol>

          <span className="mc-journal-page-num">01–02</span>
        </div>
      );
    }

    const leftWelcome = (
      <div className="mc-journal-welcome">
        <div className="mc-journal-page-eyebrow">
          <ExplorerStamp kind="compass" />
          <span>{t({ en: "EXPLORER'S PREFACE", id: "KATA PENGANTAR" })}</span>
        </div>

        <h3 className="mc-journal-page-title">
          {t({ en: "Welcome to My Field Journal", id: "Selamat Datang di Jurnal Saya" })}
        </h3>

        <p className="mc-journal-page-body">
          {t({
            en: "Hands-on leadership, organizational, and community experiences that build teamwork, communication, and real-world problem solving.",
            id: "Pengalaman kepemimpinan, organisasi, dan pengabdian masyarakat secara langsung yang mengasah kerja sama tim, komunikasi, serta pemecahan masalah nyata.",
          })}
        </p>

        <div className="mc-journal-stats-strip">
          <div className="mc-journal-stat-chip">
            <strong>{String(TOTAL_EXPERIENCE_COUNT).padStart(2, "0")}</strong>
            <span>{t({ en: "Chapters", id: "Bab" })}</span>
          </div>
          <div className="mc-journal-stat-chip">
            <strong>{TOTAL_EXPERIENCE_PHOTOS}</strong>
            <span>{t({ en: "Field Photos", id: "Foto Lapangan" })}</span>
          </div>
        </div>

        <div className="mc-journal-preface-signoff">
          <div className="mc-journal-preface-flora" aria-hidden="true">
            <PixelSprite name="flowerYellow" size={24} />
            <PixelSprite name="flowerRed" size={24} />
            <PixelSprite name="grassTuftSm" size={24} />
          </div>
          <div className="mc-journal-preface-owner">
            <span className="mc-journal-preface-label">
              {t({ en: "KEEPER OF JOURNAL", id: "PEMILIK JURNAL" })}
            </span>
            <strong>{PROFILE_INFO.name}</strong>
          </div>
        </div>
      </div>
    );

    const rightToc = (
      <div className="mc-journal-toc">
        <div className="mc-journal-page-eyebrow">
          <span>{t({ en: "TABLE OF CONTENTS", id: "DAFTAR ISI" })}</span>
        </div>
        <h3 className="mc-journal-toc__heading">
          {t({ en: "Five Adventure Chapters", id: "Lima Bab Pengalaman" })}
        </h3>

        <ol className="mc-journal-toc__list">
          {JOURNAL_CHAPTERS.map((ch) => (
            <li key={ch.activity.id} className="mc-journal-toc__item">
              <button
                type="button"
                className="mc-journal-toc__btn"
                tabIndex={isInteractive ? 0 : -1}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigateTo(ch.stateIndex);
                }}
              >
                <span className="mc-journal-toc__num">{ch.chapterNum}</span>
                <span className="mc-journal-toc__title">{t(ch.activity.title)}</span>
                <span className="mc-journal-toc__dots" aria-hidden="true" />
                <span className="mc-journal-toc__pg">p.{ch.pageLeft}</span>
              </button>
            </li>
          ))}
        </ol>

        <p className="mc-journal-toc__hint">
          {t({
            en: "Select any chapter above or turn the page to begin reading.",
            id: "Pilih salah satu bab di atas atau balik halaman untuk mulai membaca.",
          })}
        </p>
      </div>
    );

    return (
      <div className={`mc-journal-sheet-inner mc-journal-sheet-inner--${side}`}>
        {side === "left" ? leftWelcome : rightToc}
        <span className="mc-journal-page-num">{side === "left" ? "01" : "02"}</span>
      </div>
    );
  }

  /* ---------------- STATES 2..6: FIVE EXPERIENCE CHAPTERS ---------------- */
  if (state >= 2 && state <= 6) {
    const chapter = JOURNAL_CHAPTERS[state - 2];
    const activePhotoIdx = photoMap[chapter.activity.id] ?? 0;

    if (side === "single") {
      return (
        <div className="mc-journal-sheet-inner mc-journal-sheet-inner--single mc-journal-mobile-chapter">
          <div className="mc-journal-chapter__top mc-journal-chapter__top--mobile">
            <span className="mc-journal-chapter__badge">
              {t({
                en: `CHAPTER ${chapter.chapterNum} / 05`,
                id: `BAB ${chapter.chapterNum} / 05`,
              })}
            </span>
            <ExplorerStamp kind={chapter.stampKind} />
          </div>

          <h3 className="mc-journal-chapter__title mc-journal-chapter__title--mobile">
            {t(chapter.activity.title)}
          </h3>

          <p className="mc-journal-chapter__desc mc-journal-chapter__desc--mobile">
            {t(chapter.activity.desc)}
          </p>

          <JournalPhotoGallery
            chapter={chapter}
            mode="mobile"
            activePhotoIdx={activePhotoIdx}
            onSelectPhotoIdx={(idx) => onSelectPhoto?.(chapter.activity.id, idx)}
            onZoomPhoto={onZoomPhoto}
          />

          <span className="mc-journal-page-num">
            {chapter.pageLeft}–{chapter.pageRight}
          </span>
        </div>
      );
    }

    const leftStory = (
      <div className="mc-journal-chapter">
        <div className="mc-journal-chapter__top">
          <span className="mc-journal-chapter__badge">
            {t({
              en: `CHAPTER ${chapter.chapterNum}`,
              id: `BAB ${chapter.chapterNum}`,
            })}
          </span>
          <ExplorerStamp kind={chapter.stampKind} />
        </div>

        <h3 className="mc-journal-chapter__title">{t(chapter.activity.title)}</h3>

        <div className="mc-journal-chapter__rule" aria-hidden="true">
          <span />
          <PixelSprite name={chapter.flowerSprite} size={20} />
          <span />
        </div>

        <p className="mc-journal-chapter__desc">{t(chapter.activity.desc)}</p>

        <div className="mc-journal-chapter__footer">
          <span className="mc-journal-chapter__meta">
            {t({
              en: `${chapter.activity.images.length} documented field photos`,
              id: `${chapter.activity.images.length} foto dokumentasi lapangan`,
            })}
          </span>
          <img
            src={ASSETS.minecraft.fallingLeaves[state - 2]}
            alt=""
            width={26}
            height={20}
            className="mc-journal-chapter__leaf"
            aria-hidden="true"
          />
        </div>
      </div>
    );

    const rightPhotos = (
      <div className="mc-journal-scrapbook">
        <div className="mc-journal-scrapbook__head">
          <span>{t({ en: "FIELD PHOTOGRAPHS", id: "DOKUMENTASI LAPANGAN" })}</span>
          <span className="mc-journal-scrapbook__tip">
            {t({ en: "Click to zoom", id: "Klik untuk perbesar" })}
          </span>
        </div>
        <JournalPhotoGallery
          chapter={chapter}
          mode="desktop"
          activePhotoIdx={activePhotoIdx}
          onSelectPhotoIdx={(idx) => onSelectPhoto?.(chapter.activity.id, idx)}
          onZoomPhoto={onZoomPhoto}
        />
      </div>
    );

    return (
      <div className={`mc-journal-sheet-inner mc-journal-sheet-inner--${side}`}>
        {side === "left" ? leftStory : rightPhotos}
        <span className="mc-journal-page-num">
          {side === "left" ? chapter.pageLeft : chapter.pageRight}
        </span>
      </div>
    );
  }

  /* ---------------- STATE 7: CLOSING MESSAGE / BACK COVER ---------------- */
  if (side === "single") {
    return (
      <div className="mc-journal-sheet-inner mc-journal-sheet-inner--single mc-journal-mobile-closing">
        <div className="mc-journal-page-eyebrow">
          <ExplorerStamp kind="compass" />
          <span>{t({ en: "END OF VOLUME I", id: "AKHIR JILID I" })}</span>
        </div>

        <h3 className="mc-journal-page-title">
          {t({ en: "The Journey Continues", id: "Perjalanan Masih Berlanjut" })}
        </h3>

        <blockquote className="mc-journal-closing__quote mc-journal-closing__quote--mobile">
          {t({
            en: "“Every experience is another chapter in my journey. There are still many worlds to explore and stories waiting to be written.”",
            id: "“Setiap pengalaman adalah bab baru dalam perjalanan saya. Masih banyak dunia untuk dijelajahi dan cerita yang menunggu untuk ditulis.”",
          })}
        </blockquote>

        <div className="mc-journal-mobile-seal">
          <svg
            viewBox="0 0 120 120"
            width="52"
            height="52"
            className="mc-journal-backcover__compass"
            aria-hidden="true"
          >
            <rect x="14" y="14" width="92" height="92" rx="14" fill="none" stroke="currentColor" strokeWidth="3.5" strokeDasharray="6 4" />
            <circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <polygon points="60,22 68,52 60,60 52,52" fill="#e5b84b" />
            <polygon points="60,98 68,68 60,60 52,68" fill="#8b6239" />
            <polygon points="98,60 68,68 60,60 68,52" fill="#c9963e" />
            <polygon points="22,60 52,68 60,60 52,52" fill="#c9963e" />
            <circle cx="60" cy="60" r="5" fill="#fff3d1" />
          </svg>
          <div className="mc-journal-mobile-seal__text">
            <strong>{PROFILE_INFO.name}</strong>
            <span>{t({ en: "EXPLORER'S JOURNAL · VOL. I", id: "JURNAL PETUALANGAN · JILID I" })}</span>
          </div>
        </div>

        <div className="mc-journal-closing__actions mc-journal-closing__actions--mobile">
          <button
            type="button"
            className="mc-journal-action-btn mc-journal-action-btn--primary"
            tabIndex={isInteractive ? 0 : -1}
            onClick={(e) => {
              e.stopPropagation();
              onNavigateTo(0);
            }}
          >
            {t({ en: "Close to Front Cover", id: "Tutup ke Sampul Depan" })}
          </button>
          <button
            type="button"
            className="mc-journal-action-btn"
            tabIndex={isInteractive ? 0 : -1}
            onClick={(e) => {
              e.stopPropagation();
              onNavigateTo(1);
            }}
          >
            {t({ en: "Contents", id: "Daftar Isi" })}
          </button>
        </div>

        <span className="mc-journal-page-num">13</span>
      </div>
    );
  }

  const leftClosing = (
    <div className="mc-journal-closing">
      <div className="mc-journal-page-eyebrow">
        <ExplorerStamp kind="compass" />
        <span>{t({ en: "END OF VOLUME I", id: "AKHIR JILID I" })}</span>
      </div>

      <h3 className="mc-journal-page-title">
        {t({ en: "The Journey Continues", id: "Perjalanan Masih Berlanjut" })}
      </h3>

      <blockquote className="mc-journal-closing__quote">
        {t({
          en: "“Every experience is another chapter in my journey. There are still many worlds to explore and stories waiting to be written.”",
          id: "“Setiap pengalaman adalah bab baru dalam perjalanan saya. Masih banyak dunia untuk dijelajahi dan cerita yang menunggu untuk ditulis.”",
        })}
      </blockquote>

      <div className="mc-journal-closing__actions">
        <button
          type="button"
          className="mc-journal-action-btn mc-journal-action-btn--primary"
          tabIndex={isInteractive ? 0 : -1}
          onClick={(e) => {
            e.stopPropagation();
            onNavigateTo(0);
          }}
        >
          {t({ en: "Close to Front Cover", id: "Tutup ke Sampul Depan" })}
        </button>
        <button
          type="button"
          className="mc-journal-action-btn"
          tabIndex={isInteractive ? 0 : -1}
          onClick={(e) => {
            e.stopPropagation();
            onNavigateTo(1);
          }}
        >
          {t({ en: "Back to Contents", id: "Ke Daftar Isi" })}
        </button>
      </div>
    </div>
  );

  const rightBackBoard = (
    <div className="mc-journal-backcover">
      <div className="mc-journal-backcover__frame">
        <svg
          viewBox="0 0 120 120"
          width="92"
          height="92"
          className="mc-journal-backcover__compass"
          aria-hidden="true"
        >
          <rect x="14" y="14" width="92" height="92" rx="14" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <polygon points="60,20 68,52 60,60 52,52" fill="#e5b84b" />
          <polygon points="60,100 68,68 60,60 52,68" fill="#8b6239" />
          <polygon points="100,60 68,68 60,60 68,52" fill="#c9963e" />
          <polygon points="20,60 52,68 60,60 52,52" fill="#c9963e" />
          <circle cx="60" cy="60" r="5" fill="#fff3d1" />
        </svg>
        <span className="mc-journal-backcover__brand">{PROFILE_INFO.name}</span>
        <span className="mc-journal-backcover__note">
          {t({ en: "EXPLORER'S JOURNAL · VOL. I", id: "JURNAL PETUALANGAN · JILID I" })}
        </span>
        <div className="mc-journal-backcover__flora" aria-hidden="true">
          <PixelSprite name="flowerBlue" size={24} />
          <PixelSprite name="sapling" size={26} />
          <PixelSprite name="flowerYellow" size={24} />
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={`mc-journal-sheet-inner mc-journal-sheet-inner--${side}${
        side === "right" ? " is-backcover" : ""
      }`}
    >
      {side === "left" ? leftClosing : rightBackBoard}
      {side === "left" && <span className="mc-journal-page-num">13</span>}
    </div>
  );
}
