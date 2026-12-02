/**
 * Pure geometry and scroll-interpolation engine for the
 * Minecraft Scroll-Driven Zigzag Climbing Ladder.
 *
 * Route starts from the very top of the Hero GIF (#top) and crosses all sections:
 *   Hero (LEFT) -> About Me (RIGHT) -> Education (LEFT) -> Skills (RIGHT) ->
 *   Campus Activities (LEFT) -> Projects (RIGHT) ->
 *   Certificates (LEFT) -> Contact (RIGHT)
 */

export const ROUTE_SECTION_IDS = [
  "top",
  "about",
  "education",
  "skills",
  "activities",
  "projects",
  "certificates",
  "contact",
] as const;

export type RouteSectionId = (typeof ROUTE_SECTION_IDS)[number];

export type SectionMetrics = {
  id: RouteSectionId;
  top: number;
  bottom: number;
};

export type RoutePoint = {
  x: number;
  y: number;
  direction: "vertical" | "horizontal";
  turn?: "left" | "right";
};

export type RouteCornerKind = "top-right" | "bottom-right" | "top-left" | "bottom-left";

export type RouteSegment = {
  index: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  length: number;
  startDist: number;
  endDist: number;
  direction: "vertical" | "horizontal";
  heading: "down" | "left" | "right";
};

export type RouteCorner = {
  x: number;
  y: number;
  kind: RouteCornerKind;
  atDist: number;
};

export type SeamBand = {
  seamY: number;
  fromX: number;
  toX: number;
  heading: "left" | "right";
  bandHalfHeight: number;
};

export type RouteEndpoint = {
  x: number;
  y: number;
  width: number;
  height: number;
  anchorX: number;
  anchorY: number;
};

export type ClimbingRouteGeometry = {
  mode: "zigzag" | "vertical";
  ladderWidth: number;
  characterWidth: number;
  pageWidth: number;
  routeTop: number;
  routeBottom: number;
  routeHeight: number;
  startEndpoint: RouteEndpoint;
  finishEndpoint: RouteEndpoint;
  points: RoutePoint[];
  segments: RouteSegment[];
  corners: RouteCorner[];
  seams: SeamBand[];
  totalLength: number;
};

export type CharacterPose = {
  x: number;
  y: number;
  facing: 1 | -1;
  rotationDeg: number;
  bobY: number;
  direction: "vertical" | "horizontal";
  progress: number;
  traveledDist: number;
};

/**
 * Exact measured non-transparent pixel geometry of the 4 ladder PNG assets
 * (verified directly from PNG RGBA pixel bounds).
 */
