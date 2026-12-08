import { useLanguage } from "../../context/LanguageContext";
import {
  getStateLabel,
  JOURNAL_MAX_STATE,
  JOURNAL_MIN_STATE,
  type JournalStateIndex,
} from "./journalData";

type Props = {
  state: JournalStateIndex;
  isAnimating: boolean;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (target: JournalStateIndex) => void;
};

const TOTAL_STATES = JOURNAL_MAX_STATE - JOURNAL_MIN_STATE + 1;

/**
 * Single constant-height navigation system docked directly beneath the journal.
 * - Closed state (0): Renders one primary "Open Explorer's Journal" CTA inside the
 *   same reserved height (--journal-nav-h) so opening/closing causes 0px layout shift.
 * - Open states (1..7): One semantic DOM structure styled via CSS Grid as a
 *   48px single-row editorial rail on desktop (>= 768px) and a 96px two-row compact
 *   dock on mobile (<= 767px).
 */
export default function JournalNavigation({
  state,
  isAnimating,
  onPrev,
  onNext,
  onGoTo,
}: Props) {
  const { t } = useLanguage();
  const isClosed = state === 0;
  const isContentsActive = state === 1;
  const isPrevDisabled = state <= 1 || isAnimating;
  const isNextDisabled = state >= JOURNAL_MAX_STATE || isAnimating;

  const displayPage = Math.min(TOTAL_STATES, Math.max(1, state - JOURNAL_MIN_STATE + 1));
  const progressPercent = Math.min(100, Math.max(0, (displayPage / TOTAL_STATES) * 100));
  const pageLabel = `${String(displayPage).padStart(2, "0")} / ${String(TOTAL_STATES).padStart(2, "0")}`;

  const currentStageLabel = t(getStateLabel(state));
  const progressValueText = t({
    en: `Page ${displayPage} of ${TOTAL_STATES} — ${currentStageLabel}`,
    id: `Halaman ${displayPage} dari ${TOTAL_STATES} — ${currentStageLabel}`,
  });

  const handleContentsClick = () => {
    if (isAnimating || isContentsActive) return;
    onGoTo(1);
  };

  return (
    <nav
      className={`mc-journal-nav${isClosed ? " is-closed" : " is-open"}`}
      aria-label={t({ en: "Journal page navigation", id: "Navigasi halaman jurnal" })}
    >
      {isClosed ? (
        <div className="mc-journal-nav__bar mc-journal-nav__bar--closed">
          <button
            type="button"
            className="mc-journal-open-cta"
            disabled={isAnimating}
            onClick={() => onGoTo(1)}
          >
            <span className="mc-journal-open-cta__dot" aria-hidden="true" />
            <span>
              {t({
                en: "Open Explorer's Journal",
                id: "Buka Jurnal Petualangan",
              })}
            </span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      ) : (
        <div className="mc-journal-nav__rail">
          {/* 1. Previous */}
          <button
            type="button"
            className="mc-jnav__control mc-jnav__prev"
            onClick={onPrev}
            disabled={isPrevDisabled}
            aria-label={t({ en: "Previous page", id: "Halaman sebelumnya" })}
          >
            <svg
              className="mc-jnav__icon mc-jnav__icon--chevron"
              viewBox="0 0 16 16"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 3.5 5.5 8 10 12.5" />
            </svg>
            <span className="mc-jnav__label mc-jnav__label--dir">
              {t({ en: "Prev", id: "Kembali" })}
            </span>
          </button>

          {/* 2. Contents */}
          <button
            type="button"
            className={`mc-jnav__control mc-jnav__contents${isContentsActive ? " is-active" : ""}`}
            disabled={isAnimating}
            aria-current={isContentsActive ? "page" : undefined}
            aria-label={t({ en: "Table of Contents", id: "Daftar Isi" })}
            onClick={handleContentsClick}
          >
            <svg
              className="mc-jnav__icon mc-jnav__icon--book"
              viewBox="0 0 20 20"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 5.2C8.4 4 6.1 3.6 3.5 4v11.2c2.6-.4 4.9 0 6.5 1.2 1.6-1.2 3.9-1.6 6.5-1.2V4c-2.6-.4-4.9 0-6.5 1.2Z" />
              <path d="M10 5.2v11.2" />
            </svg>
            <span className="mc-jnav__label">
              {t({ en: "Contents", id: "Daftar Isi" })}
            </span>
          </button>

          {/* 3. Page Number & Progress Indicator */}
          <div className="mc-jnav__progress">
            <span className="mc-jnav__counter" aria-live="polite" aria-atomic="true">
              {pageLabel}
            </span>
            <div
              className="mc-jnav__track"
              role="progressbar"
              aria-label={t({ en: "Journal reading progress", id: "Progres membaca jurnal" })}
              aria-valuemin={1}
              aria-valuemax={TOTAL_STATES}
              aria-valuenow={displayPage}
              aria-valuetext={progressValueText}
            >
              <span
                className="mc-jnav__fill"
                style={{ width: `${progressPercent}%` }}
                aria-hidden="true"
              />
              <span
                className="mc-jnav__marker"
                style={{ left: `${progressPercent}%` }}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* 4. Close */}
          <button
            type="button"
            className="mc-jnav__control mc-jnav__close"
            disabled={isAnimating}
            onClick={() => onGoTo(0)}
            aria-label={t({ en: "Close Journal", id: "Tutup Jurnal" })}
          >
            <span className="mc-jnav__label">
              {t({ en: "Close", id: "Tutup" })}
            </span>
            <svg
              className="mc-jnav__icon mc-jnav__icon--close"
              viewBox="0 0 16 16"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 4l8 8M12 4 4 12" />
            </svg>
          </button>

          {/* 5. Next */}
          <button
            type="button"
            className="mc-jnav__control mc-jnav__next"
            onClick={onNext}
            disabled={isNextDisabled}
            aria-label={t({ en: "Next page", id: "Halaman berikutnya" })}
          >
            <span className="mc-jnav__label mc-jnav__label--dir">
              {t({ en: "Next", id: "Lanjut" })}
            </span>
            <svg
              className="mc-jnav__icon mc-jnav__icon--chevron"
              viewBox="0 0 16 16"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 3.5 10.5 8 6 12.5" />
            </svg>
          </button>
        </div>
      )}
    </nav>
  );
}
