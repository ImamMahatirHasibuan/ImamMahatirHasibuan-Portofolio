import { useLanguage } from "../context/LanguageContext";
import MinecraftSectionEnvironment from "./MinecraftSectionEnvironment";
import PixelSprite from "./PixelSprite";
import SectionDecoration from "./SectionDecoration";
import ExplorerJournal from "./journal/ExplorerJournal";

export default function ActivitiesSection() {
  const { t } = useLanguage();

  return (
    /* EXPERIENCE — Preserve id="activities" for Navbar & MinecraftClimbingRoute */
    <section id="activities" className="mc-section mc-section--activities">
      <SectionDecoration section="activities" />
      <MinecraftSectionEnvironment section="activities" />

      <div className="mc-container mc-section__content">
        <div className="mc-section__head mc-section__head--right mc-section__head--hero-band">
          <div className="mc-activities-tag-row">
            <PixelSprite name="flowerYellow" size={20} className="mc-flower-sway" />
            <PixelSprite name="flowerRed" size={22} className="mc-flower-sway mc-flower-sway--alt" />
            <span className="mc-tag">
              {t({ en: "LEADERSHIP & IMPACT", id: "KEPEMIMPINAN & KONTRIBUSI" })}
            </span>
          </div>
          <h2 className="mc-section__title">
            {t({ en: "Experience", id: "Pengalaman" })}
          </h2>
          <p className="mc-section__sub">
            {t({
              en: "Hands-on leadership, organizational, and community experiences that build teamwork, communication, and real-world problem solving.",
              id: "Pengalaman kepemimpinan, organisasi, dan pengabdian masyarakat secara langsung yang mengasah kerja sama tim, komunikasi, serta pemecahan masalah nyata.",
            })}
          </p>
        </div>

        {/* Interactive 3D Minecraft Explorer's Journal */}
        <ExplorerJournal />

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
