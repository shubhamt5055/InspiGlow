import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window { __glowReady?: boolean; __lenis?: Lenis | null }
}

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobileOrTablet = () => typeof window !== 'undefined' && (window.innerWidth <= 1024 || 'ontouchstart' in window);

/* -------------------------------------------------------------------------- */
/*  Entry                                                                      */
/* -------------------------------------------------------------------------- */
export function initSite(opts: { smooth?: boolean } = {}) {
  window.__glowReady = true;

  imageFallbacks();
  const lenis = opts.smooth && !prefersReduced() && !isMobileOrTablet() ? initLenis() : null;
  window.__lenis = lenis;

  initNav();
  initAnchors(lenis);
  initMobileMenu(lenis);

  // Initialize Hero immediately so cards start rotating and are fully interactive
  initHero();

  // Safe initialization of active modules
  const safeRun = (fn: () => void, name: string) => {
    try { fn(); } catch (e) { console.warn(`[InspiGlow] Error in ${name}:`, e); }
  };

  safeRun(initSplitText, 'initSplitText');
  safeRun(initReveals, 'initReveals');
  safeRun(() => initCounters(false), 'initCounters');

  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* -------------------------------------------------------------------------- */
/*  Smooth scroll                                                              */
/* -------------------------------------------------------------------------- */
function initLenis() {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

function initAnchors(lenis: Lenis | null) {
  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      if (id === '#') { e.preventDefault(); return; }
      const target = id === '#top' ? document.body : $(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target as HTMLElement, { offset: id === '#top' ? 0 : -80, duration: 1.4 });
      else target.scrollIntoView({ behavior: 'auto' });
      history.replaceState(null, '', id);
    });
  });
}

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                 */
/* -------------------------------------------------------------------------- */
function initNav() {
  const nav = $('[data-nav]');
  if (!nav) return;
  const update = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  update();
  window.addEventListener('scroll', update, { passive: true });

  // Click / touch toggle support for button dropdown triggers (Academy, Location)
  const navItems = $$<HTMLElement>('[data-nav-item]', nav);
  const closeAllDropdowns = (except?: HTMLElement) => {
    navItems.forEach((item) => {
      if (item === except) return;
      item.classList.remove('is-open');
      const trig = $<HTMLButtonElement>('[data-nav-trigger]', item);
      trig?.setAttribute('aria-expanded', 'false');
    });
  };

  navItems.forEach((item) => {
    const trig = $<HTMLButtonElement>('[data-nav-trigger]', item);
    if (!trig) return;
    trig.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !item.classList.contains('is-open');
      closeAllDropdowns(item);
      item.classList.toggle('is-open', willOpen);
      trig.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target as Node)) closeAllDropdowns();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllDropdowns();
  });
}

function initMobileMenu(lenis: Lenis | null) {
  const btn = $<HTMLButtonElement>('[data-menu-btn]');
  const menu = $('[data-menu]');
  const close = $<HTMLButtonElement>('[data-menu-close]');
  if (!btn || !menu || !close) return;

  const setOpen = (open: boolean) => {
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      lenis?.stop();
      close.focus();
      const topItems = $$('#mobile-menu > ul > li');
      if (!prefersReduced() && !isMobileOrTablet()) {
        gsap.from(topItems, { y: 15, autoAlpha: 0, stagger: 0.03, duration: 0.35, ease: 'power2.out', clearProps: 'all' });
      } else {
        gsap.set(topItems, { clearProps: 'all', autoAlpha: 1 });
      }
    } else {
      lenis?.start();
      if (document.activeElement && menu.contains(document.activeElement)) {
        btn.focus();
      }
    }
  };
  btn.addEventListener('click', () => setOpen(true));
  close.addEventListener('click', () => setOpen(false));
  $$('[data-menu-link]', menu).forEach((l) => l.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setOpen(false); });
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && !menu.hidden) setOpen(false);
  }, { passive: true });
}

