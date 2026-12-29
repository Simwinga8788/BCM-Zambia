import { Link } from 'react-router-dom';
import { BCM_CONTACT, BCM_LOGOS, BCM_SERVICES, BCM_SOCIALS, getWhatsAppUrl } from '../data/bcmData';
import { WhatsAppIcon } from './WhatsAppIcon';

function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#14182F] text-white border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 py-20 lg:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column with Official Stacked Transparent Logo */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              to="/"
              aria-label="BCM Zambia Home"
              className="inline-block transition-opacity duration-150 hover:opacity-90"
            >
              <img
                src={BCM_LOGOS.transparent}
                alt="BCM Zambia — Precision in Detail"
                className="h-24 sm:h-28 w-auto object-contain"
              />
            </Link>
            <p className="text-[13.5px] text-white/60 leading-[1.68] max-w-[300px]">
              Specialist heavy equipment component rebuilding, surface restoration, general
              machining, metal fabrication, and sandblasting in Zambia.
            </p>
            <address className="not-italic text-[13px] text-white/55 leading-[1.65] max-w-[310px] space-y-1.5">
              <div>
                {BCM_CONTACT.addressLine1}
                <br />
                {BCM_CONTACT.addressLine2}
              </div>
              <div>
                <a
                  href={`mailto:${BCM_CONTACT.email}`}
                  className="text-[#D5B292] hover:text-white transition-colors duration-150"
                >
                  {BCM_CONTACT.email}
                </a>
              </div>
            </address>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-[12px] font-medium tracking-[0.04em] text-[#D5B292]">
              Navigation
            </h2>
            <ul className="space-y-3 text-[13.5px] text-white/70">
              <li>
                <Link to="/" className="hover:text-white transition-colors duration-150">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors duration-150">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors duration-150">
                  About BCM
                </Link>
              </li>
              <li>
                <Link to="/capabilities" className="hover:text-white transition-colors duration-150">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors duration-150">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Six Confirmed Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[12px] font-medium tracking-[0.04em] text-[#D5B292]">
              Services
            </h2>
            <ul className="space-y-3 text-[13.5px] text-white/70">
              {BCM_SERVICES.map((service) => (
                <li key={service.number}>
                  <Link
                    to={`/services#service-${service.number}`}
                    className="hover:text-white transition-colors duration-150"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[12px] font-medium tracking-[0.04em] text-[#D5B292]">Socials</h2>
            <ul className="space-y-3.5 text-[13.5px] text-white/75">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors duration-150"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#4ADE80] shrink-0" />
                  <span>WhatsApp · {BCM_CONTACT.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BCM_SOCIALS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors duration-150"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#D5B292] shrink-0" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={BCM_SOCIALS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors duration-150"
                >
                  <FacebookIcon className="h-4 w-4 text-[#D5B292] shrink-0" />
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a
                  href={BCM_SOCIALS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors duration-150"
                >
                  <InstagramIcon className="h-4 w-4 text-[#D5B292] shrink-0" />
                  <span>Instagram</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Legal Row */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-white/45">
          <p>© 2026 BCM Zambia. Precision in Detail.</p>
          <p>{BCM_CONTACT.cityRegion}</p>
        </div>
      </div>
    </footer>
  );
}
