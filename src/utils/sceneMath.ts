export type ViewMode = 'hero' | 'case';

export interface PoseResult {
  x: number;
  y: number;
  s: number;
  isMobile: boolean;
}

export interface HeroFitResult {
  wmLeft: number;
  wmWidth: number;
  badgeLeft: number;
  badgeTop: number;
  scriptLeft: number;
}

export function isMobileViewport(width: number): boolean {
  return width <= 820;
}

/**
 * Computes exact transform for the 1440×810 photographic scene frame.
 */
export function computePose(
  mode: ViewMode,
  width: number,
  height: number,
  ticketHeight = 140,
  descHeight = 90
): PoseResult {
  const isMobile = isMobileViewport(width);

  if (isMobile) {
    if (mode === 'hero') {
      const s = Math.min(width / 650, (0.62 * height) / 810);
      return {
        s,
        x: width / 2 - 805 * s,
        y: height - 790 * s,
        isMobile: true,
      };
    }

    const navH = 0.022 * height + 42 + 22;
    const uiBottom = 62 + ticketHeight + 18 + Math.max(60, descHeight) + 14;
    const s = Math.min((width - 28) / 905, Math.max(0.2, (height - navH - uiBottom) / (762 - 95)));
    return {
      s,
      x: width / 2 - 720 * s,
      y: height - navH - 762 * s,
      isMobile: true,
    };
  }

  const cover = Math.max(width / 1440, height / 810);
  const u = Math.min(width / 1440, height / 900);

  if (mode === 'hero') {
    return {
      s: cover,
      x: (width - 1440 * cover) / 2,
      y: 0,
      isMobile: false,
    };
  }

  const top = 74 * u;
  const bottom = 42 * u;
  const fitV = (height - top - bottom) / (762 - 79);
  const fitH = (width - 420 * u) / 960;
  const fit = Math.min(fitV, fitH);
  if (fit >= cover) {
    return {
      s: cover,
      x: (width - 1440 * cover) / 2,
      y: Math.min(0, Math.max(height - 810 * cover, top - 79 * cover)),
      isMobile: false,
    };
  }

  return {
    s: fit,
    x: (width - 1440 * fit) / 2,
    y: top - 79 * fit + Math.max(0, (height - top - bottom - (762 - 79) * fit) / 2),
    isMobile: false,
  };
}

/**
 * Keeps hero wordmark, handwritten script, and lanyard badge within the visible viewport on desktop.
 */
export function computeHeroFit(pose: PoseResult, width: number, height: number): HeroFitResult {
  const { x, y, s } = pose;
  const vl = Math.max(0, -x / s);
  const vr = Math.min(1440, (width - x) / s);
  const pad = 18 / s;
  const vb = Math.min(810, (height - y) / s);

  return {
    wmLeft: vl + 0.6 * pad,
    wmWidth: vr - vl - 1.2 * pad,
    badgeLeft: Math.min(986, vr - pad - 417),
    badgeTop: Math.min(-165, vb - 56 / s - 935),
    scriptLeft: vl + pad + 70,
  };
}

/**
 * Eased playback rate curve so the 5.2s camera transition clip completes in ~1.75s.
 */
export function computePlaybackRate(currentTime: number, duration: number): number {
  if (!Number.isFinite(duration) || duration <= 0) return 1.8;
  const p = Math.min(Math.max(currentTime / duration, 0), 1);
  return Math.max(1.2, 1.8 + 2.4 * Math.sin(Math.PI * Math.min(p * 1.08, 1)));
}

export function formatCounter(index: number, total: number): string {
  const safeTotal = Math.max(1, total);
  const safeIndex = ((index % safeTotal) + safeTotal) % safeTotal;
  return `${String(safeIndex + 1).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}

export function nextCaseIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current + 1) % total;
}

export function prevCaseIndex(current: number): number | 'hero' {
  if (current <= 0) return 'hero';
  return current - 1;
}

export function computeViewportUnit(width: number, height: number): number {
  if (isMobileViewport(width)) {
    return width / 430;
  }
  return Math.min(width / 1440, height / 900);
}
