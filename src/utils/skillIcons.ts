import { ASSETS } from "../config/assets";

export type SkillVisualMeta = {
  iconSrc: string;
  accent: string;
  /** True if official brand logo (Devicon / Simple Icons); false for GeoJSON geospatial icon fallback */
  isOfficialBrand: boolean;
};

/**
 * Exact mapping from existing SKILL_GROUPS item names in src/data/portfolio.ts
 * to official brand SVGs (18 Devicon + Simple Icons) and geospatial fallback (GeoJSON).
 */
export const SKILL_VISUAL_MAP: Record<string, SkillVisualMeta> = {
  JavaScript: { iconSrc: ASSETS.techIcons.javascript, accent: "#E5B80B", isOfficialBrand: true },
  TypeScript: { iconSrc: ASSETS.techIcons.typescript, accent: "#3178C6", isOfficialBrand: true },
  Python: { iconSrc: ASSETS.techIcons.python, accent: "#3776AB", isOfficialBrand: true },
  Java: { iconSrc: ASSETS.techIcons.java, accent: "#E76F00", isOfficialBrand: true },
  PHP: { iconSrc: ASSETS.techIcons.php, accent: "#777BB4", isOfficialBrand: true },
  "C / C++": { iconSrc: ASSETS.techIcons.cplusplus, accent: "#00599C", isOfficialBrand: true },
  "Laravel 11": { iconSrc: ASSETS.techIcons.laravel, accent: "#FF2D20", isOfficialBrand: true },
  Flask: { iconSrc: ASSETS.techIcons.flask, accent: "#3B4A54", isOfficialBrand: true },
  React: { iconSrc: ASSETS.techIcons.react, accent: "#087EA4", isOfficialBrand: true },
  "Tailwind CSS": { iconSrc: ASSETS.techIcons.tailwindcss, accent: "#06B6D4", isOfficialBrand: true },
  Bootstrap: { iconSrc: ASSETS.techIcons.bootstrap, accent: "#7952B3", isOfficialBrand: true },
  "Leaflet.js": { iconSrc: ASSETS.techIcons.leaflet, accent: "#199900", isOfficialBrand: true },
  Git: { iconSrc: ASSETS.techIcons.git, accent: "#F05032", isOfficialBrand: true },
  Figma: { iconSrc: ASSETS.techIcons.figma, accent: "#A259FF", isOfficialBrand: true },
  "Cisco Packet Tracer": { iconSrc: ASSETS.techIcons.cisco, accent: "#049FD9", isOfficialBrand: true },
  HTML5: { iconSrc: ASSETS.techIcons.html5, accent: "#E34F26", isOfficialBrand: true },
  CSS3: { iconSrc: ASSETS.techIcons.css3, accent: "#1572B6", isOfficialBrand: true },
  MySQL: { iconSrc: ASSETS.techIcons.mysql, accent: "#00758F", isOfficialBrand: true },
  GeoJSON: { iconSrc: ASSETS.techIcons.geojson, accent: "#2E7D4F", isOfficialBrand: false },
};
