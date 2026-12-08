import { useEffect } from "react";
import { ASSETS } from "../config/assets";
import "../styles/minecraft-cursor.css";

const CURSOR_URLS = [
  ASSETS.minecraft.cursors.default,
  ASSETS.minecraft.cursors.pointer,
  ASSETS.minecraft.cursors.grab,
  ASSETS.minecraft.cursors.grabbing,
] as const;

const DRAGGABLE_SELECTOR = '.mc-idcard, [data-draggable="true"]';

/**
 * Global Minecraft Custom Cursor controller.
 *
 * - Activates strictly on fine-pointer hover devices (desktop / pointer tablets).
 * - Preloads all 4 PNG cursor assets once; falls back to OS cursors if any asset fails.
 * - Zero mousemove listeners, zero React state per pointer movement, zero DOM overlays.
 * - Integrates non-invasively with MinecraftIdCard drag via passive pointer listeners
 *   without touching Lanyard physics, gesture bindings, or pointer capture.
 */
export default function MinecraftCursor() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const root = document.documentElement;
    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    let cancelled = false;
    let assetsLoaded = false;

    const syncReadyClass = () => {
      if (finePointerMq.matches && assetsLoaded) {
        root.classList.add("mc-cursor-ready");
      } else {
        root.classList.remove("mc-cursor-ready", "mc-cursor-grabbing");
      }
    };

    // Preload all 4 cursor PNGs once before activating custom CSS cursors
    const preloadCursors = () => {
      let loadedCount = 0;
      let failed = false;

      CURSOR_URLS.forEach((src) => {
        const img = new Image();
        img.onload = () => {
          if (cancelled || failed) return;
          loadedCount += 1;
          if (loadedCount === CURSOR_URLS.length) {
            assetsLoaded = true;
            syncReadyClass();
          }
        };
        img.onerror = () => {
          failed = true;
          assetsLoaded = false;
          root.classList.remove("mc-cursor-ready", "mc-cursor-grabbing");
        };
        img.src = src;
      });
    };

    preloadCursors();

    // Non-invasive passive pointer listeners for instant grab -> grabbing feedback on Lanyard/draggables
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || !assetsLoaded) return;
      const target = e.target as Element | null;
      if (target?.closest(DRAGGABLE_SELECTOR)) {
        root.classList.add("mc-cursor-grabbing");
      }
    };

    const clearGrabbing = () => {
      root.classList.remove("mc-cursor-grabbing");
    };

    const onMediaChange = () => syncReadyClass();

    finePointerMq.addEventListener("change", onMediaChange);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", clearGrabbing, { passive: true });
    window.addEventListener("pointercancel", clearGrabbing, { passive: true });
    window.addEventListener("blur", clearGrabbing);

    return () => {
      cancelled = true;
      finePointerMq.removeEventListener("change", onMediaChange);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", clearGrabbing);
      window.removeEventListener("pointercancel", clearGrabbing);
      window.removeEventListener("blur", clearGrabbing);
      root.classList.remove("mc-cursor-ready", "mc-cursor-grabbing");
    };
  }, []);

  return null;
}
