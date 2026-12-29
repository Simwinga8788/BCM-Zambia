import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

/* Gentle Opacity Settle (Used on Interior Pages) */
interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  distance?: number;
}

export function RevealBlock({
  children,
  className = '',
  delayMs = 0,
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible || reduced ? 1 : 0,
        transition: reduced ? 'none' : `opacity 0.6s ease ${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* Smooth Fly-In From Left on Scroll */
interface FlyInLeftProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  distance?: number;
}

export function FlyInLeft({
  children,
  className = '',
  delayMs = 0,
  distance = 56,
}: FlyInLeftProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible || reduced ? 1 : 0,
        transform: visible || reduced ? 'translate3d(0, 0, 0)' : `translate3d(-${distance}px, 0, 0)`,
        transition: reduced
          ? 'none'
          : `opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        willChange: visible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

/* Continuous 60fps Scroll Parallax for Interior Plates */
interface ParallaxPlateProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
  loading?: 'lazy' | 'eager';
}

export function ParallaxPlate({
  src,
  alt,
  className = '',
  imgClassName = 'object-center',
  speed = 16,
  loading = 'lazy',
}: ParallaxPlateProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const centerDelta = (box.top + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2);
      const clamped = Math.max(-1, Math.min(1, centerDelta));
      const offsetY = clamped * speed;
      if (imgRef.current) {
        imgRef.current.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(1.06)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reduced, speed]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
        style={{
          transform: reduced ? 'none' : 'translate3d(0, 0, 0) scale(1.06)',
          willChange: reduced ? 'auto' : 'transform',
        }}
      />
    </div>
  );
}

/* Continuous Scroll-Scrubbed Typography Illumination + Live Bronze Reading Hairline */
interface ScrollStatementProps {
  lead: string;
  phrases: string[];
  className?: string;
}

export function ScrollStatement({ lead, phrases, className = '' }: ScrollStatementProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const compute = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.85;
      const end = vh * 0.22;
      const raw = (start - rect.top) / (start - end + rect.height * 0.35);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  const allWords = phrases.join(' ').split(' ');

  return (
    <div ref={containerRef}>
      <h2 className={className}>
        <span className="text-[#1D1D1F]">{lead} </span>
        {allWords.map((word, idx) => {
          const wordPoint = idx / Math.max(1, allWords.length);
          const lit = reduced ? 1 : Math.max(0, Math.min(1, (progress - wordPoint * 0.82) * 5.2));
          const opacity = 0.22 + lit * 0.78;

          return (
            <span
              key={`${word}-${idx}`}
              className="text-[#1D1D1F] transition-opacity duration-150"
              style={{ opacity }}
            >
              {word}{' '}
            </span>
          );
        })}
      </h2>

      {/* Synchronized Bronze Reading Hairline */}
      <div className="mt-8 h-[2px] w-full max-w-[260px] bg-black/[0.07] overflow-hidden rounded-full">
        <div
          className="h-full bg-[#9A744F] transition-[width] duration-75"
          style={{ width: `${Math.max(12, progress * 100)}%` }}
        />
      </div>
    </div>
  );
}

/* Cursor-Tracking Bronze Surface Spotlight Card (Zero Slide-In) */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
}

export function SpotlightCard({
  children,
  className = '',
  tone = 'light',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const backgroundGlow =
    tone === 'dark'
      ? `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(213, 178, 146, 0.34) 0%, rgba(213, 178, 146, 0.12) 42%, transparent 72%)`
      : `radial-gradient(340px circle at ${spot.x}px ${spot.y}px, rgba(154, 116, 79, 0.16), transparent 70%)`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: spot.active ? 1 : 0,
          background: backgroundGlow,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* Tactile Micro-Perspective + Scroll Lens Settle Frame (Zero Slide-In) */
interface TactileMediaFrameProps {
  src: string;
  alt: string;
  className?: string;
}

export function TactileMediaFrame({ src, alt, className = '' }: TactileMediaFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const el = frameRef.current;
        if (!el || !imgRef.current) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const t = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
        const scale = 1.045 - t * 0.045;
        imgRef.current.style.transform = `scale(${scale.toFixed(3)})`;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reduced || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    frameRef.current.style.transform = `perspective(1100px) rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 3.5).toFixed(2)}deg)`;
  };

  const handleLeave = () => {
    if (!frameRef.current) return;
    frameRef.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`overflow-hidden transition-transform duration-300 ease-out ${className}`}
      style={{ willChange: reduced ? 'auto' : 'transform' }}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center transition-transform duration-150"
      />
    </div>
  );
}

/* Subtle Tactile Magnetic Hover Wrapper */
interface MagneticPullProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticPull({ children, className = '', strength = 0.14 }: MagneticPullProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    const cx = Math.max(-4, Math.min(4, dx));
    const cy = Math.max(-3, Math.min(3, dy));
    ref.current.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-block transition-transform duration-200 ease-out ${className}`}
    >
      {children}
    </div>
  );
}
