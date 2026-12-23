import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LanyardBadge } from './components/LanyardBadge';
import { LaptopScreens } from './components/LaptopScreens';
import { ResumeModal } from './components/ResumeModal';
import { ContactModal } from './components/ContactModal';
import { AboutPortfolioView } from './components/AboutPortfolioView';
import { PORTFOLIO_CASES, PROFILE, STUDIO_ASSETS } from './data/profile';
import {
  computeHeroFit,
  computePose,
  computeViewportUnit,
  formatCounter,
  isMobileViewport,
  nextCaseIndex,
  prevCaseIndex,
  ViewMode,
} from './utils/sceneMath';

const EASE_OUT = 'cubic-bezier(.2,.8,.2,1)';
const EASE_IN = 'cubic-bezier(.5,0,.75,0)';
const EASE_TAG = 'cubic-bezier(.3,1.5,.5,1)';
const EASE_GLIDE = 'cubic-bezier(.65,0,.35,1)';

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function App() {
  const [mode, setMode] = useState<ViewMode>('hero');
  const [caseIdx, setCaseIdx] = useState(0);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [cutBroken, setCutBroken] = useState(false);
  const [casePlateBroken, setCasePlateBroken] = useState(false);
  const [entranceReady, setEntranceReady] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const plateRef = useRef<HTMLDivElement | null>(null);
  const cutRef = useRef<HTMLDivElement | null>(null);
  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const casePlateRef = useRef<HTMLImageElement | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);
  const wmRef = useRef<SVGSVGElement | null>(null);
  const scriptRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const mWmRef = useRef<SVGSVGElement | null>(null);
  const mScriptRef = useRef<HTMLDivElement | null>(null);
  const mBadgeWrapRef = useRef<HTMLDivElement | null>(null);
  const ticketRef = useRef<HTMLDivElement | null>(null);
  const descRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLButtonElement | null>(null);
  const tagRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const modeRef = useRef<ViewMode>('hero');
  const caseIdxRef = useRef(0);
  const busyRef = useRef(false);
  const entranceDoneRef = useRef(false);
  const plateLoadedRef = useRef(false);
  const swayAnimRef = useRef<Animation | null>(null);
  const mSwayAnimRef = useRef<Animation | null>(null);
  const wheelLockRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number; inScreen: boolean } | null>(null);
  const aboutOpenRef = useRef(false);
  const resumeOpenRef = useRef(false);
  const contactOpenRef = useRef(false);

  modeRef.current = mode;
  caseIdxRef.current = caseIdx;
  aboutOpenRef.current = aboutOpen;
  resumeOpenRef.current = resumeOpen;
  contactOpenRef.current = contactOpen;

  const activeCase = PORTFOLIO_CASES[caseIdx];

  const syncViewportUnit = useCallback(() => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const n = computeViewportUnit(W, H);
    document.documentElement.style.setProperty('--n', `${n}px`);
    if (isMobileViewport(W)) {
      const mbs = (W * 0.27) / 582;
      document.documentElement.style.setProperty('--mbs', String(mbs));
    }
    const th = ticketRef.current?.offsetHeight || 150;
    document.documentElement.style.setProperty('--th', `${th}px`);
  }, []);

  const place = useCallback(
    (targetMode: ViewMode, withGlide = false, glideSec = 1.6) => {
      const frame = frameRef.current;
      const stage = stageRef.current;
      if (!frame || !stage) return;

      const W = window.innerWidth;
      const H = window.innerHeight;
      syncViewportUnit();

      const th = ticketRef.current?.offsetHeight || 150;
      const dh = descRef.current?.offsetHeight || 90;
      const pose = computePose(targetMode, W, H, th, dh);

      frame.classList.toggle('d-fade', !pose.isMobile);
      frame.classList.toggle('m-fade', pose.isMobile);
      frame.classList.toggle('m-case', targetMode === 'case');
      stage.classList.toggle('m-case', targetMode === 'case');

      if (withGlide && !prefersReducedMotion()) {
        frame.style.setProperty('--glide', `${glideSec}s`);
        frame.classList.add('glide');
      } else {
        frame.classList.remove('glide');
      }

      frame.style.transform = `translate3d(${pose.x}px, ${pose.y}px, 0) scale(${pose.s})`;

      if (!pose.isMobile && targetMode === 'hero') {
        const heroFit = computeHeroFit(pose, W, H);
        if (wmRef.current) {
          wmRef.current.style.left = `${heroFit.wmLeft}px`;
          wmRef.current.style.width = `${heroFit.wmWidth}px`;
        }
        if (badgeRef.current) {
          badgeRef.current.style.left = `${heroFit.badgeLeft}px`;
          badgeRef.current.style.top = `${heroFit.badgeTop}px`;
        }
        if (scriptRef.current) {
          scriptRef.current.style.left = `${heroFit.scriptLeft}px`;
        }
      }
    },
    [syncViewportUnit]
  );

  const startSway = useCallback(() => {
    if (prefersReducedMotion()) return;
    swayAnimRef.current?.cancel();
    mSwayAnimRef.current?.cancel();
    if (badgeRef.current) {
      swayAnimRef.current = badgeRef.current.animate(
        [{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }],
        {
          duration: 3200,
          iterations: Infinity,
          direction: 'alternate',
          easing: 'ease-in-out',
        }
      );
    }
    if (mBadgeWrapRef.current) {
      mSwayAnimRef.current = mBadgeWrapRef.current.animate(
        [{ transform: 'rotate(-1.2deg)' }, { transform: 'rotate(1.2deg)' }],
        {
          duration: 3400,
          iterations: Infinity,
          direction: 'alternate',
          easing: 'ease-in-out',
        }
      );
    }
  }, []);

  const triggerBadgeSwing = useCallback(() => {
    if (prefersReducedMotion() || modeRef.current !== 'hero' || !badgeRef.current) return;
    badgeRef.current.animate(
      [
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(-6deg)' },
        { transform: 'rotate(4deg)' },
        { transform: 'rotate(-2deg)' },
        { transform: 'rotate(0deg)' },
      ],
      { duration: 1400, easing: 'ease-out', composite: 'add' }
    );
  }, []);

  const revealStatic = useCallback(() => {
    setEntranceReady(true);
    const els: (HTMLElement | SVGElement | null)[] = [
      ...tagRefs.current,
      wmRef.current,
      scriptRef.current,
      badgeRef.current,
      mWmRef.current,
      mScriptRef.current,
      mBadgeWrapRef.current,
      hintRef.current,
    ];
    els.forEach((el) => {
      if (el) {
        el.classList.remove('pre');
        el.style.opacity = '';
      }
    });
  }, []);

  const runEntrance = useCallback(() => {
    if (entranceDoneRef.current) return;
    entranceDoneRef.current = true;
    const rm = prefersReducedMotion();
    if (rm) {
      revealStatic();
      return;
    }

    // Remove pre-hide right before Web Animations with fill: 'both'
    revealStatic();

    tagRefs.current.forEach((el, i) => {
      if (!el) return;
      el.animate(
        [
          { opacity: 0, transform: 'translateY(-40px) rotate(-4deg)' },
          { opacity: 1, transform: 'translateY(0) rotate(0deg)' },
        ],
        { duration: 700, delay: 120 + i * 80, easing: EASE_TAG, fill: 'both' }
      );
    });

    const wmTargets = [wmRef.current, mWmRef.current];
    wmTargets.forEach((el) => {
      el?.animate(
        [
          { opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' },
          { opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0 0)' },
        ],
        { duration: 1100, delay: 260, easing: EASE_OUT, fill: 'both' }
      );
    });

    const scriptTargets = [scriptRef.current, mScriptRef.current];
    scriptTargets.forEach((el) => {
      el?.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0 0 0 0)' },
        ],
        { duration: 900, delay: 980, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' }
      );
    });

    const badgeDrop = (el: HTMLElement | null, isDesktop: boolean) => {
      if (!el) return;
      const anim = el.animate(
        [
          { opacity: 0, transform: 'translateY(-120%) rotate(8deg)', offset: 0 },
          { opacity: 1, transform: 'translateY(0) rotate(-3deg)', offset: 0.6 },
          { opacity: 1, transform: 'translateY(0) rotate(1.6deg)', offset: 0.8 },
          { opacity: 1, transform: 'translateY(0) rotate(0deg)', offset: 1 },
        ],
        { duration: 1450, delay: 650, easing: EASE_OUT, fill: 'both' }
      );
      if (isDesktop) {
        anim.onfinish = () => {
          if (modeRef.current === 'hero') startSway();
        };
      }
    };

    badgeDrop(badgeRef.current, true);
    badgeDrop(mBadgeWrapRef.current, false);

    hintRef.current?.animate([{ opacity: 0 }, { opacity: 0.88 }], {
      duration: 600,
      delay: 1650,
      easing: EASE_OUT,
      fill: 'both',
    });
  }, [revealStatic, startSway]);

  const animateCaseIn = useCallback((isFirst: boolean) => {
    const rm = prefersReducedMotion();
    const ticket = ticketRef.current;
    const desc = descRef.current;
    const delayTicket = rm ? 0 : isFirst ? 140 : 0;
    const delayDesc = rm ? 0 : isFirst ? 240 : 80;

    if (ticket) {
      ticket.getAnimations().forEach((a) => a.cancel());
      if (rm) {
        ticket.style.opacity = '1';
        ticket.style.transform = '';
      } else {
        ticket.style.opacity = '1';
        ticket.animate(
          [
            { opacity: 0, transform: 'translateY(-60px) rotate(-6deg)', offset: 0 },
            { opacity: 1, transform: 'translateY(6px) rotate(1.2deg)', offset: 0.7 },
            { opacity: 1, transform: 'translateY(0) rotate(0deg)', offset: 1 },
          ],
          { duration: 780, delay: delayTicket, easing: EASE_OUT, fill: 'both' }
        );
      }
    }

    if (desc) {
      const children = Array.from(desc.children) as HTMLElement[];
      children.forEach((child, k) => {
        child.getAnimations().forEach((a) => a.cancel());
        if (rm) {
          child.style.opacity = '1';
          child.style.transform = '';
        } else {
          child.style.opacity = '1';
          child.animate(
            [
              { opacity: 0, transform: 'translateY(14px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            { duration: 580, delay: delayDesc + k * 70, easing: EASE_OUT, fill: 'both' }
          );
        }
      });
    }
  }, []);

  const animateCaseOut = useCallback(() => {
    const rm = prefersReducedMotion();
    const durScale = rm ? 0 : 1;
    if (ticketRef.current) {
      ticketRef.current.getAnimations().forEach((a) => a.cancel());
      ticketRef.current.animate(
        [
          { opacity: 1, transform: 'translateY(0) rotate(0deg)' },
          { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' },
        ],
        { duration: 360 * durScale, easing: EASE_IN, fill: 'forwards' }
      );
    }
    if (descRef.current) {
      const children = Array.from(descRef.current.children) as HTMLElement[];
      children.forEach((child, k) => {
        child.getAnimations().forEach((a) => a.cancel());
        child.animate(
          [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(-10px)' },
          ],
          { duration: 280 * durScale, delay: k * 40 * durScale, easing: EASE_IN, fill: 'forwards' }
        );
      });
    }
  }, []);

  const triggerFlash = useCallback((peak = 0.52, duration = 560) => {
    const flash = flashRef.current;
    if (!flash || prefersReducedMotion()) return;
    flash.getAnimations().forEach((a) => a.cancel());
    flash.animate([{ opacity: 0 }, { opacity: peak, offset: 0.25 }, { opacity: 0 }], {
      duration,
      easing: 'ease-out',
    });
  }, []);

  const arriveCase = useCallback(
    (targetIdx = 0) => {
      modeRef.current = 'case';
      setMode('case');
      setCaseIdx(targetIdx);
      document.body.classList.add('is-case');
      document.body.dataset.state = 'case';

      if (plateRef.current) plateRef.current.style.visibility = 'hidden';
      if (cutRef.current) cutRef.current.style.opacity = '0';
      [
        wmRef.current,
        scriptRef.current,
        badgeRef.current,
        mWmRef.current,
        mScriptRef.current,
        mBadgeWrapRef.current,
      ].forEach((el) => {
        if (el) {
          el.getAnimations().forEach((a) => a.cancel());
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
        }
      });
      if (casePlateRef.current) {
        casePlateRef.current.getAnimations().forEach((a) => a.cancel());
        casePlateRef.current.style.opacity = '1';
      }
      if (screenRef.current) {
        screenRef.current.getAnimations().forEach((a) => a.cancel());
        screenRef.current.style.opacity = '1';
        if (!prefersReducedMotion()) {
          screenRef.current.animate(
            [
              { opacity: 0, transform: 'scale(1.035)' },
              { opacity: 1, transform: 'scale(1)' },
            ],
            { duration: 640, easing: EASE_OUT, fill: 'both' }
          );
        }
      }

      triggerFlash(0.55, 600);
      requestAnimationFrame(() => {
        syncViewportUnit();
        animateCaseIn(true);
      });

      window.setTimeout(
        () => {
          busyRef.current = false;
          document.body.classList.remove('busy');
          frameRef.current?.classList.remove('glide');
        },
        prefersReducedMotion() ? 20 : 680
      );
    },
    [animateCaseIn, syncViewportUnit, triggerFlash]
  );

  const toCase = useCallback(
    async (targetIdx = 0) => {
      if (busyRef.current) return;
      if (modeRef.current === 'case') {
        if (targetIdx !== caseIdxRef.current) {
          busyRef.current = true;
          animateCaseOut();
          window.setTimeout(() => {
            setCaseIdx(targetIdx);
            triggerFlash(0.35, 420);
            requestAnimationFrame(() => animateCaseIn(false));
            window.setTimeout(() => {
              busyRef.current = false;
            }, 520);
          }, 340);
        }
        return;
      }

      busyRef.current = true;
      document.body.classList.add('busy');
      const rm = prefersReducedMotion();

      // heroOut
      swayAnimRef.current?.cancel();
      mSwayAnimRef.current?.cancel();
      if (!rm) {
        [wmRef.current, mWmRef.current].forEach((el) =>
          el?.animate(
            [
              { opacity: 1, transform: 'translateY(0)' },
              { opacity: 0, transform: 'translateY(-40px)' },
            ],
            { duration: 360, easing: EASE_IN, fill: 'forwards' }
          )
        );
        [scriptRef.current, mScriptRef.current].forEach((el) =>
          el?.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 280,
            easing: EASE_IN,
            fill: 'forwards',
          })
        );
        [badgeRef.current, mBadgeWrapRef.current].forEach((el) =>
          el?.animate(
            [
              { opacity: 1, transform: 'translateY(0) rotate(0deg)' },
              { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' },
            ],
            { duration: 380, easing: EASE_IN, fill: 'forwards' }
          )
        );
        await new Promise((r) => window.setTimeout(r, 320));
      }

      // Always glide cleanly into the person-free silver laptop casePlate
      if (plateRef.current) {
        plateRef.current.getAnimations().forEach((a) => a.cancel());
        if (rm) {
          plateRef.current.style.opacity = '0';
        } else {
          plateRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 420,
            easing: EASE_IN,
            fill: 'forwards',
          });
        }
      }
      if (cutRef.current) {
        cutRef.current.getAnimations().forEach((a) => a.cancel());
        if (rm) {
          cutRef.current.style.opacity = '0';
        } else {
          cutRef.current.animate(
            [
              { opacity: 1, transform: 'scale(1)' },
              { opacity: 0, transform: 'scale(1.06)' },
            ],
            {
              duration: 380,
              easing: EASE_IN,
              fill: 'forwards',
            }
          );
        }
      }

      place('case', !rm, 0.85);
      if (casePlateRef.current) {
        casePlateRef.current.getAnimations().forEach((a) => a.cancel());
        if (rm) {
          casePlateRef.current.style.opacity = '1';
        } else {
          casePlateRef.current.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 500,
            easing: EASE_OUT,
            fill: 'forwards',
          });
          await new Promise((r) => window.setTimeout(r, 520));
        }
      }
      arriveCase(targetIdx);
    },
    [animateCaseIn, animateCaseOut, arriveCase, place, triggerFlash]
  );

  const toHero = useCallback(async () => {
    if (busyRef.current || modeRef.current === 'hero') return;
    busyRef.current = true;
    document.body.classList.add('busy');
    const rm = prefersReducedMotion();

    animateCaseOut();
    if (screenRef.current) {
      screenRef.current.getAnimations().forEach((a) => a.cancel());
      if (rm) {
        screenRef.current.style.opacity = '0';
      } else {
        screenRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 280,
          easing: EASE_IN,
          fill: 'forwards',
        });
      }
    }

    modeRef.current = 'hero';
    setMode('hero');
    document.body.classList.remove('is-case');
    document.body.dataset.state = 'hero';

    place('hero', !rm, 0.9);

    if (plateRef.current) {
      plateRef.current.getAnimations().forEach((a) => a.cancel());
      plateRef.current.style.visibility = 'visible';
      plateRef.current.style.opacity = '1';
      if (!rm) {
        plateRef.current.animate(
          [
            { opacity: 0, transform: 'scale(1.1)', filter: 'blur(8px)' },
            { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
          ],
          { duration: 900, easing: EASE_OUT, fill: 'forwards' }
        );
      }
    }

    if (cutRef.current) {
      cutRef.current.getAnimations().forEach((a) => a.cancel());
      cutRef.current.style.transform = '';
      if (rm) {
        cutRef.current.style.opacity = '1';
      } else {
        cutRef.current.animate(
          [
            { opacity: 0, transform: 'scale(1.04)' },
            { opacity: 1, transform: 'scale(1)' },
          ],
          {
            duration: 700,
            delay: 140,
            easing: EASE_OUT,
            fill: 'forwards',
          }
        );
      }
    }

    if (casePlateRef.current) {
      casePlateRef.current.getAnimations().forEach((a) => a.cancel());
      if (rm) {
        casePlateRef.current.style.opacity = '0';
      } else {
        casePlateRef.current.animate(
          [
            { opacity: 1, filter: 'blur(0px)' },
            { opacity: 0, filter: 'blur(12px)' },
          ],
          { duration: 780, easing: EASE_GLIDE, fill: 'forwards' }
        );
      }
    }

    [
      wmRef.current,
      scriptRef.current,
      badgeRef.current,
      mWmRef.current,
      mScriptRef.current,
      mBadgeWrapRef.current,
    ].forEach((el) => {
      if (el) {
        el.style.visibility = 'visible';
        if (rm) el.style.opacity = '1';
      }
    });

    if (!rm) {
      window.setTimeout(() => {
        [wmRef.current, mWmRef.current].forEach((el) => {
          el?.getAnimations().forEach((a) => a.cancel());
          el?.animate(
            [
              { opacity: 0, transform: 'translateY(40px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            { duration: 700, easing: EASE_OUT, fill: 'forwards' }
          );
        });
        [scriptRef.current, mScriptRef.current].forEach((el) => {
          el?.getAnimations().forEach((a) => a.cancel());
          el?.animate(
            [
              { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
              { opacity: 1, clipPath: 'inset(0 0 0 0)' },
            ],
            { duration: 700, delay: 220, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }
          );
        });
        [badgeRef.current, mBadgeWrapRef.current].forEach((el, idx) => {
          el?.getAnimations().forEach((a) => a.cancel());
          const anim = el?.animate(
            [
              { opacity: 0, transform: 'translateY(-110%) rotate(6deg)', offset: 0 },
              { opacity: 1, transform: 'translateY(0) rotate(-2deg)', offset: 0.7 },
              { opacity: 1, transform: 'translateY(0) rotate(0deg)', offset: 1 },
            ],
            { duration: 1050, easing: EASE_OUT, fill: 'forwards' }
          );
          if (anim && idx === 0) {
            anim.onfinish = () => {
              if (modeRef.current === 'hero') startSway();
            };
          }
        });
      }, 220);
    }

    window.setTimeout(
      () => {
        busyRef.current = false;
        document.body.classList.remove('busy');
        frameRef.current?.classList.remove('glide');
      },
      rm ? 20 : 980
    );
  }, [animateCaseOut, place, startSway]);

  const swapTo = useCallback(
    (nextIdx: number) => {
      if (busyRef.current || modeRef.current !== 'case') return;
      if (nextIdx === caseIdxRef.current) return;
      busyRef.current = true;
      document.body.classList.add('busy');

      const rm = prefersReducedMotion();
      animateCaseOut();

      window.setTimeout(
        () => {
          setCaseIdx(nextIdx);
          triggerFlash(0.35, 420);
          requestAnimationFrame(() => {
            syncViewportUnit();
            animateCaseIn(false);
          });
          window.setTimeout(
            () => {
              busyRef.current = false;
              document.body.classList.remove('busy');
            },
            rm ? 20 : 520
          );
        },
        rm ? 0 : 350
      );
    },
    [animateCaseIn, animateCaseOut, syncViewportUnit, triggerFlash]
  );

  const handleNext = useCallback(() => {
    if (modeRef.current === 'hero') {
      void toCase(0);
    } else {
      swapTo(nextCaseIndex(caseIdxRef.current, PORTFOLIO_CASES.length));
    }
  }, [swapTo, toCase]);

  const handlePrev = useCallback(() => {
    if (modeRef.current !== 'case') return;
    const prev = prevCaseIndex(caseIdxRef.current);
    if (prev === 'hero') {
      void toHero();
    } else {
      swapTo(prev);
    }
  }, [swapTo, toHero]);

  // Initial mount: pose, font/portrait entrance, ?autostart=1
  useEffect(() => {
    document.body.dataset.state = 'hero';
    place('hero', false);

    const onResize = () => {
      place(modeRef.current, false);
    };
    window.addEventListener('resize', onResize);

    // Entrance gate: fonts + portrait or 2.5s cap + 4s failsafe
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const platePromise = new Promise<void>((resolve) => {
      if (plateLoadedRef.current || portraitImgRef.current?.complete) {
        resolve();
        return;
      }
      const img = portraitImgRef.current;
      if (!img) {
        resolve();
        return;
      }
      img.addEventListener('load', () => resolve(), { once: true });
      img.addEventListener('error', () => resolve(), { once: true });
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      revealStatic();
      place('case', false);
      arriveCase(0);
    } else {
      const cap = new Promise<void>((resolve) => window.setTimeout(resolve, 2500));
      Promise.race([Promise.all([fontsReady, platePromise]), cap]).then(() => {
        requestAnimationFrame(runEntrance);
      });
      const failsafe = window.setTimeout(runEntrance, 4000);
      return () => {
        window.removeEventListener('resize', onResize);
        clearTimeout(failsafe);
        swayAnimRef.current?.cancel();
        mSwayAnimRef.current?.cancel();
      };
    }

    return () => {
      window.removeEventListener('resize', onResize);
      swayAnimRef.current?.cancel();
      mSwayAnimRef.current?.cancel();
    };
  }, [arriveCase, place, revealStatic, runEntrance]);

  // Subtle 3D mouse-parallax depth on desktop hero
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (
        modeRef.current !== 'hero' ||
        isMobileViewport(window.innerWidth) ||
        prefersReducedMotion() ||
        aboutOpenRef.current ||
        resumeOpenRef.current ||
        contactOpenRef.current
      ) {
        return;
      }
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      if (wmRef.current) {
        wmRef.current.style.transform = `translate3d(${nx * -10}px, ${ny * -5}px, 0)`;
      }
      if (scriptRef.current) {
        scriptRef.current.style.transform = `rotate(-8deg) translate3d(${nx * 14}px, ${ny * 7}px, 0)`;
      }
      if (cutRef.current) {
        cutRef.current.style.transform = `translate3d(${nx * 6}px, ${ny * 3}px, 0)`;
      }
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Global wheel, keyboard, and touch navigation
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (aboutOpenRef.current || resumeOpenRef.current || contactOpenRef.current) return;
      if (Math.abs(e.deltaY) < 18) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 880) return;

      // Allow interacting with 3D canvas without accidentally skipping case
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-testid="stack-3d-canvas"]')) return;

      e.preventDefault();
      wheelLockRef.current = now;
      if (e.deltaY > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (resumeOpenRef.current || contactOpenRef.current) return;
      if (aboutOpenRef.current) {
        if (e.key === 'Escape') setAboutOpen(false);
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowRight' && modeRef.current === 'case') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowLeft' && modeRef.current === 'case') {
        e.preventDefault();
        handlePrev();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (aboutOpenRef.current || resumeOpenRef.current || contactOpenRef.current) return;
      const t = e.touches[0];
      const target = e.target as HTMLElement | null;
      touchStartRef.current = {
        x: t.clientX,
        y: t.clientY,
        inScreen: Boolean(target?.closest('[data-testid="stack-3d-canvas"]')),
      };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!touchStartRef.current || touchStartRef.current.inScreen) return;
      const t = e.changedTouches[0];
      const dx = touchStartRef.current.x - t.clientX;
      const dy = touchStartRef.current.y - t.clientY;
      touchStartRef.current = null;
      if (Math.abs(dy) >= 44 && Math.abs(dy) > Math.abs(dx)) {
        if (dy > 0) handleNext();
        else handlePrev();
      } else if (modeRef.current === 'case' && Math.abs(dx) >= 44) {
        if (dx > 0) handleNext();
        else handlePrev();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [handleNext, handlePrev]);

  // Keep body data-case synced for testability
  useEffect(() => {
    document.body.dataset.case = activeCase.id;
  }, [activeCase.id]);

  return (
    <div ref={stageRef} className="stage">
      {/* 1440x810 studio scene frame */}
      <div ref={frameRef} className="scene-frame d-fade">
        {/* Clean burgundy-to-cream studio backdrop */}
        <div
          ref={plateRef}
          className="hero-studio-bg masked-layer"
          aria-hidden="true"
        />

        {/* Wordmark behind Afjal Khan's portrait */}
        <svg
          ref={wmRef}
          className="wm-svg pre"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="wmGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="0.5" stopColor="#f8ece4" stopOpacity="0.9" />
              <stop offset="1" stopColor="#ead3c1" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <text
            x="14"
            y="214"
            textLength="1412"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#wmGrad)"
          >
            {PROFILE.wordmark}
          </text>
        </svg>

        {/* Afjal Khan real studio portrait centered over wordmark */}
        {!cutBroken && (
          <div ref={cutRef} className="hero-portrait-card">
            <img
              ref={portraitImgRef}
              src={PROFILE.photoUrl}
              alt="Afjal Khan — AI Engineer and Full Stack Developer"
              draggable={false}
              onLoad={() => {
                plateLoadedRef.current = true;
              }}
              onError={() => {
                plateLoadedRef.current = true;
                setCutBroken(true);
              }}
            />
            <div className="hero-portrait-caption">
              <strong>AI Engineer · Full Stack</strong>
              <span>Mumbai, India · B.Tech. 9.5 CGPA</span>
            </div>
          </div>
        )}

        {/* Hanging Lanyard Engineer ID Badge */}
        <LanyardBadge
          badgeRef={badgeRef}
          className="pre"
          style={{ left: 986, top: -165 }}
          onPointerEnterHit={triggerBadgeSwing}
        />

        {/* Handwritten script over wordmark */}
        <div ref={scriptRef} className="hero-script pre" aria-hidden="true">
          {PROFILE.scriptTag}
        </div>

        {/* Square-to-camera silver laptop case plate */}
        {!casePlateBroken && (
          <img
            ref={casePlateRef}
            className="caseplate-img masked-layer"
            src={STUDIO_ASSETS.casePlate}
            alt="Silver laptop centered in burgundy studio"
            referrerPolicy="no-referrer"
            draggable={false}
            onError={() => setCasePlateBroken(true)}
          />
        )}

        {/* Interactive Laptop Screen Viewport */}
        <div
          ref={screenRef}
          className="laptop-screen"
          data-testid="laptop-screen"
          aria-label={`${activeCase.ticketTitle} interactive showcase`}
        >
          {mode === 'case' && (
            <LaptopScreens
              activeCase={activeCase}
              onOpenResume={() => setResumeOpen(true)}
            />
          )}
          <div ref={flashRef} className="screen-flash" aria-hidden="true" />
        </div>
      </div>

      {/* Viewport-pinned UI layer */}
      <div className="ui-layer">
        {/* Top white hard-shadow rectangular nav tags */}
        <button
          ref={(el) => {
            tagRefs.current[0] = el;
          }}
          type="button"
          className={`nav-tag t1 ${entranceReady ? '' : 'pre'} ${mode === 'hero' && !aboutOpen ? 'is-active' : ''}`}
          onClick={() => {
            setAboutOpen(false);
            void toHero();
          }}
        >
          home
        </button>

        <button
          ref={(el) => {
            tagRefs.current[1] = el;
          }}
          type="button"
          className={`nav-tag t2 ${entranceReady ? '' : 'pre'} ${aboutOpen ? 'is-active' : ''}`}
          onClick={() => setAboutOpen(true)}
        >
          about
        </button>

        <button
          ref={(el) => {
            tagRefs.current[2] = el;
          }}
          type="button"
          className={`nav-tag t3 ${entranceReady ? '' : 'pre'} ${mode === 'case' && !aboutOpen ? 'is-active' : ''}`}
          onClick={() => {
            setAboutOpen(false);
            void toCase(0);
          }}
        >
          projects
        </button>

        <button
          ref={(el) => {
            tagRefs.current[3] = el;
          }}
          type="button"
          className={`nav-tag t4 ${entranceReady ? '' : 'pre'}`}
          onClick={() => setResumeOpen(true)}
        >
          resume
        </button>

        <button
          ref={(el) => {
            tagRefs.current[4] = el;
          }}
          type="button"
          className={`nav-tag t5 ${entranceReady ? '' : 'pre'}`}
          onClick={() => setContactOpen(true)}
        >
          contact
        </button>

        {/* Center logo shown in case mode */}
        <button
          type="button"
          className="center-logo"
          onClick={() => void toHero()}
          aria-label="Return to hero home"
        >
          {PROFILE.wordmark}
        </button>

        {/* Mobile-only hero wordmark, script, and lanyard badge */}
        <svg
          ref={mWmRef}
          className="m-only m-wm pre"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mWmGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="0.5" stopColor="#f8ece4" stopOpacity="0.9" />
              <stop offset="1" stopColor="#ead3c1" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <text
            x="10"
            y="206"
            textLength="1420"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#mWmGrad)"
            style={{
              fontFamily: '"Inter Tight", sans-serif',
              fontWeight: 900,
              fontSize: 256,
              letterSpacing: -6,
            }}
          >
            {PROFILE.wordmark}
          </text>
        </svg>

        <div ref={mScriptRef} className="m-only m-script pre" aria-hidden="true">
          {PROFILE.scriptTag}
        </div>

        <div className="m-only m-hero-portrait" aria-hidden="true">
          <img
            src={PROFILE.photoUrl}
            alt="Afjal Khan"
            draggable={false}
          />
        </div>

        <div ref={mBadgeWrapRef} className="m-only m-badge-host pre" aria-hidden="true">
          <div className="m-badge-inner">
            <LanyardBadge interactive={false} />
          </div>
        </div>

        {/* Scroll hint at bottom center */}
        <button
          ref={hintRef}
          type="button"
          className="scroll-hint pre"
          onClick={() => void toCase(0)}
          aria-label="Scroll into the work"
        >
          <span className="drip-line" aria-hidden="true" />
          <span>scroll into the work</span>
        </button>

        {/* Case mode: Punched paper ticket card (top-right) */}
        <div ref={ticketRef} className="case-ticket" aria-live="polite">
          <span className="punch tl" aria-hidden="true" />
          <span className="punch tr" aria-hidden="true" />
          <span className="punch bl" aria-hidden="true" />
          <span className="punch br" aria-hidden="true" />
          <h2>{activeCase.ticketTitle}</h2>
          <div className="ticket-rows">
            {activeCase.ticketRows.map((row) => (
              <div key={row} className="ticket-row">
                {row}
              </div>
            ))}
          </div>
        </div>

        {/* Case mode: Editorial description (left) */}
        <div ref={descRef} className="case-desc">
          <div className="k">{activeCase.keyLabel}</div>
          <p>{activeCase.description}</p>
          <div className="num">{formatCounter(caseIdx, PORTFOLIO_CASES.length)}</div>
          {activeCase.id === 'stack-3d' ? (
            <button
              type="button"
              className="case-link"
              onClick={() => setResumeOpen(true)}
            >
              <span>{activeCase.linkLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <a
              href={activeCase.linkUrl}
              target="_blank"
              rel="noreferrer"
              className="case-link"
            >
              <span>{activeCase.linkLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Case mode: Round prev / next buttons */}
        <button
          type="button"
          className={`nav-case prev ${caseIdx === 0 ? 'dim' : ''}`}
          onClick={handlePrev}
          aria-label={caseIdx === 0 ? 'Return to studio hero' : 'Previous case'}
        >
          <span className="c">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ width: 'calc(24 * var(--n))', height: 'calc(24 * var(--n))' }}
              aria-hidden="true"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </span>
          <span className="lbl">
            previous <br />
            case
          </span>
        </button>

        <button
          type="button"
          className="nav-case next"
          onClick={handleNext}
          aria-label="Next case"
        >
          <span className="c">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ width: 'calc(24 * var(--n))', height: 'calc(24 * var(--n))' }}
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
          <span className="lbl">
            next <br />
            case
          </span>
        </button>
      </div>

      {/* Full Editorial About, Summary, Tech Stack & Portfolio View */}
      {aboutOpen && (
        <AboutPortfolioView
          onBackToStudio={() => setAboutOpen(false)}
          onOpenProjectInLaptop={(idx) => {
            setAboutOpen(false);
            void toCase(idx);
          }}
          onOpenResume={() => setResumeOpen(true)}
          onOpenContact={() => setContactOpen(true)}
        />
      )}

      {/* Editorial Resume Dossier Modal */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Contact & Social Modal */}
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
