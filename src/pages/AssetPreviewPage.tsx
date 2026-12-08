import AssetImage from "../components/AssetImage";
import { ASSETS } from "../config/assets";

type AssetItem = {
  label: string;
  src: string;
  aspect?: string;
  fit?: "cover" | "contain";
  eager?: boolean;
};

const SECTIONS: { title: string; items: AssetItem[] }[] = [
  {
    title: "Hero",
    items: [
      { label: "hero-gif.gif", src: ASSETS.hero.animation, aspect: "16/9", eager: true },
      { label: "hero-poster.png", src: ASSETS.hero.poster, aspect: "16/9", eager: true },
      { label: "hero-landscape.png", src: ASSETS.hero.landscape, aspect: "16/10", eager: true },
      { label: "hero-background.png", src: ASSETS.hero.background, aspect: "16/10", eager: true },
      { label: "minecraft-clouds.png", src: ASSETS.hero.clouds, aspect: "16/9", fit: "contain" },
      { label: "minecraft-clouds - Copy.png", src: ASSETS.hero.cloudsAlt1, aspect: "3/2", fit: "contain" },
      { label: "minecraft-clouds - Copy - Copy.png", src: ASSETS.hero.cloudsAlt2, aspect: "2/1", fit: "contain" },
      { label: "minecraft-trees.png", src: ASSETS.hero.trees, aspect: "16/10", fit: "contain" },
      { label: "hero-campus-activities.png", src: ASSETS.hero.campusActivities, aspect: "16/9", fit: "contain" },
      { label: "hero-project.jpg", src: ASSETS.hero.projects, aspect: "16/9", fit: "contain" },
      { label: "hero-certificates.jpg", src: ASSETS.hero.certificates, aspect: "16/10", fit: "contain" },
    ],
  },
  {
    title: "Minecraft",
    items: [
      { label: "grass-block.png", src: ASSETS.minecraft.grass, aspect: "1/1", fit: "contain" },
      { label: "dirt-block.png", src: ASSETS.minecraft.dirt, aspect: "1/1", fit: "contain" },
      { label: "pixel-decoration.png", src: ASSETS.minecraft.decoration, aspect: "1/1", fit: "contain" },
      ...ASSETS.minecraft.fallingLeaves.map((src, i) => ({
        label: `falling-nature-${String(i + 1).padStart(2, "0")}`,
        src,
        aspect: "1/1",
        fit: "contain" as const,
      })),
      { label: "ladder-vertical.png", src: ASSETS.minecraft.ladder.vertical, aspect: "3/4", fit: "contain" },
      { label: "ladder-horizontal.png", src: ASSETS.minecraft.ladder.horizontal, aspect: "16/6", fit: "contain" },
      { label: "ladder-turn-left.png", src: ASSETS.minecraft.ladder.turnLeft, aspect: "1/1", fit: "contain" },
      { label: "ladder-turn-right.png", src: ASSETS.minecraft.ladder.turnRight, aspect: "1/1", fit: "contain" },
      { label: "ladder-climber-character.png", src: ASSETS.minecraft.ladder.character, aspect: "2/3", fit: "contain" },
      { label: "start-heaven.png", src: ASSETS.minecraft.ladder.startHeaven, aspect: "2/1", fit: "contain" },
      { label: "finish-hell.png", src: ASSETS.minecraft.ladder.finishHell, aspect: "2/1", fit: "contain" },
      { label: "cursor-default-mirrored.png", src: ASSETS.minecraft.cursors.default, aspect: "1/1", fit: "contain" },
      { label: "cursor-pointer.png", src: ASSETS.minecraft.cursors.pointer, aspect: "1/1", fit: "contain" },
      { label: "cursor-grab.png", src: ASSETS.minecraft.cursors.grab, aspect: "1/1", fit: "contain" },
      { label: "cursor-grabbing.png", src: ASSETS.minecraft.cursors.grabbing, aspect: "1/1", fit: "contain" },
    ],
  },
  {
    title: "Lanyard & Profile",
    items: [
      { label: "lanyard-strap.png", src: ASSETS.lanyard.strap, aspect: "1/1", fit: "contain" },
      { label: "lanyard-clip.png", src: ASSETS.lanyard.clip, aspect: "4/5", fit: "contain" },
      { label: "lanyard-connector.png", src: ASSETS.lanyard.connector, aspect: "10/3", fit: "contain" },
      { label: "id-card-frame.png", src: ASSETS.lanyard.frame, aspect: "23/36", fit: "contain" },
      { label: "lanyard profile", src: ASSETS.lanyard.profile, aspect: "1/1" },
      { label: "profile photo", src: ASSETS.profile.photo, aspect: "1/1" },
      { label: "profile photo (minecraft)", src: ASSETS.profile.minecraft, aspect: "1/1" },
    ],
  },
  {
    title: "Icons",
    items: [
      { label: "github.svg", src: ASSETS.icons.github, aspect: "1/1", fit: "contain" },
      { label: "linkedin.svg", src: ASSETS.icons.linkedin, aspect: "1/1", fit: "contain" },
      { label: "email.svg", src: ASSETS.icons.email, aspect: "1/1", fit: "contain" },
      ...Object.entries(ASSETS.techIcons).map(([key, src]) => ({
        label: `${key}.svg`,
        src,
        aspect: "1/1",
        fit: "contain" as const,
      })),
    ],
  },
  {
    title: "Projects (10)",
    items: ASSETS.projects.map((src, i) => ({
      label: `project-${String(i + 1).padStart(2, "0")}`,
      src,
      aspect: "16/10",
    })),
  },
  {
    title: "Certificates (9)",
    items: ASSETS.certificates.map((src, i) => ({
      label: `certificate-${String(i + 1).padStart(2, "0")}`,
      src,
      aspect: "4/3",
      fit: "contain" as const,
    })),
  },
  {
    title: "Activities (10)",
    items: ASSETS.activities.map((src, i) => ({
      label: `activity-${String(i + 1).padStart(2, "0")}`,
      src,
      aspect: "16/10",
    })),
  },
];

