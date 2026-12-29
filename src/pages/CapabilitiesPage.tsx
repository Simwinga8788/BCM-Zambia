import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ActionLink } from '../components/Button';
import { ParallaxPlate, RevealBlock } from '../components/Motion';
import { BCM_IMAGES, OPERATIONAL_SECTORS, RESTORATION_STAGES } from '../data/bcmData';
import { usePageMeta } from '../hooks/usePageMeta';

export function CapabilitiesPage() {
  usePageMeta(
    'Machines & Capabilities — BCM Zambia | Industrial Engineering',
    'Explore BCM Zambia’s four-stage component restoration workflow across surface preparation, dimensional recovery, precision machining, steel fabrication, and heavy equipment rebuilding.'
  );

  return (
    <>
      <PageHeader
        eyebrow="Machines & Capabilities"
        title="From worn assembly to restored component."
        description="How BCM Zambia’s workshop processes work in sequence to clean, recover, machine, fabricate, and rebuild heavy equipment components."
      />

      {/* 4-Stage Component Restoration Workflow */}
      <section className="bg-[#F5F5F7] py-24 lg:py-32 border-t border-black/[0.06]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <RevealBlock className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#9A744F] mb-2.5">Restoration Process</p>
            <h2 className="text-[2rem] sm:text-[2.5rem] font-semibold tracking-[-0.024em] text-[#1D1D1F] leading-[1.12]">
              Four connected workshop stages.
            </h2>
          </RevealBlock>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {RESTORATION_STAGES.map((item, idx) => (
              <RevealBlock key={item.stage} delayMs={idx * 70} className="h-full">
                <article className="h-full rounded-[8px] border border-black/[0.06] bg-white p-8 lg:p-10 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-black/[0.12] hover:shadow-[0_12px_30px_rgba(20,24,47,0.05)]">
                  <div>
                    <span className="text-[12.5px] font-medium text-[#9A744F]">{item.stage}</span>
                    <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.018em] text-[#1D1D1F] leading-[1.24]">
                      {item.title}
                    </h3>
                    <p className="mt-3.5 text-[15px] text-[#6E6E73] leading-[1.68]">
                      {item.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 text-[14px] text-[#1D1D1F]/80">
                      {item.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9A744F] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-black/[0.06] flex flex-wrap gap-2">
                    {item.services.map((svc) => (
                      <Link
                        key={svc.number}
                        to={`/services#service-${svc.number}`}
                        className="inline-flex items-center rounded-[5px] bg-[#F5F5F7] px-3 py-1.5 text-[12.5px] font-medium text-[#1D213E] hover:bg-[#1D213E] hover:text-white transition-colors duration-150"
                      >
                        {svc.title}
                      </Link>
                    ))}
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Large Clean Workshop Photography Showcase with Unified 4:3 Framing */}
      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <figure className="lg:col-span-6">
              <ParallaxPlate
                src={BCM_IMAGES.capabilitiesFabrication}
                alt="Welder fabricating heavy structural steel frame inside an industrial workshop"
                className="aspect-[4/3] w-full rounded-[8px] bg-[#F5F5F7]"
                imgClassName="object-center"
                speed={16}
              />
              <figcaption className="mt-3.5 text-[13px] text-[#6E6E73]">
                Structural steel fabrication, repair, and heavy assembly work.
              </figcaption>
            </figure>

            <figure className="lg:col-span-6">
              <ParallaxPlate
                src={BCM_IMAGES.capabilitiesWorkshop}
                alt="Heavy industrial steel engineering hall with overhead bridge cranes"
                className="aspect-[4/3] w-full rounded-[8px] bg-[#14182F]"
                imgClassName="object-center"
                speed={-14}
              />
              <figcaption className="mt-3.5 text-[13px] text-[#6E6E73]">
                Heavy industrial engineering bays supporting large-scale equipment restoration.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Sectors & Applications Summary on Light Surface (Clear Separation from Midnight Navy Footer) */}
      <section className="bg-[#F5F5F7] text-[#1D1D1F] py-24 lg:py-28 border-t border-black/[0.06]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-black/[0.08]">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#9A744F] mb-3">
                Sectors &amp; Applications
              </p>
              <h2 className="text-[2rem] sm:text-[2.5rem] font-semibold tracking-[-0.024em] text-[#1D1D1F] leading-[1.12]">
                Supporting technical teams across mining and heavy industry.
              </h2>
            </div>

            <div className="shrink-0">
              <ActionLink to="/contact" variant="navy" className="h-11 px-5">
                <span>Discuss technical capacity</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ActionLink>
            </div>
          </RevealBlock>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {OPERATIONAL_SECTORS.map((sector, idx) => (
              <RevealBlock key={sector.title} delayMs={idx * 65} className="space-y-2.5">
                <h3 className="text-[16px] font-semibold text-[#1D1D1F]">{sector.title}</h3>
                <p className="text-[14px] text-[#6E6E73] leading-[1.65]">{sector.description}</p>
              </RevealBlock>
            ))}
          </div>

          <RevealBlock delayMs={120}>
            <p className="mt-14 pt-8 border-t border-black/[0.08] text-[14px] text-[#6E6E73] max-w-2xl leading-[1.65]">
              For specific component dimensions, machining tolerances, or turnaround scheduling,
              contact our engineering team with your part particulars or drawings for a technical
              review.
            </p>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
