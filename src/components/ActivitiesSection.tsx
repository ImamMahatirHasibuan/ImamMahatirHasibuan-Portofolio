import { useState } from "react";
import { ASSETS } from "../config/assets";
import { useLanguage } from "../context/LanguageContext";
import { ACTIVITIES, type ActivityItem } from "../data/portfolio";
import AssetImage from "./AssetImage";
import MinecraftCornerDecoration from "./MinecraftCornerDecoration";
import PixelSprite, { type PixelSpriteName } from "./PixelSprite";
import SectionDecoration from "./SectionDecoration";

const CARD_FLOWERS: readonly PixelSpriteName[] = [
  "flowerRed",
  "flowerYellow",
  "flowerWhite",
  "flowerBlue",
  "grassFlower",
];

function ActivityCard({
  activity,
  flower,
  index,
}: {
  activity: ActivityItem;
  flower: PixelSpriteName;
  index: number;
}) {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);
  const total = activity.images.length;

  return (
    <article className="mc-card mc-activity-card mc-has-corners">
      {index === 0 && (
        <MinecraftCornerDecoration
          src={ASSETS.minecraft.fallingLeaves[0]}
          position="top-left"
          size={26}
          tabletSize={22}
          mobileSize={18}
          offsetX={-9}
          offsetY={-10}
        />
      )}
      {index === 3 && (
        <MinecraftCornerDecoration
          src={ASSETS.minecraft.fallingLeaves[2]}
          position="top-right"
          size={26}
          tabletSize={22}
          mobileSize={18}
          offsetX={-9}
          offsetY={-10}
          hideOnMobile
        />
      )}
      {index === 4 && (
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
      <div className="mc-gallery">
        <AssetImage
          src={activity.images[idx]}
          alt={`${t(activity.title)} (${idx + 1}/${total})`}
          fallback={t(activity.title)}
          aspect="16/10"
        />
        {total > 1 && (
          <div className="mc-gallery__controls">
            <button
              type="button"
              className="mc-gallery__btn"
              aria-label={t({ en: "Previous photo", id: "Foto sebelumnya" })}
              onClick={() => setIdx((prev) => (prev - 1 + total) % total)}
            >
              ‹
            </button>
            <div className="mc-gallery__dots" aria-hidden="true">
              {activity.images.map((img, i) => (
                <span key={img} className={`mc-gallery__dot${i === idx ? " is-active" : ""}`} />
              ))}
            </div>
            <button
              type="button"
              className="mc-gallery__btn"
              aria-label={t({ en: "Next photo", id: "Foto berikutnya" })}
              onClick={() => setIdx((prev) => (prev + 1) % total)}
            >
              ›
            </button>
          </div>
        )}
      </div>

      <div className="mc-card__body">
        <div className="mc-activity-card__head">
          <h3 className="mc-card__title mc-activity-card__title">{t(activity.title)}</h3>
          <PixelSprite name={flower} size={22} className="mc-activity-card__flower" />
        </div>
        <p className="mc-card__desc mc-activity-card__desc">{t(activity.desc)}</p>
      </div>
    </article>
  );
}

export default function ActivitiesSection() {
  const { t } = useLanguage();

  return (
    /* ACTIVITIES — Zigzag LEFT decoration: hero-campus-activities.png (mirrored) */
    <section id="activities" className="mc-section mc-section--activities">
      <SectionDecoration section="activities" />

      <div className="mc-container mc-section__content">
        <div className="mc-section__head mc-section__head--right mc-section__head--hero-band">
          <div className="mc-activities-tag-row">
            <PixelSprite name="flowerYellow" size={20} className="mc-flower-sway" />
            <PixelSprite name="flowerRed" size={22} className="mc-flower-sway mc-flower-sway--alt" />
            <span className="mc-tag">
              {t({ en: "LEADERSHIP & COMMUNITY", id: "KEPEMIMPINAN & KOMUNITAS" })}
            </span>
          </div>
          <h2 className="mc-section__title">
            {t({ en: "Campus Activities", id: "Aktivitas Kampus" })}
          </h2>
          <p className="mc-section__sub">
            {t({
              en: "Team coordination, environmental volunteering, and community character-building initiatives alongside university studies.",
              id: "Koordinasi tim, kegiatan sukarela lingkungan, dan inisiatif pembangunan karakter masyarakat di luar perkuliahan.",
            })}
          </p>
        </div>

        <div className="mc-activities-grid">
          {ACTIVITIES.map((activity, index) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              flower={CARD_FLOWERS[index % CARD_FLOWERS.length]}
              index={index}
            />
          ))}
        </div>

        {/* Decorative Minecraft wildflower meadow accent */}
        <div className="mc-activities-meadow" aria-hidden="true">
          <PixelSprite name="grassTuftSm" size={34} className="mc-meadow__item" />
          <PixelSprite name="flowerRed" size={38} className="mc-meadow__item mc-flower-sway" />
          <PixelSprite name="flowerWhite" size={34} className="mc-meadow__item mc-flower-sway mc-flower-sway--alt" />
          <PixelSprite name="grassTuftLg" size={42} className="mc-meadow__item" />
          <PixelSprite name="flowerYellow" size={36} className="mc-meadow__item mc-flower-sway" />
          <PixelSprite name="flowerBlue" size={38} className="mc-meadow__item mc-flower-sway mc-flower-sway--alt" />
          <PixelSprite name="grassFlower" size={34} className="mc-meadow__item" />
        </div>
      </div>
    </section>
  );
}
