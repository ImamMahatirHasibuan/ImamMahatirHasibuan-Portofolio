import { ASSETS } from "../config/assets";
import { useLanguage } from "../context/LanguageContext";
import { PROFILE_INFO } from "../data/portfolio";
import MinecraftCornerDecoration from "./MinecraftCornerDecoration";
import MinecraftSectionEnvironment from "./MinecraftSectionEnvironment";
import VoxelBrandMark from "./VoxelBrandMark";

type ContactItem = {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: JSX.Element;
};

const CONTACT_ITEMS: ContactItem[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@ImamMahatirHasibuan",
    href: PROFILE_INFO.contacts.github,
    icon: <img src={ASSETS.icons.github} alt="" width={22} height={22} aria-hidden="true" />,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Imam Mahatir Hasibuan",
    href: PROFILE_INFO.contacts.linkedin,
    icon: <img src={ASSETS.icons.linkedin} alt="" width={22} height={22} aria-hidden="true" />,
  },
  {
    id: "email",
    label: "Email",
    handle: PROFILE_INFO.email,
    href: PROFILE_INFO.contacts.email,
    icon: <img src={ASSETS.icons.email} alt="" width={22} height={22} aria-hidden="true" />,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: "+62 895-1373-0840",
    href: PROFILE_INFO.contacts.whatsapp,
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@imamahatir",
    href: PROFILE_INFO.contacts.instagram,
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function ContactSection() {
  const { t } = useLanguage();

  return (
    <>
      {/* CONTACT — Clean cream background (minimalist until dedicated bg asset is added) */}
      <section id="contact" className="mc-section mc-section--plain">
        <MinecraftSectionEnvironment section="contact" />
        <div className="mc-container mc-section__content">
          <div className="mc-section__head">
            <span className="mc-tag">{t({ en: "GET IN TOUCH", id: "HUBUNGI SAYA" })}</span>
            <h2 className="mc-section__title">
              {t({
                en: "Let's Build Something Meaningful",
                id: "Mari Bangun Sesuatu yang Bermakna",
              })}
            </h2>
            <p className="mc-section__sub">
              {t({
                en: "Open for software engineering internships, collaborative web projects, and technical discussions.",
                id: "Terbuka untuk kesempatan magang software engineering, kolaborasi proyek web, maupun diskusi teknis.",
              })}
            </p>
          </div>

          <div className="mc-contact-grid">
            {CONTACT_ITEMS.map((item, index) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mc-contact-card mc-has-corners"
              >
                {index === 0 && (
                  <MinecraftCornerDecoration
                    src={ASSETS.minecraft.fallingLeaves[3]}
                    position="top-left"
                    size={22}
                    tabletSize={18}
                    mobileSize={16}
                    offsetX={-8}
                    offsetY={-9}
                  />
                )}
                {index === CONTACT_ITEMS.length - 1 && (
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
                <span className="mc-contact-card__icon">{item.icon}</span>
                <span className="mc-contact-card__meta">
                  <strong>{item.label}</strong>
                  <span>{item.handle}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="mc-footer">
        <div className="mc-footer__terrain" aria-hidden="true" />
        <div className="mc-container mc-footer__inner">
          <div className="mc-footer__brand">
            <VoxelBrandMark size={22} className="mc-footer__block" />
            <span>
              © {new Date().getFullYear()} {PROFILE_INFO.name}
            </span>
          </div>

          <a href="#top" className="mc-footer__top">
            {t({ en: "Back to top ↑", id: "Kembali ke atas ↑" })}
          </a>
        </div>
      </footer>
    </>
  );
}