export const LADDER_SPRITE_METRICS = {
  vertical: {
    imgW: 768,
    imgH: 2048,
    bboxX: 182,
    // Exact mid-gap between rung 1-2 and rung 13-14 (12 complete rung cycles, zero seam gap!)
    bboxY: 172,
    bboxW: 407,
    bboxH: 1639,
  },
  horizontal: {
    imgW: 2172,
    imgH: 724,
    bboxX: 57,
    bboxY: 124,
    bboxW: 2059,
    bboxH: 449,
  },
  // ladder-turn-left.png (┐ shape: horizontal from LEFT, vertical going DOWN on RIGHT)
  turnLeft: {
    imgW: 1280,
    imgH: 1229,
    pivotX: 933.5,
    pivotY: 208,
    armThickness: 336,
    horizReachPx: 884.5, // pivotX - minX(49)
    vertReachPx: 996, // maxY(1204) - pivotY
  },
  // ladder-turn-right.png (┌ shape: horizontal from RIGHT, vertical going DOWN on LEFT)
  turnRight: {
    imgW: 1280,
    imgH: 1229,
    pivotX: 415,
    pivotY: 305,
    armThickness: 335,
    horizReachPx: 814, // maxX(1229) - pivotX
    vertReachPx: 864, // maxY(1169) - pivotY
  },
} as const;

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function getLayoutSizing(pageWidth: number) {
  // Mobile (<= 640px): simplified single-side vertical ladder tucked near right edge
  if (pageWidth <= 640) {
    const ladderWidth = pageWidth <= 360 ? 18 : 22;
    const characterWidth = pageWidth <= 360 ? 30 : 36;
    const gateWidth = pageWidth <= 360 ? 80 : 92;
    const rightX = Math.max(pageWidth - 22, ladderWidth / 2 + 8);
    return {
      mode: "vertical" as const,
      ladderWidth,
      characterWidth,
      startWidth: gateWidth,
      finishWidth: gateWidth,
      edgePad: 4,
      leftX: rightX,
      rightX,
    };
  }

  // Tablet (641px - 768px)
  if (pageWidth <= 768) {
    const ladderWidth = 26;
    const characterWidth = 42;
    const margin = 18;
    const gateWidth = 100;
    return {
      mode: "zigzag" as const,
      ladderWidth,
      characterWidth,
      startWidth: gateWidth,
      finishWidth: gateWidth,
      edgePad: 4,
      leftX: margin,
      rightX: pageWidth - margin,
    };
  }

  // Laptop (769px - 1239px)
  if (pageWidth < 1240) {
    const ladderWidth = pageWidth >= 1024 ? 32 : 28;
    const characterWidth = pageWidth >= 1024 ? 50 : 44;
    const gutter = Math.max(18, (pageWidth - 1160) / 2);
    const margin = gutter > 36 ? gutter / 2 : 18;
    const gateWidth = pageWidth >= 1024 ? 104 : 96;
    return {
      mode: "zigzag" as const,
      ladderWidth,
      characterWidth,
      startWidth: gateWidth,
      finishWidth: gateWidth,
      edgePad: 4,
      leftX: margin,
      rightX: pageWidth - margin,
    };
  }

  // Desktop (>= 1240px): centered cleanly inside outer page gutters outside .mc-container (1160px)
  // Both START & FINISH share the exact same balanced gate width and center cleanly on the ladder rail
  const ladderWidth = pageWidth >= 1360 ? 40 : 34;
  const characterWidth = pageWidth >= 1360 ? 60 : 52;
  const gutter = Math.max(40, (pageWidth - 1160) / 2);
  const margin = clamp(gutter * 0.5, ladderWidth * 0.65, 84);
  const edgePad = 4;
  // Max width that stays 100% dead-centered on the ladder rail without touching viewport edge
  const maxCenteredW = Math.floor((margin - edgePad) * 2);
  const gateWidth = pageWidth >= 1360 ? clamp(maxCenteredW, 120, 148) : clamp(maxCenteredW, 108, 124);
  return {
    mode: "zigzag" as const,
    ladderWidth,
    characterWidth,
    startWidth: gateWidth,
    finishWidth: gateWidth,
    edgePad,
    leftX: margin,
    rightX: pageWidth - margin,
  };
}

/**
 * Builds the continuous zigzag (or mobile vertical) polyline route
 * measured directly against live DOM section bounds, anchored to
 * START (Heaven) at the top and FINISH (Hell) at the bottom.
 */
