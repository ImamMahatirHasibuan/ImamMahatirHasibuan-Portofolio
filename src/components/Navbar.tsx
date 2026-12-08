import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { PROFILE_INFO } from "../data/portfolio";
import VoxelBrandMark from "./VoxelBrandMark";

type Props = {
  onNavigate?: (path: string) => void;
};

const NAV_ITEMS = [
  { href: "#about", label: { en: "About", id: "Tentang" } },
  { href: "#education", label: { en: "Education", id: "Pendidikan" } },
  { href: "#skills", label: { en: "Skills", id: "Keahlian" } },
  { href: "#activities", label: { en: "Experience", id: "Pengalaman" } },
  { href: "#projects", label: { en: "Projects", id: "Proyek" } },
  { href: "#certificates", label: { en: "Certificates", id: "Sertifikat" } },
  { href: "#contact", label: { en: "Contact", id: "Kontak" } },
] as const;

export default function Navbar({ onNavigate }: Props) {
  const { lang, toggleLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className="mc-nav">
      <div className="mc-container mc-nav__inner">
        <a href="#top" className="mc-nav__brand" onClick={handleLinkClick}>
          <VoxelBrandMark size={28} className="mc-nav__block" />
          <span className="mc-nav__title">{PROFILE_INFO.brandName}</span>
        </a>

        <nav className={`mc-nav__links${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="mc-nav__link" onClick={handleLinkClick}>
              {t(item.label)}
            </a>
          ))}

          {import.meta.env.DEV && onNavigate && (
            <a
              href="/asset-preview"
              className="mc-nav__dev-link"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                onNavigate("/asset-preview");
              }}
            >
              Assets
            </a>
          )}
        </nav>

        <div className="mc-nav__actions">
          <button
            type="button"
            className="mc-lang-btn"
            onClick={toggleLang}
            aria-label={t({ en: "Switch to Bahasa Indonesia", id: "Ganti ke Bahasa Inggris" })}
          >
            <span className={lang === "en" ? "is-active" : ""}>EN</span>
            <span className="mc-lang-sep">/</span>
            <span className={lang === "id" ? "is-active" : ""}>ID</span>
          </button>

          <button
            type="button"
            className="mc-burger"
            aria-expanded={menuOpen}
            aria-label={t({ en: "Toggle menu", id: "Buka menu navigasi" })}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
