import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BCM_LOGOS } from '../data/bcmData';

const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'About BCM', to: '/about' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-white/85 backdrop-blur-xl saturate-150 border-b border-black/[0.06]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 h-[72px] sm:h-20 flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4">
        {/* Left: Official Stacked BCM Zambia Logo */}
        <div className="flex items-center">
          <Link
            to="/"
            className="inline-flex items-center shrink-0 transition-opacity duration-150 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D213E] rounded-[4px]"
            aria-label="BCM Zambia — Return to Homepage"
          >
            <img
              src={BCM_LOGOS.navy}
              alt="BCM Zambia — Precision in Detail"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Centre: 4 Calm Direct Links */}
        <nav
          className="hidden md:flex items-center justify-center gap-8"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-7 text-[13.5px] font-medium transition-colors duration-150 ${
                  isActive ? 'text-[#1D213E]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#1D213E]"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Calm Text Action Matching Rest of Navigation & Mobile Toggle */}
        <div className="flex items-center justify-end gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center py-7 text-[13.5px] font-medium text-[#6E6E73] transition-colors duration-150 hover:text-[#1D1D1F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D213E] rounded-[4px]"
          >
            Book a Service
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-[6px] p-2 text-[#1D1D1F] hover:bg-black/[0.04] transition-colors duration-150 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Quiet Mobile Navigation Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-black/[0.06] bg-white/95 backdrop-blur-xl">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-4">
            <nav className="flex flex-col divide-y divide-black/[0.06]" aria-label="Mobile Navigation">
              {[
                { label: 'Home', to: '/', end: true },
                ...NAV_LINKS.map((link) => ({ ...link, end: false })),
                { label: 'Book a Service', to: '/contact', end: false },
              ].map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `py-3.5 text-[15px] font-medium transition-colors duration-150 ${
                      isActive ? 'text-[#1D213E]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
