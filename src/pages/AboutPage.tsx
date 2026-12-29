import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ActionLink } from '../components/Button';
import { RevealBlock } from '../components/Motion';
import { ABOUT_PILLARS, BCM_IMAGES } from '../data/bcmData';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta(
    'About BCM — BCM Zambia | Industrial Engineering & Component Specialists',
    'Learn about BCM Zambia’s business focus, engineering approach, workshop operations, and commitment to workmanship in heavy equipment component restoration.'
  );

  return (
    <>
      <PageHeader
        eyebrow="About BCM Zambia"
        title="Precision in detail across industrial engineering."
        description="BCM Zambia is an industrial engineering and heavy equipment component restoration specialist supporting mining, plant, and heavy fleet operations."
      />

      {/* Full-Width Top Framed Photograph & 2-Column Company Overview */}
      <section className="bg-white pb-24 lg:pb-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <RevealBlock>
            <figure className="mb-16 lg:mb-24">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-[8px] border border-black/[0.06] bg-[#14182F]">
                <img
                  src={BCM_IMAGES.aboutEngine}
                  alt="Heavy-duty Caterpillar industrial diesel engine assembly with freshly fitted filtration and oil lines in workshop"
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-3.5 text-[13px] text-[#6E6E73]">
                Heavy-duty powertrain and mechanical component restoration in Zambia.
              </figcaption>
            </figure>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <RevealBlock className="lg:col-span-5">
              <h2 className="text-[1.75rem] sm:text-[2.15rem] font-semibold tracking-[-0.022em] text-[#1D1D1F] leading-[1.18]">
                Built around the practical realities of heavy equipment maintenance.
              </h2>
            </RevealBlock>

            <RevealBlock
              delayMs={90}
              className="lg:col-span-7 space-y-5 text-[16px] text-[#6E6E73] leading-[1.7]"
            >
              <p>
                Heavy mining and industrial equipment operates continuously under severe load,
                abrasion, and surface wear. Replacing major mechanical assemblies prematurely
                creates avoidable capital expense and extended supply lead times.
              </p>
              <p>
                BCM Zambia provides dedicated workshop restoration—bringing together heavy
                equipment component rebuilding, rod re-chroming, bearing seat metal spraying,
                general machining, metal fabrication, and sandblasting to return worn components to
                dependable service.
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Clean 2x2 Static Architectural Breakdown */}
      <section className="bg-[#F5F5F7] py-24 lg:py-32 border-t border-black/[0.06]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <RevealBlock className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#9A744F] mb-2.5">Operating Principles</p>
            <h2 className="text-[2rem] sm:text-[2.5rem] font-semibold tracking-[-0.024em] text-[#1D1D1F] leading-[1.12]">
              How BCM Zambia works.
            </h2>
          </RevealBlock>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_PILLARS.map((pillar, index) => (
              <RevealBlock key={pillar.title} delayMs={index * 65} className="h-full">
                <article className="h-full rounded-[8px] border border-black/[0.06] bg-white p-8 lg:p-10 transition-all duration-200 hover:border-black/[0.12] hover:shadow-[0_12px_30px_rgba(20,24,47,0.05)]">
                  <h3 className="text-[21px] font-semibold tracking-[-0.018em] text-[#1D1D1F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[15.5px] font-medium text-[#1D1D1F]/80 leading-[1.5]">
                    {pillar.summary}
                  </p>
                  <p className="mt-4 text-[14.5px] text-[#6E6E73] leading-[1.68]">{pillar.body}</p>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Corporate & Procurement Note */}
      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#9A744F] mb-2.5">
                Procurement &amp; Vendor Enquiries
              </p>
              <h2 className="text-[1.75rem] sm:text-[2.15rem] font-semibold tracking-[-0.022em] text-[#1D1D1F] leading-[1.18]">
                Direct engagement for engineering and procurement teams.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-[16px] text-[#6E6E73] leading-[1.7]">
                Formal company documentation, vendor onboarding particulars, and workshop site
                discussions are coordinated directly with mining, industrial, and procurement
                representatives upon enquiry.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <ActionLink to="/contact" variant="navy" className="h-11 px-5">
                  <span>Contact BCM Zambia</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ActionLink>
                <ActionLink to="/capabilities" variant="outline-dark" className="h-11 px-5">
                  <span>View capabilities</span>
                </ActionLink>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
