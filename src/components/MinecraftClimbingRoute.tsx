import { useEffect, useMemo, useRef, useState } from "react";
import { ASSETS } from "../config/assets";
import {
  buildClimbingRoute,
  clamp,
  LADDER_SPRITE_METRICS,
  ROUTE_SECTION_IDS,
  sampleCharacterPose,
  type ClimbingRouteGeometry,
  type RouteCorner,
  type RouteSegment,
  type SectionMetrics,
} from "../utils/climbingRoute";

type Props = {
  /** Reference to the <main> container wrapping all portfolio sections */
  containerRef: React.RefObject<HTMLElement>;
};

function getCornerArmReach(corner: RouteCorner, axis: "vertical" | "horizontal", ladderW: number): number {
  const isTurnLeft = corner.kind === "top-right" || corner.kind === "bottom-right";
  const m = isTurnLeft ? LADDER_SPRITE_METRICS.turnLeft : LADDER_SPRITE_METRICS.turnRight;
  const scale = ladderW / m.armThickness;
  const reachPx = axis === "horizontal" ? m.horizReachPx : m.vertReachPx;
  const overlap = Math.max(2, ladderW * 0.16);
  return Math.max(0, reachPx * scale - overlap);
}

function findCornerAt(corners: RouteCorner[], x: number, y: number): RouteCorner | undefined {
  return corners.find((c) => Math.abs(c.x - x) < 1 && Math.abs(c.y - y) < 1);
}

function getTrimmedSegmentRect(seg: RouteSegment, corners: RouteCorner[], ladderW: number) {
  const startCorner = findCornerAt(corners, seg.x1, seg.y1);
  const endCorner = findCornerAt(corners, seg.x2, seg.y2);

  if (seg.direction === "vertical") {
    const minY = Math.min(seg.y1, seg.y2);
    const maxY = Math.max(seg.y1, seg.y2);
    const topTrim = startCorner ? getCornerArmReach(startCorner, "vertical", ladderW) : 0;
    const bottomTrim = endCorner ? getCornerArmReach(endCorner, "vertical", ladderW) : 0;
    const y = minY + topTrim;
    const h = maxY - bottomTrim - y;
    if (h <= 1) return null;
    return { x: seg.x1 - ladderW / 2, y, width: ladderW, height: h };
  }

  const leftIsStart = seg.x1 <= seg.x2;
  const leftCorner = leftIsStart ? startCorner : endCorner;
  const rightCorner = leftIsStart ? endCorner : startCorner;
  const minX = Math.min(seg.x1, seg.x2);
  const maxX = Math.max(seg.x1, seg.x2);
  const leftTrim = leftCorner ? getCornerArmReach(leftCorner, "horizontal", ladderW) : 0;
  const rightTrim = rightCorner ? getCornerArmReach(rightCorner, "horizontal", ladderW) : 0;
  const x = minX + leftTrim;
  const w = maxX - rightTrim - x;
  if (w <= 1) return null;
  return { x, y: seg.y1 - ladderW / 2, width: w, height: ladderW };
}