/* -------------------------------------------------------------------------- */
/*  Text splitting (word-level, preserves inline markup)                       */
/* -------------------------------------------------------------------------- */
function splitWords(el: HTMLElement): HTMLElement[] {
  if (el.dataset.splitDone) return $$('.split-word > span', el);
  const words: HTMLElement[] = [];
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const outer = document.createElement('span');
          outer.className = 'split-word';
          const inner = document.createElement('span');
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
          words.push(inner);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== 'BR') {
        walk(child);
      }
    });
  };
  // Keep the full sentence available to assistive tech.
  if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', el.textContent?.trim().replace(/\s+/g, ' ') ?? '');
  walk(el);
  $$('.split-word', el).forEach((w) => w.setAttribute('aria-hidden', 'true'));
  el.dataset.splitDone = '1';
  return words;
}

function initSplitText() {
  if (isMobileOrTablet()) {
    $$('[data-split]').forEach((el) => {
      const words = splitWords(el);
      gsap.set(words, { yPercent: 0, opacity: 1 });
    });
    return;
  }

  $$('[data-split]').forEach((el) => {
    if (el.closest('#top') || el.closest('[data-hero]')) return; // hero handled by its own timeline
    const words = splitWords(el);
    gsap.set(words, { yPercent: 110, opacity: 0 });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(words, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.045 }),
    });
  });
}

/* -------------------------------------------------------------------------- */
/*  Hero: orchestrated intro + continuous rotating arch + ScrollTrigger        */
/* -------------------------------------------------------------------------- */
function initHero() {
  const hero = $('[data-hero]');
  if (!hero) return;
  const heroSection = $('#top') || hero;
  const title = $('[data-split]', hero);
  const words = title ? splitWords(title) : [];
  const cards = $$('[data-hero-card]', hero);
  const intro = $$('[data-hero-intro]');
  const wheel = $<HTMLElement>('[data-hero-wheel]', hero);

  if (isMobileOrTablet()) {
    // Mobile & Tablet: everything is visible immediately without delay or hidden states
    if (title) gsap.set(title, { visibility: 'visible', opacity: 1 });
    gsap.set(words, { yPercent: 0, opacity: 1, visibility: 'visible' });
    gsap.set(cards, { scale: 1, autoAlpha: 1, visibility: 'visible' });
    gsap.set(intro, { autoAlpha: 1, y: 0, visibility: 'visible' });
    gsap.set('[data-hero-bg]', { scale: 1.1, autoAlpha: 0.35, visibility: 'visible' });
  } else {
    // Desktop: Ensure hero title, cards, and copy are immediately visible
    if (title) gsap.set(title, { visibility: 'visible', opacity: 1 });
    gsap.set(cards, { visibility: 'visible' });
    gsap.set(intro, { visibility: 'visible' });

    if (!prefersReduced()) {
      // Elegant entrance without blanking the screen
      gsap.fromTo(cards,
        { scale: 0.88, opacity: 0.35 },
        { scale: 1, opacity: 1, duration: 1.1, stagger: { each: 0.025, from: 'center' }, ease: 'expo.out' }
      );
      if (words.length) {
        gsap.fromTo(words,
          { yPercent: 70, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.0, stagger: 0.04, ease: 'expo.out' }
        );
      }
      if (intro.length) {
        gsap.fromTo(intro,
          { y: 15, opacity: 0.3 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: 'power2.out', delay: 0.15 }
        );
      }
      gsap.fromTo('[data-hero-bg]',
        { scale: 1.2, opacity: 0.1 },
        { scale: 1.1, opacity: 0.35, duration: 1.8, ease: 'power2.out' }
      );
    } else {
      gsap.set(cards, { scale: 1, opacity: 1 });
      gsap.set(words, { yPercent: 0, opacity: 1 });
      gsap.set(intro, { y: 0, opacity: 1 });
      gsap.set('[data-hero-bg]', { scale: 1.1, opacity: 0.35 });
    }

    // Background subtle parallax on scroll
    gsap.to('[data-hero-bg]', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: heroSection, start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  // Continuous smooth auto-rotation + Dragging + Scroll scrubbing
  if (wheel) {
    let currentAngle = 0;
    let targetAngle = 0;
    let isHovered = false;
    let isDragging = false;
    let startX = 0;
    let dragAngleStart = 0;
    let scrollRotationOffset = 0;

    // Continuous smooth auto-rotation speed (~10 degrees per second)
    const baseSpeed = 0.012; // deg per millisecond

    // Gentle slow-down on card hover so user can inspect any card easily
    cards.forEach((c) => {
      c.addEventListener('mouseenter', () => { isHovered = true; });
      c.addEventListener('mouseleave', () => { isHovered = false; });
      c.addEventListener('focus', () => { isHovered = true; });
      c.addEventListener('blur', () => { isHovered = false; });
    });

    // Interactive pointer drag / touch support
    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('button, a')) return;
      isDragging = true;
      startX = e.clientX;
      dragAngleStart = targetAngle;
      hero.style.cursor = 'grabbing';
      try { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); } catch {}
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      targetAngle = dragAngleStart + dx * 0.22;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      hero.style.cursor = '';
      try { (e.target as HTMLElement).releasePointerCapture?.(e.pointerId); } catch {}
    };

    hero.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    // ScrollTrigger: scrubs rotation dynamically with page scroll
    ScrollTrigger.create({
      trigger: heroSection,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        scrollRotationOffset = self.progress * 120;
      },
    });

    // 60/120fps RAF loop: directly writes CSS transform with zero GSAP conflict
    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      if (!isDragging) {
        // Continuous auto-rotation (slows down to 25% on hover)
        const speed = isHovered ? baseSpeed * 0.25 : baseSpeed;
        targetAngle += speed * dt;
      }

      // Smooth damping
      currentAngle += (targetAngle + scrollRotationOffset - currentAngle) * 0.12;

      // Direct transform setting ensures 100% reliable motion at all times
      wheel.style.transform = `rotate(${currentAngle % 360}deg)`;

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }
}