export function buildClimbingRoute(
  sections: SectionMetrics[],
  pageWidth: number
): ClimbingRouteGeometry | null {
  if (sections.length === 0 || pageWidth <= 0) return null;

  const { mode, ladderWidth, characterWidth, startWidth, finishWidth, edgePad, leftX, rightX } =
    getLayoutSizing(pageWidth);
  const first = sections[0];
  const last = sections[sections.length - 1];

  const routeTop = Math.round(first.top);
  const routeBottom = Math.round(last.bottom);
  const routeHeight = Math.max(240, routeBottom - routeTop);

  // Both start-heaven.png and finish-hell.png are exact 2:1 (1774x887) RGBA gates
  const startHeight = Math.round(startWidth * 0.5);
  const finishHeight = Math.round(finishWidth * 0.5);

  const startsWithHero = first.id === "top";
  const initialSide: "right" | "left" = mode === "vertical" ? "right" : startsWithHero ? "left" : "right";
  const startAnchorX = initialSide === "right" ? rightX : leftX;

  // Determine final side after alternating across all section seams
  const seamCount = mode === "vertical" ? 0 : Math.max(0, sections.length - 1);
  const finalSide: "right" | "left" =
    mode === "vertical"
      ? "right"
      : seamCount % 2 === 0
        ? initialSide
        : initialSide === "right"
          ? "left"
          : "right";
  const finishAnchorX = finalSide === "right" ? rightX : leftX;

  // Clamp endpoint boxes strictly inside [edgePad, pageWidth - width - edgePad] (zero viewport clipping)
  const startBoxX = Math.round(
    clamp(startAnchorX - startWidth / 2, edgePad, Math.max(edgePad, pageWidth - startWidth - edgePad))
  );
  const startBoxY = 6;
  const startAnchorY = Math.round(startBoxY + startHeight * 0.72);

  const finishBoxX = Math.round(
    clamp(finishAnchorX - finishWidth / 2, edgePad, Math.max(edgePad, pageWidth - finishWidth - edgePad))
  );
  const finishBoxY = Math.round(Math.max(startAnchorY + 80, routeHeight - finishHeight - 10));
  const finishAnchorY = Math.round(finishBoxY + finishHeight * 0.34);

  const startEndpoint: RouteEndpoint = {
    x: startBoxX,
    y: startBoxY,
    width: startWidth,
    height: startHeight,
    anchorX: startAnchorX,
    anchorY: startAnchorY,
  };

  const finishEndpoint: RouteEndpoint = {
    x: finishBoxX,
    y: finishBoxY,
    width: finishWidth,
    height: finishHeight,
    anchorX: finishAnchorX,
    anchorY: finishAnchorY,
  };

  // Ladder starts seamlessly behind START Heaven gate base and terminates into FINISH Hell portal
  const startY = startAnchorY;
  const endY = finishAnchorY;

  const points: RoutePoint[] = [];
  const seams: SeamBand[] = [];

  if (mode === "vertical") {
    points.push(
      { x: rightX, y: startY, direction: "vertical" },
      { x: rightX, y: endY, direction: "vertical" }
    );
  } else {
    // Alternating sides starting from Hero top-LEFT so About Me remains RIGHT:
    // Hero(L) -> About(R) -> Edu(L) -> Skills(R) -> Activities(L) -> Projects(R) -> Certs(L) -> Contact(R)
    let side: "right" | "left" = initialSide;
    let currX = startAnchorX;
    points.push({ x: currX, y: startY, direction: "vertical" });

    for (let i = 1; i < sections.length; i++) {
      const seamY = clamp(Math.round(sections[i].top - routeTop), startY + 60, endY - 60);
      const nextSide: "right" | "left" = side === "right" ? "left" : "right";
      const nextX = nextSide === "right" ? rightX : leftX;
      const heading: "left" | "right" = nextX < currX ? "left" : "right";

      // Corner turning from vertical into horizontal
      points.push({ x: currX, y: seamY, direction: "horizontal", turn: heading });
      // Corner turning from horizontal back into vertical
      points.push({ x: nextX, y: seamY, direction: "vertical", turn: heading });

      seams.push({
        seamY,
        fromX: currX,
        toX: nextX,
        heading,
        bandHalfHeight: Math.min(130, Math.max(70, (sections[i].bottom - sections[i].top) * 0.22)),
      });

      side = nextSide;
      currX = nextX;
    }

    points.push({ x: currX, y: endY, direction: "vertical" });
  }

  // Convert points into segments + cumulative distance + corner joints
  const segments: RouteSegment[] = [];
  const corners: RouteCorner[] = [];
  let totalLength = 0;

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy);
    if (length < 1) continue;

    const isHoriz = Math.abs(dx) >= Math.abs(dy);
    const direction: "vertical" | "horizontal" = isHoriz ? "horizontal" : "vertical";
    const heading: "down" | "left" | "right" = isHoriz ? (dx < 0 ? "left" : "right") : "down";

    segments.push({
      index: segments.length,
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y,
      length,
      startDist: totalLength,
      endDist: totalLength + length,
      direction,
      heading,
    });
    totalLength += length;
  }

  // Classify every interior corner joint between consecutive segments
  for (let i = 0; i < segments.length - 1; i++) {
    const prev = segments[i];
    const next = segments[i + 1];
    let kind: RouteCornerKind | null = null;

    if (prev.heading === "down" && next.heading === "left") {
      kind = "bottom-right"; // ┘
    } else if (prev.heading === "left" && next.heading === "down") {
      kind = "top-left"; // ┌
    } else if (prev.heading === "down" && next.heading === "right") {
      kind = "bottom-left"; // └
    } else if (prev.heading === "right" && next.heading === "down") {
      kind = "top-right"; // ┐
    }

    if (kind) {
      corners.push({
        x: prev.x2,
        y: prev.y2,
        kind,
        atDist: prev.endDist,
      });
    }
  }

  return {
    mode,
    ladderWidth,
    characterWidth,
    pageWidth,
    routeTop,
    routeBottom,
    routeHeight,
    startEndpoint,
    finishEndpoint,
    points,
    segments,
    corners,
    seams,
    totalLength,
  };
}

