"use client";

import { animate } from "motion/react";
import { useEffect, type RefObject } from "react";
import { isPhone, PHONE_CARD_SPRING, prefersReducedMotion } from "@/lib/motion";

/** Let go past this much of the sheet's height, or faster than this, and it closes. */
const DISMISS_DISTANCE = 0.25;
const DISMISS_VELOCITY = 0.5; // px per ms
/** A finger that rested this long before lifting wasn't flicking. */
const REST_MS = 100;

/**
 * The phone sheet's drag to close, as on iOS: with its content at the top, pulling down
 * moves the sheet with the finger (`paint`, 1 open → 0 gone). Let go far or fast enough
 * and `onDismiss` takes it from there; otherwise it springs back.
 *
 * Touch events, not pointer events: a scrolling box takes the pointer away, and only
 * cancelling the first `touchmove` keeps the browser from scrolling instead.
 */
export function useSheetDrag(
  sheet: RefObject<HTMLElement | null>,
  {
    paint,
    progress,
    closing,
    onDismiss,
  }: {
    paint: (progress: number) => void;
    /** What was last painted: a sheet still on its way in can't be dragged. */
    progress: RefObject<number>;
    closing: RefObject<boolean>;
    onDismiss: () => void;
  },
) {
  useEffect(() => {
    const el = sheet.current;
    if (!el) return;

    let start: { x: number; y: number } | null = null;
    let dragging = false;
    let last = { y: 0, time: 0 };
    let velocity = 0;
    let settling: ReturnType<typeof animate> | null = null;

    const settle = () => {
      if (prefersReducedMotion()) return paint(1);
      settling = animate(progress.current, 1, {
        ...PHONE_CARD_SPRING,
        onUpdate: (value) => {
          if (!closing.current) paint(value);
        },
      });
    };

    const release = (dismiss: boolean) => {
      const wasDragging = dragging;
      start = null;
      dragging = false;
      if (!wasDragging) return;
      if (dismiss) onDismiss();
      else settle();
    };

    const onStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      // A second finger ends the drag.
      if (event.touches.length > 1 || !touch) return release(false);
      if (!isPhone() || closing.current || progress.current < 1 || el.scrollTop > 0)
        return;
      settling?.stop();
      start = { x: touch.clientX, y: touch.clientY };
      last = { y: touch.clientY, time: event.timeStamp };
      velocity = 0;
    };

    const onMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!start || !touch) return;
      const x = touch.clientX - start.x;
      const y = touch.clientY - start.y;
      if (!dragging) {
        // Up is the content scrolling, sideways is a strip inside it.
        if (y <= 0 || Math.abs(x) > y) {
          start = null;
          return;
        }
        dragging = true;
      }
      event.preventDefault();
      const elapsed = event.timeStamp - last.time;
      if (elapsed > 0) velocity = (touch.clientY - last.y) / elapsed;
      last = { y: touch.clientY, time: event.timeStamp };
      paint(1 - Math.max(y, 0) / el.offsetHeight);
    };

    const onEnd = (event: TouchEvent) => {
      const speed = event.timeStamp - last.time > REST_MS ? 0 : velocity;
      const far = 1 - progress.current > DISMISS_DISTANCE;
      // Flicked back up: stay, however far it had come.
      release(speed > DISMISS_VELOCITY || (far && speed >= 0));
    };
    const onCancel = () => release(false);

    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchmove", onMove, { passive: false });
    el.addEventListener("touchend", onEnd);
    el.addEventListener("touchcancel", onCancel);
    return () => {
      settling?.stop();
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
      el.removeEventListener("touchcancel", onCancel);
    };
  }, [sheet, paint, progress, closing, onDismiss]);
}