export default function MinecraftClimbingRoute({ containerRef }: Props) {
  const [route, setRoute] = useState<ClimbingRouteGeometry | null>(null);
  const [ladderFallback, setLadderFallback] = useState(false);
  const [characterFallback, setCharacterFallback] = useState(false);
  const [startFallback, setStartFallback] = useState(false);
  const [finishFallback, setFinishFallback] = useState(false);

  const charRef = useRef<HTMLDivElement | null>(null);
  const routeRef = useRef<ClimbingRouteGeometry | null>(null);
  const currentProgressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  routeRef.current = route;

  // Measure live DOM sections inside <main> and rebuild geometry on resize or filter height changes
  useEffect(() => {
    const mainEl = containerRef.current;
    if (!mainEl) return;

    const measure = () => {
      const mainRect = mainEl.getBoundingClientRect();
      const pageWidth = Math.round(mainEl.clientWidth);
      if (pageWidth <= 0) return;

      const sections: SectionMetrics[] = [];
      for (const id of ROUTE_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        sections.push({
          id,
          top: rect.top - mainRect.top,
          bottom: rect.bottom - mainRect.top,
        });
      }

      const built = buildClimbingRoute(sections, pageWidth);
      if (!built) return;

      setRoute((prev) => {
        if (
          prev &&
          prev.mode === built.mode &&
          prev.pageWidth === built.pageWidth &&
          prev.routeTop === built.routeTop &&
          prev.routeHeight === built.routeHeight &&
          prev.points.length === built.points.length &&
          prev.points.every(
            (p, idx) =>
              Math.abs(p.x - built.points[idx].x) < 1 && Math.abs(p.y - built.points[idx].y) < 1
          )
        ) {
          return prev;
        }
        return built;
      });
    };

    measure();
    const initTimer = window.setTimeout(measure, 180);

    const ro = new ResizeObserver(() => {
      measure();
    });
    ro.observe(mainEl);

    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("load", measure, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, [containerRef]);

  // Native scroll-driven animation loop (zero setState per scroll frame, rAF-throttled)
  useEffect(() => {
    const mainEl = containerRef.current;
    if (!mainEl) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onMotionChange);

    const computeScrollProgress = (r: ClimbingRouteGeometry): number => {
      const vh = window.innerHeight;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

      // Route starts at the very top of Hero GIF (#top): progress 0 at scrollY = 0, 1 at page bottom
      if (r.routeTop <= 16) {
        return clamp(window.scrollY / maxScroll, 0, 1);
      }

      const mainTopDoc = mainEl.getBoundingClientRect().top + window.scrollY;
      const routeStartDoc = mainTopDoc + r.routeTop;
      const routeEndDoc = mainTopDoc + r.routeBottom;
      const scrollStart = Math.max(0, routeStartDoc - vh * 0.42);
      const scrollEnd = Math.min(maxScroll, Math.max(scrollStart + 1, routeEndDoc - vh * 0.58));
      return clamp((window.scrollY - scrollStart) / Math.max(1, scrollEnd - scrollStart), 0, 1);
    };

    const applyCharacterTransform = (r: ClimbingRouteGeometry, progress: number) => {
      const el = charRef.current;
      if (!el) return;
      const pose = sampleCharacterPose(r, progress, reducedMotionRef.current);
      const charW = r.characterWidth;
      const charH = charW * 1.5;
      const tx = pose.x - charW * 0.5;
      const ty = pose.y - charH * 0.54 + pose.bobY;

      el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${pose.rotationDeg.toFixed(2)}deg) scaleX(${pose.facing})`;
    };

    const tick = () => {
      rafIdRef.current = null;
      const r = routeRef.current;
      if (!r) return;

      const target = computeScrollProgress(r);
      targetProgressRef.current = target;

      if (reducedMotionRef.current) {
        currentProgressRef.current = target;
        applyCharacterTransform(r, target);
        return;
      }

      const diff = target - currentProgressRef.current;
      if (Math.abs(diff) < 0.00025) {
        currentProgressRef.current = target;
        applyCharacterTransform(r, target);
        return;
      }

      currentProgressRef.current += diff * 0.22;
      applyCharacterTransform(r, currentProgressRef.current);
      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    // Snap immediately on mount / route geometry update so character never flickers at (0,0)
    if (routeRef.current) {
      const initial = computeScrollProgress(routeRef.current);
      currentProgressRef.current = initial;
      targetProgressRef.current = initial;
      applyCharacterTransform(routeRef.current, initial);
    }

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", scheduleTick, { passive: true });

    return () => {
      mq.removeEventListener("change", onMotionChange);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", scheduleTick);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [containerRef, route]);

  const svgData = useMemo(() => {
    if (!route) return null;
    const W = route.ladderWidth;
    const sv = W / LADDER_SPRITE_METRICS.vertical.bboxW;
    const sh = W / LADDER_SPRITE_METRICS.horizontal.bboxH;
    const vTileH = LADDER_SPRITE_METRICS.vertical.bboxH * sv;
    const hTileW = LADDER_SPRITE_METRICS.horizontal.bboxW * sh;

    const trimmedSegments = route.segments
      .map((seg) => ({
        seg,
        rect: getTrimmedSegmentRect(seg, route.corners, W),
      }))
      .filter(
        (item): item is { seg: RouteSegment; rect: { x: number; y: number; width: number; height: number } } =>
          item.rect !== null
      );

    const fallbackPolyline = route.points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

    return { W, sv, sh, vTileH, hTileW, trimmedSegments, fallbackPolyline };
  }, [route]);

  if (!route || !svgData) return null;

  const { W, sv, sh, vTileH, hTileW, trimmedSegments, fallbackPolyline } = svgData;
  const charW = route.characterWidth;
  const charH = Math.round(charW * 1.5);

  return (
    <div
      className={`mc-climbing-route mc-climbing-route--${route.mode}`}
      style={{
        top: `${route.routeTop}px`,
        height: `${route.routeHeight}px`,
      }}
      aria-hidden="true"
    >
      {/* Continuous Minecraft Ladder Route Layer */}
      <svg
        className="mc-climbing-route__svg"
        width={route.pageWidth}
        height={route.routeHeight}
        viewBox={`0 0 ${route.pageWidth} ${route.routeHeight}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {trimmedSegments.map(({ seg, rect }) =>
            seg.direction === "vertical" ? (
              <pattern
                key={`pv-${seg.index}`}
                id={`mc-ladder-v-${seg.index}`}
                x={rect.x}
                y={rect.y}
                width={W}
                height={vTileH}
                patternUnits="userSpaceOnUse"
              >
                <image
                  href={ASSETS.minecraft.ladder.vertical}
                  x={-LADDER_SPRITE_METRICS.vertical.bboxX * sv}
                  y={-LADDER_SPRITE_METRICS.vertical.bboxY * sv}
                  width={LADDER_SPRITE_METRICS.vertical.imgW * sv}
                  height={LADDER_SPRITE_METRICS.vertical.imgH * sv}
                  preserveAspectRatio="none"
                  onError={() => setLadderFallback(true)}
                />
              </pattern>
            ) : (
              <pattern
                key={`ph-${seg.index}`}
                id={`mc-ladder-h-${seg.index}`}
                x={rect.x}
                y={rect.y}
                width={hTileW}
                height={W}
                patternUnits="userSpaceOnUse"
              >
                <image
                  href={ASSETS.minecraft.ladder.horizontal}
                  x={-LADDER_SPRITE_METRICS.horizontal.bboxX * sh}
                  y={-LADDER_SPRITE_METRICS.horizontal.bboxY * sh}
                  width={LADDER_SPRITE_METRICS.horizontal.imgW * sh}
                  height={LADDER_SPRITE_METRICS.horizontal.imgH * sh}
                  preserveAspectRatio="none"
                  onError={() => setLadderFallback(true)}
                />
              </pattern>
            )
          )}
        </defs>

        {/* Graceful wooden vector fallback if PNG ladder assets fail to load */}
        {ladderFallback && (
          <g className="mc-climbing-route__fallback">
            <polyline
              points={fallbackPolyline}
              stroke="#7c4f24"
              strokeWidth={W * 0.72}
              strokeLinecap="square"
              strokeLinejoin="miter"
              opacity={0.75}
            />
            <polyline
              points={fallbackPolyline}
              stroke="#c98f49"
              strokeWidth={W * 0.42}
              strokeDasharray={`${Math.round(W * 0.35)} ${Math.round(W * 0.45)}`}
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
          </g>
        )}

        {/* Straight tiled ladder segments */}
        {!ladderFallback && (
          <g className="mc-climbing-route__segments">
            {trimmedSegments.map(({ seg, rect }) => (
              <rect
                key={`seg-${seg.index}`}
                x={rect.x}
                y={rect.y}
                width={rect.width}
                height={rect.height}
                fill={
                  seg.direction === "vertical"
                    ? `url(#mc-ladder-v-${seg.index})`
                    : `url(#mc-ladder-h-${seg.index})`
                }
              />
            ))}
          </g>
        )}

        {/* Mitered corner joints aligned to exact pixel pivot coordinates */}
        {!ladderFallback && (
          <g className="mc-climbing-route__corners">
            {route.corners.map((corner, idx) => {
              const isTurnLeft = corner.kind === "top-right" || corner.kind === "bottom-right";
              const flipY = corner.kind === "bottom-right" || corner.kind === "bottom-left";
              const m = isTurnLeft ? LADDER_SPRITE_METRICS.turnLeft : LADDER_SPRITE_METRICS.turnRight;
              const s = W / m.armThickness;
              const href = isTurnLeft
                ? ASSETS.minecraft.ladder.turnLeft
                : ASSETS.minecraft.ladder.turnRight;

              return (
                <g
                  key={`corner-${idx}`}
                  transform={`translate(${corner.x.toFixed(1)}, ${corner.y.toFixed(1)})${flipY ? " scale(1, -1)" : ""}`}
                >
                  <image
                    href={href}
                    x={-m.pivotX * s}
                    y={-m.pivotY * s}
                    width={m.imgW * s}
                    height={m.imgH * s}
                    preserveAspectRatio="xMidYMid meet"
                    onError={() => setLadderFallback(true)}
                  />
                </g>
              );
            })}
          </g>
        )}
      </svg>

      {/* START Endpoint — Minecraft Heaven Gate */}
      <div
        className="mc-climbing-route__endpoint mc-climbing-route__endpoint--start"
        style={{
          width: `${route.startEndpoint.width}px`,
          height: `${route.startEndpoint.height}px`,
          transform: `translate3d(${route.startEndpoint.x}px, ${route.startEndpoint.y}px, 0)`,
        }}
      >
        {!startFallback ? (
          <img
            src={ASSETS.minecraft.ladder.startHeaven}
            alt="Minecraft Heaven Gate — Start of climbing route"
            width={1774}
            height={887}
            loading="eager"
            decoding="async"
            className="mc-climbing-route__endpoint-img mc-climbing-route__endpoint-img--start"
            onError={() => setStartFallback(true)}
          />
        ) : (
          <span className="mc-climbing-route__endpoint-fallback mc-climbing-route__endpoint-fallback--start">
            START
          </span>
        )}
      </div>

      {/* FINISH Endpoint — Minecraft Hell Portal */}
      <div
        className="mc-climbing-route__endpoint mc-climbing-route__endpoint--finish"
        style={{
          width: `${route.finishEndpoint.width}px`,
          height: `${route.finishEndpoint.height}px`,
          transform: `translate3d(${route.finishEndpoint.x}px, ${route.finishEndpoint.y}px, 0)`,
        }}
      >
        {!finishFallback ? (
          <img
            src={ASSETS.minecraft.ladder.finishHell}
            alt="Minecraft Nether Portal — Finish of climbing route"
            width={1774}
            height={887}
            loading="lazy"
            decoding="async"
            className="mc-climbing-route__endpoint-img mc-climbing-route__endpoint-img--finish"
            onError={() => setFinishFallback(true)}
          />
        ) : (
          <span className="mc-climbing-route__endpoint-fallback mc-climbing-route__endpoint-fallback--finish">
            FINISH
          </span>
        )}
      </div>

      {/* Scroll-Driven Climbing Character */}
      <div
        ref={charRef}
        className="mc-climbing-route__character"
        style={{ width: `${charW}px`, height: `${charH}px` }}
      >
        {!characterFallback ? (
          <img
            src={ASSETS.minecraft.ladder.character}
            alt=""
            width={1024}
            height={1536}
            loading="eager"
            decoding="async"
            className="mc-climbing-route__character-img"
            onError={() => setCharacterFallback(true)}
          />
        ) : (
          <span className="mc-climbing-route__character-fallback" />
        )}
      </div>
    </div>
  );
}
