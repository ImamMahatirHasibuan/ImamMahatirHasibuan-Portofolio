import { ASSETS } from "../../config/assets";
import { useLanguage } from "../../context/LanguageContext";
import { PROFILE_INFO } from "../../data/portfolio";

type Props = {
  isClosed: boolean;
  isAnimating: boolean;
  onOpen: () => void;
};

/**
 * Physical Front Cover artwork + embossed HTML bilingual typography.
 * Permanently mounted on the front face of the Book Shell's FrontCoverLeaf
 * so the cover image and title rotate together in 3D without ever unmounting.
 */
export default function JournalCover({ isClosed, isAnimating, onOpen }: Props) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      className={`mc-journal-cover-surface${isClosed ? " is-closed" : " is-opened"}`}
      onClick={() => {
        if (isClosed && !isAnimating) onOpen();
      }}
      disabled={!isClosed || isAnimating}
      tabIndex={isClosed ? 0 : -1}
      aria-label={t({
        en: "Open Explorer's Journal",
        id: "Buka Jurnal Petualangan",
      })}
    >
      <img
        src={ASSETS.experience.journalCoverFront}
        alt={t({
          en: "Minecraft Explorer's Journal front cover",
          id: "Sampul depan Jurnal Petualangan Minecraft",
        })}
        width={1086}
        height={1448}
        loading="eager"
        decoding="sync"
        className="mc-journal-cover-img"
      />

      {/* Embossed dynamic HTML typography centered strictly inside the dark-oak panel */}
      <div className="mc-journal-cover-text">
        <span className="mc-journal-cover-kicker">
          {t({ en: "FIELD VOLUME I", id: "JILID LAPANGAN I" })}
        </span>
        <h3 className="mc-journal-cover-title">
          {t({
            en: "EXPLORER'S JOURNAL",
            id: "JURNAL PETUALANGAN",
          })}
        </h3>
        <span className="mc-journal-cover-rule" aria-hidden="true" />
        <p className="mc-journal-cover-sub">
          {t({
            en: "A COLLECTION OF MY EXPERIENCES",
            id: "KUMPULAN PENGALAMAN DAN PERJALANAN",
          })}
        </p>
        <span className="mc-journal-cover-author">{PROFILE_INFO.name}</span>
      </div>
    </button>
  );
}