/* -------------------------------------------------------------------------- */
/*  Universal Scroll Reveal System (Applied to cards & content in all sections) */
/* -------------------------------------------------------------------------- */
function initReveals() {
  if (isMobileOrTablet() || prefersReduced()) {
    $$('[data-reveal], [data-scroll-reveal]').forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  // 1. Hero strip: revealed on load with a slight delay
  const strip = $$('#top [data-reveal]');
  if (strip.length) {
    gsap.fromTo(
      strip,
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, delay: 0.8, ease: 'power3.out' }
    );
  }

  // 2. Universal IntersectionObserver for all [data-reveal] & cards across all sections (excluding Hero)
  // Guarantees consistent on-scroll appearance for Pricing cards and every section's content
  const revealElements = $$('[data-reveal]:not(#top *), [data-scroll-reveal]:not(#top *)');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          target.classList.add('is-revealed');
          observer.unobserve(target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* -------------------------------------------------------------------------- */
/*  Numbers                                                                    */
/* -------------------------------------------------------------------------- */
function initCounters(immediate: boolean) {
  $$('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const fmt = (v: number) => v.toFixed(decimals);
    if (immediate) { el.textContent = fmt(end); return; }
    el.textContent = fmt(0);
    const obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => gsap.to(obj, { v: end, duration: 2, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(obj.v); } }),
    });
  });
}

/* -------------------------------------------------------------------------- */
function imageFallbacks() {
  $$<HTMLImageElement>('img').forEach((img) => {
    const fail = () => img.classList.add('img-fallback');
    if (img.complete && img.naturalWidth === 0 && img.src) fail();
    else img.addEventListener('error', fail, { once: true });
  });
}
