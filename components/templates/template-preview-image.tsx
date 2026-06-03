'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface TemplatePreviewImageProps {
  src: string;
  alt: string;
  className?: string;
  scrollDuration?: number;
  showScrollHint?: boolean;
}

/** ~80px/giây — cuộn chậm, dễ đọc toàn bộ thiệp */
function scrollDurationForDistance(px: number, baseSeconds: number): number {
  if (px <= 0) return 0;
  return Math.min(18, Math.max(baseSeconds, px / 80));
}

/** Cuộn bằng scrollTop (không dùng transform) — giữ ảnh nét khi animate, kể cả mobile/retina */
function animateScrollTop(el: HTMLElement, to: number, durationMs: number): () => void {
  const from = el.scrollTop;
  const delta = to - from;

  if (durationMs <= 0 || Math.abs(delta) < 1) {
    el.scrollTop = Math.round(to);
    return () => undefined;
  }

  const start = performance.now();
  let raf = 0;

  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / durationMs);
    el.scrollTop = Math.round(from + delta * t);
    if (t < 1) {
      raf = requestAnimationFrame(tick);
    } else {
      el.scrollTop = Math.round(to);
    }
  };

  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

export default function TemplatePreviewImage({
  src,
  alt,
  className,
  scrollDuration = 8,
  showScrollHint = true,
}: TemplatePreviewImageProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [maxScroll, setMaxScroll] = useState(0);
  const [canScroll, setCanScroll] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const cancelAnimRef = useRef<(() => void) | null>(null);

  const measure = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const scrollPx = Math.max(0, el.scrollHeight - el.clientHeight);
    setMaxScroll(scrollPx);
    setCanScroll(scrollPx > 8);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure, src]);

  const runScroll = useCallback(
    (to: number, durationSec: number) => {
      const el = scrollerRef.current;
      if (!el) return;
      cancelAnimRef.current?.();
      const durationMs = durationSec * 1000;
      cancelAnimRef.current = animateScrollTop(el, to, durationMs);
    },
    [],
  );

  const handleEnter = useCallback(() => {
    if (!canScroll) return;
    setHovered(true);
    cancelAnimRef.current?.();
    runScroll(maxScroll, scrollDurationForDistance(maxScroll, scrollDuration));
  }, [canScroll, maxScroll, scrollDuration, runScroll]);

  const handleLeave = useCallback(() => {
    setHovered(false);
    cancelAnimRef.current?.();
    runScroll(0, 0.7);
  }, [runScroll]);

  useEffect(() => {
    return () => cancelAnimRef.current?.();
  }, []);

  return (
    <div
      className={`relative w-full h-full bg-brand-secondary ${className ?? ''}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
    >
      <div
        ref={scrollerRef}
        className="template-preview-scroller absolute inset-0 overflow-y-auto overflow-x-hidden overscroll-contain"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {!imgError ? (
          <img
            src={src}
            alt={alt}
            draggable={false}
            decoding="async"
            loading="eager"
            className="block w-full h-auto max-w-none select-none pointer-events-none"
            style={{
              imageRendering: 'auto',
              WebkitBackfaceVisibility: 'hidden',
            }}
            onLoad={measure}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="min-h-full flex items-center justify-center bg-gradient-to-br from-brand-secondary to-blue-100 p-8">
            <span className="font-serif text-xl text-brand-primary/40 italic">WeddingLove</span>
          </div>
        )}
      </div>

      {showScrollHint && canScroll && !hovered && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-full bg-black/50 text-[10px] font-semibold text-white/95 whitespace-nowrap pointer-events-none shadow-sm">
          Di chuột để xem toàn bộ thiệp
        </div>
      )}
    </div>
  );
}