/**
 * Samples the exact character position, facing direction, turn tilt, and
 * scroll-coupled climbing cadence from a single normalized scroll progress (0..1).
 *
 * - progress = 0: character starts right below the START Heaven gate
 * - progress = 1: character arrives at the FINISH Hell portal
 * Uses seam-synchronized piecewise traversal so the character stays continuously
 * visible inside the user's viewport during both vertical climbs and horizontal
 * section crossings, with exact reversibility when scrolling up or down.
 */
export function sampleCharacterPose(
  route: ClimbingRouteGeometry,
  rawProgress: number,
  reducedMotion: boolean
): CharacterPose {
  const progress = clamp(rawProgress, 0, 1);
  const firstPt = route.points[0];
  const lastPt = route.points[route.points.length - 1];

  // Progress 0 starts right at the base of the START Heaven gate; Progress 1 reaches FINISH Hell portal
  const startY = Math.max(firstPt.y, route.startEndpoint.y + route.startEndpoint.height * 0.92);
  const endY = lastPt.y;

  // Mobile vertical mode: direct linear Y interpolation
  if (route.mode === "vertical" || route.seams.length === 0) {
    const y = startY + (endY - startY) * progress;
    const traveledDist = y - startY;
    const bobY = reducedMotion ? 0 : Math.sin(traveledDist * 0.11) * 3;
    const swayDeg = reducedMotion ? 0 : Math.sin(traveledDist * 0.11) * 2.5;
    return {
      x: firstPt.x,
      y,
      facing: -1,
      rotationDeg: swayDeg,
      bobY,
      direction: "vertical",
      progress,
      traveledDist,
    };
  }

  // Monotonic focusY sweeping smoothly from startY (0) to endY (1)
  const focusY = startY + (endY - startY) * progress;

  // Build non-overlapping clamped bands around each section seam
  const bands: { top: number; bottom: number; seam: SeamBand }[] = [];
  for (let i = 0; i < route.seams.length; i++) {
    const seam = route.seams[i];
    const prevBound = i === 0 ? startY + 24 : (route.seams[i - 1].seamY + seam.seamY) / 2;
    const nextBound =
      i === route.seams.length - 1 ? endY - 24 : (seam.seamY + route.seams[i + 1].seamY) / 2;
    const maxHalf = Math.max(24, Math.min(seam.bandHalfHeight, seam.seamY - prevBound - 8, nextBound - seam.seamY - 8));
    bands.push({
      top: seam.seamY - maxHalf,
      bottom: seam.seamY + maxHalf,
      seam,
    });
  }

  let x = firstPt.x;
  let y = startY;
  let direction: "vertical" | "horizontal" = "vertical";
  let facing: 1 | -1 = 1;
  let baseTilt = 0;
  let traveledDist = 0;

  let prevFocusY = startY;
  let prevPathY = startY;
  let currX = firstPt.x;
  let resolved = false;

  for (let i = 0; i < bands.length; i++) {
    const { top: bandTop, bottom: bandBottom, seam } = bands[i];

    // 1. Vertical segment leading down into this seam
    if (focusY <= bandTop) {
      const spanFocus = Math.max(1, bandTop - prevFocusY);
      const t = clamp((focusY - prevFocusY) / spanFocus, 0, 1);
      x = currX;
      y = prevPathY + (seam.seamY - prevPathY) * t;
      traveledDist += Math.abs(y - prevPathY);
      direction = "vertical";
      facing = currX > route.pageWidth * 0.5 ? 1 : -1;
      // Subtle anticipation lean when entering the turn (last 18% of vertical leg)
      const turnEase = t > 0.82 ? (t - 0.82) / 0.18 : 0;
      baseTilt = turnEase * (seam.heading === "right" ? 8 : -8);
      resolved = true;
      break;
    }

    traveledDist += Math.abs(seam.seamY - prevPathY);

    // 2. Horizontal crossing segment along seamY
    if (focusY <= bandBottom) {
      const t = clamp((focusY - bandTop) / Math.max(1, bandBottom - bandTop), 0, 1);
      // Gentle smoothstep at the very corners so entry/exit feels natural while staying scroll-locked
      const smoothT = t < 0.5 ? 0.5 * (t * 2) : 0.5 + 0.5 * ((t - 0.5) * 2);
      x = seam.fromX + (seam.toX - seam.fromX) * smoothT;
      y = seam.seamY;
      traveledDist += Math.abs(x - seam.fromX);
      direction = "horizontal";
      facing = seam.heading === "right" ? 1 : -1;
      // Smooth forward traverse lean (max 14 deg — never upside down)
      const edgeFade = Math.sin(t * Math.PI);
      baseTilt = (seam.heading === "right" ? 1 : -1) * (8 + 6 * edgeFade);
      resolved = true;
      break;
    }

    traveledDist += Math.abs(seam.toX - seam.fromX);
    prevFocusY = bandBottom;
    prevPathY = seam.seamY;
    currX = seam.toX;
  }

  // 3. Final vertical segment inside Contact
  if (!resolved) {
    const spanFocus = Math.max(1, endY - prevFocusY);
    const t = clamp((focusY - prevFocusY) / spanFocus, 0, 1);
    x = currX;
    y = prevPathY + (endY - prevPathY) * t;
    traveledDist += Math.abs(y - prevPathY);
    direction = "vertical";
    facing = currX > route.pageWidth * 0.5 ? 1 : -1;
    // Smooth recovery from the last turn
    const exitEase = t < 0.15 ? 1 - t / 0.15 : 0;
    baseTilt = exitEase * (facing === 1 ? 8 : -8);
  }

  const cadence = reducedMotion ? 0 : Math.sin(traveledDist * 0.085);
  const bobY = reducedMotion ? 0 : cadence * (direction === "vertical" ? 3.2 : 2.6);
  const swayDeg = reducedMotion ? 0 : cadence * (direction === "vertical" ? 3 : 2.2);

  return {
    x,
    y,
    facing,
    rotationDeg: baseTilt + swayDeg,
    bobY,
    direction,
    progress,
    traveledDist,
  };
}
