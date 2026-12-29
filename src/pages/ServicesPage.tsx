import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ActionLink } from '../components/Button';
import { RevealBlock } from '../components/Motion';
import { BCM_SERVICES, type BcmService } from '../data/bcmData';
import { usePageMeta } from '../hooks/usePageMeta';

function LazyServiceVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster?: string;
  label: string;
  className: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (!reducedMotion && video.src) {
            void video.play().catch(() => {});
          }
        } else if (!video.paused) {
          video.pause();
        }
      },
      { rootMargin: '250px 0px', threshold: 0.05 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!shouldLoad || !video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    void video.play().catch(() => {});
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      poster={poster}
      aria-label={label}
      loop
      muted
      playsInline
      preload="none"
      className={className}
    />
  );
}

function ServiceCard({ service, index }: { service: BcmService; index: number }) {
  const enquiryPath = `/contact?service=${encodeURIComponent(service.title)}`;

  return (
    <RevealBlock delayMs={(index % 2) * 75} className="h-full">
      <article
        id={`service-${service.number}`}
        className="group scroll-mt-28 h-full flex flex-col overflow-hidden rounded-[10px] border border-black/[0.07] bg-white transition-all duration-200 hover:border-black/[0.15] hover:shadow-[0_18px_42px_rgba(20,24,47,0.08)]"
      >
        {/* Unified 16:10 Media Plate with Service Title & Category Inside (No Number) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#14182F]">
          {service.video ? (
            <LazyServiceVideo
              src={service.video}
              poster={service.videoPoster}
              label={service.imageAlt ?? service.title}
              className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${service.imagePosition ?? 'object-center'}`}
            />
          ) : service.image ? (
            <img
              src={service.image}
              alt={service.imageAlt ?? service.title}
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${service.imagePosition ?? 'object-center'}`}
            />
          ) : (
            <div
              className="h-full w-full bg-gradient-to-br from-[#23284A] via-[#14182F] to-[#0D1021]"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 82% 24%, rgba(213, 178, 146, 0.22), transparent 55%)',
              }}
              aria-hidden="true"
            />
          )}

          {/* Crisp Editorial Bottom Scrim for Effortless White Title Contrast */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,18,36,0.06) 0%, rgba(14,18,36,0.28) 52%, rgba(14,18,36,0.88) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Service Category & Title Overlaid Inside the Image (Zero Numbers) */}
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
            <p className="text-[12.5px] font-medium text-[#D5B292] tracking-[0.01em]">
              {service.category}
            </p>
            <h2 className="mt-1.5 text-[1.5rem] sm:text-[1.7rem] font-semibold tracking-[-0.022em] text-white leading-[1.16]">
              {service.title}
            </h2>
          </div>
        </div>

        {/* Clean Factual Scope Body */}
        <div className="flex-1 flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-[15px] text-[#1D1D1F]/85 leading-[1.66]">
              {service.detailedDescription}
            </p>

            <ul className="mt-5 space-y-2.5 text-[14px] text-[#6E6E73] leading-[1.55]">
              {service.scopePoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9A744F] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 pt-5 border-t border-black/[0.06]">
            <Link
              to={enquiryPath}
              className="group/link inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1D213E] hover:text-[#9A744F] transition-colors duration-150"
            >
              <span>Enquire about this service</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>
    </RevealBlock>
  );
}

export function ServicesPage() {
  usePageMeta(
    'Services — BCM Zambia | Industrial Engineering & Component Restoration',
    'BCM Zambia provides six specialist industrial engineering services: Components Rebuild for H.E., Rod Re-chroming, Bearing Seats Metal Spray, General Machining, Metal Fabrication, and Sandblasting.'
  );

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Specialist industrial engineering services."
        description="Heavy equipment component rebuilding, rod re-chroming, bearing seat metal spraying, general machining, metal fabrication, and sandblasting."
      />

      {/* Coherent 2-Column Visual Showcase Grid */}
      <section className="bg-[#F5F5F7] py-16 lg:py-24 border-t border-black/[0.06]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {BCM_SERVICES.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Clean Quotation Invitation */}
      <section className="bg-white py-20 lg:py-24 border-t border-black/[0.06]">
        <RevealBlock className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-[1.75rem] sm:text-[2rem] font-semibold tracking-[-0.022em] text-[#1D1D1F] leading-[1.18]">
              Ready to scope a component rebuild or workshop order?
            </h2>
            <p className="mt-3 text-[15.5px] text-[#6E6E73] leading-[1.6]">
              Share your component details and required service directly with our team.
            </p>
          </div>
          <div className="shrink-0">
            <ActionLink to="/contact" variant="navy" className="h-11 px-6">
              <span>Request a quotation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </ActionLink>
          </div>
        </RevealBlock>
      </section>
    </>
  );
}
