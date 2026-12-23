"use client";

import { useEffect } from "react";

/**
 * 最初の画面で下へスクロールすると、作品一覧まで一気に移動する（マウス・トラックパッド）。
 * タッチ端末では globals.css の scroll-snap が同じ役目をする。
 */
export default function OpeningJump({ targetId }: { targetId: string }) {
  useEffect(() => {
    let lockedUntil = 0;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return; // ピンチ拡大は妨げない
      const now = performance.now();
      if (now < lockedUntil) {
        event.preventDefault();
        return;
      }
      if (event.deltaY <= 0 || window.scrollY > 10) return;

      const target = document.getElementById(targetId);
      if (!target) return;
      event.preventDefault();
      lockedUntil = now + 900;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [targetId]);

  return null;
}
