"use client";

import { useState, useEffect, useSyncExternalStore } from "react";

/* ─── Sprite-sheet text ─── */
// Four 512×32 sheets covering ASCII 51 ('3') through 126 ('~'), 19 chars each.
const SPRITE_SHEETS = [
  { src: "/tex1_512x32_b9315d7550dc913a_0.png", startCode: 51  },
  { src: "/tex1_512x32_26c073ce7aadf652_0.png",  startCode: 70  },
  { src: "/tex1_512x32_4dabda3cb34b27dc_0.png",  startCode: 89  },
  { src: "/tex1_512x32_28fde9a0d7c7d4fd_0.png",  startCode: 108 },
] as const;

const SHEET_W = 512, SHEET_H = 32, CELL_W = 26, CELL_X0 = 1;

/* Per-glyph pixel bounds, measured once via canvas */
type GlyphBounds = { left: number; width: number };
const _cache = new Map<string, Promise<GlyphBounds[]>>();

function measureSheet(src: string): Promise<GlyphBounds[]> {
  if (!_cache.has(src)) {
    _cache.set(src, new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = SHEET_W; canvas.height = SHEET_H;
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(img, 0, 0);
        const data = ctx.getImageData(0, 0, SHEET_W, SHEET_H).data;
        const result: GlyphBounds[] = [];
        for (let i = 0; i < 19; i++) {
          const cx = CELL_X0 + i * CELL_W;
          let minX = CELL_W, maxX = -1;
          for (let y = 0; y < SHEET_H; y++)
            for (let x = 0; x < CELL_W; x++) {
              const a = data[((y * SHEET_W) + cx + x) * 4 + 3];
              if (a > 16) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); }
            }
          result.push(maxX < 0 ? { left: 0, width: CELL_W } : { left: minX, width: maxX - minX + 1 });
        }
        resolve(result);
      };
      img.onerror = () => resolve(Array(19).fill({ left: 0, width: CELL_W }));
      img.src = src;
    }));
  }
  return _cache.get(src)!;
}

/**
 * Renders text with the Wii sprite-sheet font.
 * Words wrap onto new lines when the container is too narrow; on one line the
 * spacing is identical to a fixed-width space glyph.
 */
export function WiiText({ text, scale = 1.3, gap = 3, glyphFilter = "invert(1)", justify = "center" }: {
  text: string; scale?: number; gap?: number; glyphFilter?: string; justify?: "center" | "flex-start";
}) {
  const [metrics, setMetrics] = useState<Map<string, GlyphBounds[]> | null>(null);
  const dispH = SHEET_H * scale;

  useEffect(() => {
    let cancelled = false;
    Promise.all(SPRITE_SHEETS.map(s => measureSheet(s.src).then(m => [s.src, m] as [string, GlyphBounds[]])))
      .then(entries => { if (!cancelled) setMetrics(new Map(entries)); });
    return () => { cancelled = true; };
  }, []);

  const glyph = (char: string, key: number) => {
    const code = char.charCodeAt(0);
    const sheet = SPRITE_SHEETS.find(s => code >= s.startCode && code < s.startCode + 19);
    if (!sheet) return <span key={key} style={{ display: "inline-block", width: dispH * 0.3, height: dispH }} />;
    const idx = code - sheet.startCode;
    const bounds = metrics?.get(sheet.src)?.[idx];
    const glyphL = bounds?.left ?? 0;
    const glyphW = bounds?.width ?? CELL_W;
    const bgX = -((CELL_X0 + idx * CELL_W + glyphL) * scale);
    return (
      <span key={key} style={{
        display: "inline-block", width: glyphW * scale, height: dispH, overflow: "hidden",
        backgroundImage: `url('${sheet.src}')`,
        backgroundSize: `${SHEET_W * scale}px ${SHEET_H * scale}px`,
        backgroundPosition: `${bgX}px 0`, backgroundRepeat: "no-repeat",
        filter: glyphFilter, flexShrink: 0,
      }} />
    );
  };

  return (
    <span aria-label={text} role="img" style={{
      display: "inline-flex", flexWrap: "wrap", alignItems: "center", justifyContent: justify,
      columnGap: dispH * 0.3 + 2 * gap * scale, rowGap: 4 * scale, maxWidth: "100%",
    }}>
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden style={{ display: "inline-flex", alignItems: "center", gap: gap * scale }}>
          {[...word].map(glyph)}
        </span>
      ))}
    </span>
  );
}

/* ─── Media query hook ─── */
// Returns null during server render / before hydration, then the live match.
export function useMediaQuery(query: string): boolean | null {
  return useSyncExternalStore(
    cb => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => null,
  );
}
