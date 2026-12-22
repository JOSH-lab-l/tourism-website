import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { BrandMark } from './BrandMark';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { WhatsAppButton } from './WhatsAppButton';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const solidHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solidHeader
          ? 'bg-[#FAF7F1]/95 border-b border-[#163024]/12 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#0F2219]/65 via-[#0F2219]/25 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line modular Brand Mark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="inline-flex min-h-[44px] items-center shrink-0 focus-visible:outline-offset-4"
          aria-label={`${siteConfig.brand.name} — Back to top`}
        >
          <BrandMark tone={solidHeader ? 'dark' : 'light'} />
        </a>

        {/* Zone 2: Clean typographic navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`group relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                solidHeader
                  ? 'text-[#1F241F]/85 hover:text-[#163024]'
                  : 'text-[#FAF7F1]/90 hover:text-white'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                  solidHeader ? 'bg-[#B38A42]' : 'bg-[#DCC084]'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary WhatsApp Inquiry CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <WhatsAppButton
            label="WhatsApp"
            variant={solidHeader ? 'forest' : 'gold'}
            className="hidden sm:inline-flex min-h-[40px] px-4 py-2 text-xs font-semibold tracking-[0.04em] uppercase"
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-sm transition-colors lg:hidden ${
              solidHeader
                ? 'text-[#163024] hover:bg-[#163024]/8'
                : 'text-[#FAF7F1] hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="border-t border-[#163024]/10 bg-[#FAF7F1] px-5 pb-8 pt-4 shadow-lg lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#163024]/8">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center text-base font-medium text-[#163024] transition-colors hover:text-[#8A6525]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <WhatsAppButton
                label="Inquire on WhatsApp"
                variant="forest"
                className="w-full"
              />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
