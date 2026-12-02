import { useCallback, useEffect, useRef, useState } from "react";
import { animated, to, useSpring } from "@react-spring/web";
import { useDrag } from "@use-gesture/react";
import { ASSETS } from "../config/assets";
import { useLanguage } from "../context/LanguageContext";
import { PROFILE_INFO } from "../data/portfolio";

// Unified logical coordinate system shared by SVG strap, hardware, and ID card
const STAGE_W = 320;
const STAGE_H = 510;
const CX = STAGE_W / 2;

// Exact card dimensions (2:3 ratio matching id-card-frame.png 1024x1536)
const CARD_W = 260;
const CARD_H = 390;
// Measured alpha-channel hole center of id-card-frame.png: 12.89% from top
const HOLE_RATIO_Y = 0.1289;
const HOLE_LOCAL_Y = CARD_H * HOLE_RATIO_Y;

// Fixed hero anchor at top edge & resting attachment hole position
const ANCHOR_Y = -6;
const LEFT_ANCHOR_X = CX - 26;
const RIGHT_ANCHOR_X = CX + 26;
const REST_HOLE_X = CX;
const REST_HOLE_Y = 144;

// Hardware geometry offsets along the rope unit vector (measured from PNG alpha boxes)
const CLIP_W = 28;
const CLIP_H = 42;
const CLIP_HOOK_LOCAL_Y = 35.5; // Snap jaw sits dead-center in card hole
const CONNECTOR_SIZE = 28;
const CONNECTOR_OFFSET_FROM_HOLE = 28; // Interlocks with clip top D-ring
const STRAP_END_OFFSET_FROM_HOLE = 44; // Enters connector top bar with 2px overlap

// Tunable elastic spring configurations
export const LANYARD_SPRING_CONFIG = {
  drag: { mass: 0.75, tension: 460, friction: 30 },
  release: { mass: 1.35, tension: 185, friction: 12 },
  reduced: { mass: 1, tension: 300, friction: 36 },
} as const;

// Rubberband clamp keeps card inside hero bounds & out of navbar/viewport edges
function rubberband(val: number, min: number, max: number, elasticity = 0.2): number {
  if (val < min) return min + (val - min) * elasticity;
  if (val > max) return max + (val - max) * elasticity;
  return val;
}

type RopeGeometry = {
  hx: number;
  hy: number;
  connX: number;
  connY: number;
  ropeAngleDeg: number;
  leftPath: string;
  rightPath: string;
};

function computeRopeGeometry(x: number, y: number, idleX: number): RopeGeometry {
  const hx = REST_HOLE_X + x + idleX;
  const hy = REST_HOLE_Y + y;

  const dx = hx - CX;
  const dy = Math.max(54, hy - ANCHOR_Y);
  const len = Math.hypot(dx, dy) || 1;

  // Unit vector pointing UP from hole toward hero anchor
  const ux = -dx / len;
  const uy = -dy / len;

  // Perpendicular vector (right of downward rope)
  const nx = -uy;
  const ny = ux;

  // Rotation angle in degrees for +Y downward hardware elements
  const ropeAngleDeg = (-Math.atan2(dx, dy) * 180) / Math.PI;

  const connX = hx + ux * CONNECTOR_OFFSET_FROM_HOLE;
  const connY = hy + uy * CONNECTOR_OFFSET_FROM_HOLE;

  const endX = hx + ux * STRAP_END_OFFSET_FROM_HOLE;
  const endY = hy + uy * STRAP_END_OFFSET_FROM_HOLE;

  const strapSpan = Math.hypot(endX - CX, endY - ANCHOR_Y);
  const ctrl1Y = ANCHOR_Y + Math.max(30, strapSpan * 0.44);
  const ctrl2Dist = Math.max(24, strapSpan * 0.36);

  const lEndX = endX - nx * 4.5;
  const lEndY = endY - ny * 4.5;
  const rEndX = endX + nx * 4.5;
  const rEndY = endY + ny * 4.5;

  const leftPath = `M ${LEFT_ANCHOR_X.toFixed(1)} ${ANCHOR_Y} C ${(LEFT_ANCHOR_X + dx * 0.08).toFixed(1)} ${ctrl1Y.toFixed(1)}, ${(lEndX + ux * ctrl2Dist).toFixed(1)} ${(lEndY + uy * ctrl2Dist).toFixed(1)}, ${lEndX.toFixed(1)} ${lEndY.toFixed(1)}`;
  const rightPath = `M ${RIGHT_ANCHOR_X.toFixed(1)} ${ANCHOR_Y} C ${(RIGHT_ANCHOR_X + dx * 0.08).toFixed(1)} ${ctrl1Y.toFixed(1)}, ${(rEndX + ux * ctrl2Dist).toFixed(1)} ${(rEndY + uy * ctrl2Dist).toFixed(1)}, ${rEndX.toFixed(1)} ${rEndY.toFixed(1)}`;

  return { hx, hy, connX, connY, ropeAngleDeg, leftPath, rightPath };
}

