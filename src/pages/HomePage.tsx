import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ActionLink } from '../components/Button';
import { TypewriterText } from '../components/TypewriterText';
import {
  FlyInLeft,
  ScrollStatement,
  SpotlightCard,
  TactileMediaFrame,
} from '../components/Motion';
import { BCM_IMAGES, BCM_SERVICES, BCM_VIDEOS, RESTORATION_STAGES } from '../data/bcmData';
import { usePageMeta } from '../hooks/usePageMeta';

const HERO_TYPEWRITER_WORDS = [
  'heavy equipment.',
  'heavy industry.',
  'mining fleets.',
  'lasting uptime.',
] as const;

const STAGE_LABELS = ['Prepare', 'Recover', 'Machine', 'Rebuild'] as const;

export function HomePage() {
  usePageMeta(
    'BCM Zambia — Industrial Engineering & Heavy Equipment Component Specialists',
    'BCM Zambia provides heavy equipment component rebuilding, rod re-chroming, bearing seats metal spray, general machining, metal fabrication, and sandblasting.'
  );

  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const currentStage = RESTORATION_STAGES[activeStageIdx];
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    const applyPlayback = () => {
      video.playbackRate = 0.5;
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mq.matches) {
        video.pause();
      }
    };

    applyPlayback();
    video.addEventListener('loadedmetadata', applyPlayback);
    video.addEventListener('play', applyPlayback);
    return () => {
      video.removeEventListener('loadedmetadata', applyPlayback);
      video.removeEventListener('play', applyPlayback);
    };
  }, []);

  return (
    <>
      {/* 1. Full-Bleed Widescreen Video Hero */}
      <section
        className="relative mt-[72px] sm:mt-20 min-h-[calc(100vh-72px)] sm:min-h-[calc(100vh-80px)] w-full overflow-hidden bg-[#0E1224] flex flex-col justify-end"
        aria-label="BCM Zambia — Precision in Detail"
      >
        <video
          ref={heroVideoRef}
          src={BCM_VIDEOS.hero}
          poster={BCM_IMAGES.heroPoster}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
        />

        {/* Restrained Editorial Scrim Preserving Crisp Video Clarity & Text Legibility */}
        <div
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(12,16,32,0.82) 0%, rgba(12,16,32,0.52) 44%, rgba(12,16,32,0.16) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,16,32,0.24) 0%, rgba(12,16,32,0.58) 44%, rgba(12,16,32,0.90) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
          style={{
            background: 'linear-gradient(180deg, rgba(12,16,32,0) 0%, rgba(12,16,32,0.78) 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10 pt-24 pb-16 lg:pb-24">
          <div className="max-w-[960px]">
            <h1 className="text-[2.35rem] sm:text-[3.35rem] lg:text-[4.15rem] font-semibold tracking-[-0.028em] text-white leading-[1.08]">
              Precision in detail.
              <br />
              <span className="inline-block sm:whitespace-nowrap">
                Built for{' '}
                <TypewriterText
                  words={HERO_TYPEWRITER_WORDS}
                  className="text-[#D5B292]"
                  typingMs={115}
                  deletingMs={65}
                  pauseMs={3600}
                />
              </span>
            </h1>

            <p className="mt-6 text-[16px] sm:text-[18px] text-white/80 leading-[1.58] max-w-[540px]">
              Specialist component rebuilding, precision machining, and industrial restoration for
              demanding equipment applications.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <ActionLink to="/services" variant="bronze" className="h-11 px-5">
                <span>Explore our services</span>
                <ArrowUpRight
                  className="h-4 w-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </ActionLink>
              <ActionLink to="/contact" variant="outline-light" className="h-11 px-5">
                <span>Contact our team</span>
                <ArrowRight
                  className="h-4 w-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ActionLink>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scroll-Scrubbed Editorial Statement with Smooth Fly-In from Left */}
      <section className="bg-white py-20 lg:py-28 overflow-x-clip">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <FlyInLeft className="max-w-[780px]">
            <ScrollStatement
              lead="Heavy equipment demands restoration without compromise."
              phrases={[
                'BCM Zambia rebuilds, re-chromes, metal sprays, machines, fabricates, and prepares',
                'critical industrial components so mining and engineering operations remain dependable.',
              ]}
              className="text-[1.35rem] sm:text-[1.65rem] lg:text-[2rem] font-semibold tracking-[-0.02em] leading-[1.35]"
            />

            <div className="mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1D213E] hover:text-[#9A744F] transition-colors duration-150"
              >
                <span>About BCM Zambia</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </FlyInLeft>
        </div>
      </section>

      {/* 3. Rich Midnight Navy Featured Core Services Band (3 Cards, Zero Number Counts) */}
      <section
        className="relative bg-[#14182F] py-24 lg:py-32 text-white overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 55% at 85% 0%, rgba(213, 178, 146, 0.12), transparent 68%)',
        }}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#D5B292] mb-2.5">Core Services</p>
              <h2 className="text-[2rem] sm:text-[2.5rem] font-semibold tracking-[-0.024em] text-white leading-[1.12]">
                Specialist industrial disciplines.
              </h2>
            </div>

            <Link
              to="/services"
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#D5B292] hover:text-white transition-colors duration-150 shrink-0"
            >
              <span>View all services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BCM_SERVICES.slice(0, 3).map((service) => (
              <SpotlightCard
                key={service.slug}
                tone="dark"
                className="group rounded-[10px] border border-white/[0.1] bg-[#1B203D]/90 transition-all duration-200 hover:-translate-y-1.5 hover:bg-[#22284B] hover:border-[#D5B292]/75 hover:shadow-[0_24px_54px_rgba(6,9,20,0.55)]"
              >
                {/* Expanding Top Champagne-Bronze Accent Hairline on Hover */}
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-[#D5B292] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <Link
                  to={`/services#service-${service.number}`}
                  className="h-full p-8 lg:p-9 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[12.5px] font-medium text-[#D5B292] tracking-[0.01em]">
                        {service.category}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-white/50 shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D5B292]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.015em] text-white leading-[1.26]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] text-white/70 leading-[1.64]">
                      {service.detailedDescription}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between text-[13px] font-medium text-white/60 group-hover:text-[#D5B292] transition-colors duration-150">
                    <span>Explore service</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Capabilities Showcase with Live Process Switcher & Tactile 3D Depth Plate */}
      <section className="bg-white py-24 lg:py-32 border-t border-black/[0.06]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#9A744F] mb-3">
                Machines &amp; Capabilities
              </p>
              <h2 className="text-[2rem] sm:text-[2.5rem] font-semibold tracking-[-0.024em] text-[#1D1D1F] leading-[1.12]">
                Coordinated workshop engineering, from preparation to handover.
              </h2>

              {/* Interactive Workshop Sequence Selector */}
              <div className="mt-7 space-y-4">
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Workshop process stages">
                  {RESTORATION_STAGES.map((stage, idx) => {
                    const active = idx === activeStageIdx;
                    return (
                      <button
                        key={stage.stage}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveStageIdx(idx)}
                        onMouseEnter={() => setActiveStageIdx(idx)}
                        className={`rounded-[5px] px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-[#1D213E] text-white'
                            : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]'
                        }`}
                      >
                        {STAGE_LABELS[idx] ?? stage.title}
                      </button>
                    );
                  })}
                </div>

                {/* Live Animated Bronze Progress Gauge */}
                <div className="h-[2px] w-full bg-black/[0.07] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#9A744F] transition-all duration-300 ease-out"
                    style={{
                      width: `${((activeStageIdx + 1) / RESTORATION_STAGES.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="min-h-[96px]">
                  <p className="text-[13.5px] font-semibold text-[#1D1D1F]">
                    {currentStage.title}
                  </p>
                  <p className="mt-1.5 text-[14.5px] text-[#6E6E73] leading-[1.62]">
                    {currentStage.summary}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ActionLink to="/capabilities" variant="navy" className="h-11 px-5">
                  <span>Explore capabilities</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ActionLink>
                <ActionLink to="/contact" variant="outline-dark" className="h-11 px-5">
                  <span>Contact our team</span>
                </ActionLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <figure>
                <TactileMediaFrame
                  src={BCM_IMAGES.homeOverhaul}
                  alt="Disassembled heavy-duty transmission, torque converter, planetary gears, and bell housing staged on a steel workshop overhaul bench"
                  className="aspect-[4/3] w-full rounded-[8px] border border-black/[0.06] bg-[#F5F5F7] shadow-[0_14px_38px_rgba(20,24,47,0.06)]"
                />
                <figcaption className="mt-3.5 text-[12.5px] text-[#6E6E73]">
                  Heavy drivetrain disassembly, component inspection, and precision rebuild
                  preparation.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