type Props = {
  onNavigate: (path: string) => void;
};

export default function AssetPreviewPage({ onNavigate }: Props) {
  return (
    <main style={{ maxWidth: 1120, margin: "0 auto", padding: "32px 20px", fontFamily: "Plus Jakarta Sans, system-ui, sans-serif" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 16 }}>
        <div>
          <span style={{ fontFamily: "Silkscreen, monospace", fontSize: 11, color: "#5a9336", letterSpacing: 1 }}>
            DEV-ONLY ROUTE · /asset-preview
          </span>
          <h1 style={{ margin: "4px 0 0", color: "#3d2614" }}>WebPorto Asset System</h1>
        </div>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
          className="mc-btn mc-btn--secondary"
        >
          ← Back to Portfolio
        </a>
      </div>

      <p style={{ margin: "0 0 28px", color: "#6a5543" }}>
        Katalog {SECTIONS.reduce((total, section) => total + section.items.length, 0)} slot asset dari{" "}
        <code>src/config/assets.ts</code>. File yang sudah ada tampil langsung; slot kosong
        menampilkan placeholder bertema secara otomatis.
      </p>

      {SECTIONS.map((section) => (
        <section key={section.title} style={{ marginBottom: 36 }}>
          <h2 style={{ margin: "0 0 14px", fontSize: 18, color: "#4a2f19" }}>{section.title}</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 16,
            }}
          >
            {section.items.map((item) => (
              <figure key={item.src} style={{ margin: 0 }}>
                <AssetImage
                  src={item.src}
                  alt={item.label}
                  fallback={item.label}
                  aspect={item.aspect}
                  fit={item.fit}
                  eager={item.eager}
                />
                <figcaption style={{ marginTop: 6, fontSize: 12, color: "#6a5543", wordBreak: "break-all" }}>
                  <code>{item.src}</code>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