export default function MinecraftIdCard() {
  const { t } = useLanguage();
  const [glitch, setGlitch] = useState(false);
  const [isDraggingUI, setIsDraggingUI] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isReturning, setIsReturning] = useState(false);
  const [minecraftFailed, setMinecraftFailed] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const stageScaleRef = useRef(1);
  const isDraggingRef = useRef(false);
  const isReturningRef = useRef(false);
  const clickCountRef = useRef(0);

  const showMinecraftProfile = !minecraftFailed && (isHovered || isDraggingUI || isReturning);

  // Respect prefers-reduced-motion
  const reducedMotionRef = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Efficiently track rendered stage scale (including CSS transform scale on <=400px mobile)
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const syncScale = () => {
      const renderedWidth = el.getBoundingClientRect().width;
      if (renderedWidth > 0) {
        stageScaleRef.current = renderedWidth / STAGE_W;
      }
    };
    syncScale();
    const ro = new ResizeObserver(syncScale);
    ro.observe(el);
    window.addEventListener("resize", syncScale);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncScale);
    };
  }, []);

  // Main elastic spring values (zero React re-renders per frame)
  const [spring, api] = useSpring(() => ({
    x: 0,
    y: 0,
    rotZ: 0,
    tiltX: 0,
    tiltY: 0,
    idleX: 0,
    idleRot: 0,
    config: LANYARD_SPRING_CONFIG.release,
  }));

  // Subtle natural pendulum sway while idle (disabled under prefers-reduced-motion)
  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (!isDraggingRef.current && !reducedMotionRef.current) {
        const elapsed = (now - start) / 1000;
        const swayX = Math.sin(elapsed * 1.45) * 2.6;
        const swayRot = Math.sin(elapsed * 1.45 - 0.45) * 1.15;
        api.set({ idleX: swayX, idleRot: swayRot });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [api]);

  const handleCardTap = useCallback(() => {
    clickCountRef.current += 1;
    if (clickCountRef.current >= 5) {
      setGlitch(true);
      clickCountRef.current = 0;
      window.setTimeout(() => setGlitch(false), 850);
    }
    window.setTimeout(() => {
      if (clickCountRef.current > 0) clickCountRef.current -= 1;
    }, 2200);
  }, []);

  // @use-gesture/react drag binding strictly on the ID card
  const bindDrag = useDrag(
    ({ active, movement: [mx, my], velocity: [vx, vy], direction: [dxDir, dyDir], tap }) => {
      if (tap) {
        handleCardTap();
        return;
      }

      if (active !== isDraggingRef.current) {
        isDraggingRef.current = active;
        setIsDraggingUI(active);
      }

      const scale = stageScaleRef.current || 1;
      const localX = mx / scale;
      const localY = my / scale;

      if (active) {
        if (isReturningRef.current) {
          isReturningRef.current = false;
          setIsReturning(false);
        }
        const clampedX = rubberband(localX, -125, 125, 0.22);
        const clampedY = rubberband(localY, -28, 118, 0.2);

        // Natural pendulum angle + 3D tilt following drag vector
        const ropeDeg =
          (-Math.atan2(clampedX, Math.max(54, REST_HOLE_Y + clampedY - ANCHOR_Y)) * 180) / Math.PI;
        const rotZ = Math.max(-24, Math.min(24, ropeDeg * 0.58 - vx * dxDir * 4.5));
        const tiltY = Math.max(-14, Math.min(14, clampedX * 0.085));
        const tiltX = Math.max(-10, Math.min(10, -clampedY * 0.065));

        api.start({
          x: clampedX,
          y: clampedY,
          rotZ,
          tiltX,
          tiltY,
          idleX: 0,
          idleRot: 0,
          config: reducedMotionRef.current
            ? LANYARD_SPRING_CONFIG.reduced
            : LANYARD_SPRING_CONFIG.drag,
        });
      } else {
        // Elastic spring release with directional momentum overshoot
        const relVx = Math.max(-2.2, Math.min(2.2, vx * dxDir * 0.9));
        const relVy = Math.max(-2.2, Math.min(2.2, vy * dyDir * 0.9));

        isReturningRef.current = true;
        setIsReturning(true);
        api.start({
          x: 0,
          y: 0,
          rotZ: 0,
          tiltX: 0,
          tiltY: 0,
          onRest: (result) => {
            if (result.finished && !isDraggingRef.current && isReturningRef.current) {
              isReturningRef.current = false;
              setIsReturning(false);
            }
          },
          config: (key) => {
            if (reducedMotionRef.current) return LANYARD_SPRING_CONFIG.reduced;
            if (key === "x") return { ...LANYARD_SPRING_CONFIG.release, velocity: relVx };
            if (key === "y") return { ...LANYARD_SPRING_CONFIG.release, velocity: relVy };
            if (key === "rotZ") {
              return { mass: 1.5, tension: 145, friction: 10, velocity: -relVx * 0.6 };
            }
            return LANYARD_SPRING_CONFIG.release;
          },
        });
      }
    },
    {
      filterTaps: true,
      pointer: { touch: true },
    }
  );

  // Derived SVG animated attributes (single geometric source of truth)
  const leftStrapPath = to([spring.x, spring.y, spring.idleX], (x, y, idleX) =>
    computeRopeGeometry(x, y, idleX).leftPath
  );
  const rightStrapPath = to([spring.x, spring.y, spring.idleX], (x, y, idleX) =>
    computeRopeGeometry(x, y, idleX).rightPath
  );
  const connectorTransform = to([spring.x, spring.y, spring.idleX], (x, y, idleX) => {
    const g = computeRopeGeometry(x, y, idleX);
    return `translate(${g.connX.toFixed(2)}, ${g.connY.toFixed(2)}) rotate(${g.ropeAngleDeg.toFixed(2)})`;
  });
  const clipTransform = to([spring.x, spring.y, spring.idleX], (x, y, idleX) => {
    const g = computeRopeGeometry(x, y, idleX);
    return `translate(${g.hx.toFixed(2)}, ${g.hy.toFixed(2)}) rotate(${g.ropeAngleDeg.toFixed(2)})`;
  });

  const cardTransform = to(
    [spring.x, spring.y, spring.idleX, spring.rotZ, spring.idleRot, spring.tiltX, spring.tiltY],
    (x, y, idleX, rotZ, idleRot, tiltX, tiltY) =>
      `translate3d(${(x + idleX).toFixed(2)}px, ${y.toFixed(2)}px, 0) perspective(950px) rotateZ(${(rotZ + idleRot).toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`
  );

  const sheenBackground = to([spring.rotZ, spring.tiltY], (rotZ, tiltY) => {
    const pos = Math.max(12, Math.min(88, 50 - rotZ * 1.3 + tiltY * 1.5));
    return `linear-gradient(115deg, transparent 22%, rgba(255, 255, 255, 0.28) ${pos.toFixed(1)}%, transparent 78%)`;
  });

  const cardTop = REST_HOLE_Y - HOLE_LOCAL_Y;
  const cardLeft = CX - CARD_W / 2;

  return (
    <div className="mc-lanyard-wrap">
      <div
        ref={stageRef}
        className="mc-lanyard-stage"
        style={{ width: STAGE_W, height: STAGE_H }}
      >
        {/* BACK SVG LAYER: Fixed Anchor + Dynamic Minecraft Lanyard Strap + Swivel Connector */}
        <svg
          className="mc-lanyard-svg mc-lanyard-svg--back"
          viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
          aria-hidden="true"
        >
          <defs>
            {/* Repeating Minecraft dirt-brown & grass-green pixel fabric pattern */}
            <pattern id="mcStrapPattern" patternUnits="userSpaceOnUse" width="16" height="16">
              <rect width="16" height="16" fill="#7D4F27" />
              <rect x="0" y="0" width="4" height="4" fill="#643B1B" />
              <rect x="4" y="0" width="4" height="4" fill="#926033" />
              <rect x="8" y="4" width="4" height="4" fill="#659B2E" />
              <rect x="12" y="4" width="4" height="4" fill="#82C23E" />
              <rect x="0" y="8" width="4" height="4" fill="#8E5B30" />
              <rect x="4" y="8" width="4" height="4" fill="#5D3718" />
              <rect x="8" y="12" width="4" height="4" fill="#9A6738" />
              <rect x="12" y="12" width="4" height="4" fill="#6A401D" />
              <rect x="4" y="12" width="4" height="4" fill="#73AC36" />
            </pattern>

            <filter id="mcStrapShadow" x="-25%" y="-15%" width="150%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="rgba(52, 35, 20, 0.26)" />
            </filter>
          </defs>

          {/* Fixed Hero Anchor Mount */}
          <rect
            x={LEFT_ANCHOR_X - 10}
            y={-4}
            width={RIGHT_ANCHOR_X - LEFT_ANCHOR_X + 20}
            height={10}
            rx={4}
            fill="#4A2F19"
            stroke="#2F1B0C"
            strokeWidth={1.5}
          />
          <circle cx={LEFT_ANCHOR_X} cy={1} r={2.2} fill="#C8B292" />
          <circle cx={RIGHT_ANCHOR_X} cy={1} r={2.2} fill="#C8B292" />

          {/* Dynamic Dual Lanyard Straps (4 layered Minecraft strokes) */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#mcStrapShadow)">
            {/* Outer dark earthy brown border */}
            <animated.path d={leftStrapPath} stroke="#3A200D" strokeWidth={14} />
            <animated.path d={rightStrapPath} stroke="#3A200D" strokeWidth={14} />

            {/* Main Minecraft dirt + grass pixel weave */}
            <animated.path d={leftStrapPath} stroke="url(#mcStrapPattern)" strokeWidth={10.4} />
            <animated.path d={rightStrapPath} stroke="url(#mcStrapPattern)" strokeWidth={10.4} />

            {/* Inner subtle grass-green pixel stitch accents */}
            <animated.path
              d={leftStrapPath}
              stroke="#8CD147"
              strokeWidth={1.6}
              strokeDasharray="3 7"
              opacity={0.75}
            />
            <animated.path
              d={rightStrapPath}
              stroke="#8CD147"
              strokeWidth={1.6}
              strokeDasharray="3 7"
              opacity={0.75}
            />
          </g>

          {/* Metallic Swivel Connector locked to strap endpoint */}
          <animated.g transform={connectorTransform}>
            <image
              href={ASSETS.lanyard.connector}
              x={-CONNECTOR_SIZE / 2}
              y={-23.5}
              width={CONNECTOR_SIZE}
              height={CONNECTOR_SIZE}
            />
          </animated.g>
        </svg>

        {/* MIDDLE LAYER: Single Draggable Interactive ID Card */}
        <animated.div
          {...bindDrag()}
          className={`mc-idcard${glitch ? " is-glitch" : ""}${isDraggingUI ? " is-dragging" : ""}${showMinecraftProfile ? " is-voxel-active" : ""}`}
          style={{
            left: cardLeft,
            top: cardTop,
            width: CARD_W,
            height: CARD_H,
            transformOrigin: `50% ${(HOLE_RATIO_Y * 100).toFixed(2)}%`,
            transform: cardTransform,
          }}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setIsHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setIsHovered(false);
          }}
          onContextMenu={(e) => e.preventDefault()}
          role="region"
          aria-label={t({
            en: "Interactive Minecraft Developer ID Card",
            id: "Kartu ID Pengembang Minecraft Interaktif",
          })}
        >
          <img
            className="mc-idcard-frame"
            src={ASSETS.lanyard.frame}
            alt="Minecraft ID Card Frame"
            draggable={false}
          />

          {/* Dual-image layered portrait container (original <-> Minecraft voxel crossfade) */}
          <div className={`mc-idcard-photo${showMinecraftProfile ? " is-minecraft" : ""}`}>
            <img
              className="mc-idcard-photo__img mc-idcard-photo__img--original"
              src={ASSETS.profile.photo}
              alt={`${PROFILE_INFO.name} portrait`}
              loading="eager"
              decoding="async"
              draggable={false}
            />
            {!minecraftFailed && (
              <img
                className="mc-idcard-photo__img mc-idcard-photo__img--minecraft"
                src={ASSETS.profile.minecraft}
                alt={`${PROFILE_INFO.name} Minecraft 3D voxel portrait`}
                loading="eager"
                decoding="async"
                draggable={false}
                onError={() => setMinecraftFailed(true)}
              />
            )}
          </div>

          <div className="mc-idcard-slot mc-idcard-slot--name">
            <span>{PROFILE_INFO.name}</span>
          </div>

          <div className="mc-idcard-slot mc-idcard-slot--role">
            <span>{t({ en: "Software Engineering", id: "Rekayasa Perangkat Lunak" })}</span>
          </div>

          <div className="mc-idcard-slot mc-idcard-slot--uni">
            <span>{PROFILE_INFO.university}</span>
          </div>

          <div className="mc-idcard-slot mc-idcard-slot--meta">
            <span className="mc-idcard-meta-top">
              GPA {PROFILE_INFO.gpa} · {PROFILE_INFO.location}
            </span>
            <span className="mc-idcard-meta-email">{PROFILE_INFO.email}</span>
          </div>

          <animated.div
            className="mc-idcard-sheen"
            style={{ background: sheenBackground }}
            aria-hidden="true"
          />
        </animated.div>

        {/* FRONT SVG LAYER: Metal Snap Hook / Clip physically hooked into the card slot hole */}
        <svg
          className="mc-lanyard-svg mc-lanyard-svg--front"
          viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
          aria-hidden="true"
        >
          <animated.g transform={clipTransform}>
            {/* Subtle contact shadow where metal clasp meets card hole */}
            <ellipse cx={0} cy={1.5} rx={6.5} ry={3} fill="rgba(42, 24, 10, 0.25)" />
            <image
              href={ASSETS.lanyard.clip}
              x={-CLIP_W / 2}
              y={-CLIP_HOOK_LOCAL_Y}
              width={CLIP_W}
              height={CLIP_H}
            />
          </animated.g>
        </svg>
      </div>

      <p className="mc-lanyard-hint">
        {t({ en: "Drag or swing the ID card", id: "Tarik atau ayunkan kartu ID" })}
      </p>
    </div>
  );
}
