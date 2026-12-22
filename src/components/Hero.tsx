import { motion } from 'framer-motion';
import { ArrowDown, Compass } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { SafeImage } from './SafeImage';
import { WhatsAppButton } from './WhatsAppButton';

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-[#0F2219]"
    >
      {/* Full-bleed cinematic East African landscape */}
      <div className="absolute inset-0">
        <SafeImage
          src="/src/assets/images/hero_savannah_sunrise_1797915044585.jpg"
          alt="Golden sunrise illuminating the East African savannah with acacia trees and giraffes"
          loading="eager"
          fetchPriority="high"
          containerClassName="h-full w-full"
          className="h-full w-full object-cover object-center scale-[1.02]"
          fallbackTitle={siteConfig.brand.name}
        />
        {/* Measured scrim for WCAG AA legibility across sky and sunlit grass */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F2219]/88 via-[#0F2219]/48 to-[#0F2219]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F2219]/75 via-[#0F2219]/28 to-transparent"
        />
      </div>

      {/* Hero Editorial Copy */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#DCC084] uppercase"
          >
            East African Safaris &amp; Journeys
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
            className="font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.015em] text-[#FAF7F1]"
          >
            Discover Africa. Experience the Extraordinary.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF7F1]/88 sm:text-lg"
          >
            Explore breathtaking landscapes, unforgettable wildlife encounters, and
            remarkable journeys with KTH Tours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: EDITORIAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#destinations"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#B38A42] px-7 py-3 text-sm font-semibold tracking-[0.02em] text-[#0F2219] transition-colors duration-200 hover:bg-[#C8A258] whitespace-nowrap shrink-0"
            >
              <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Explore Destinations</span>
            </a>

            <WhatsAppButton
              label="Plan Your Adventure"
              variant="ivory"
              className="min-h-[48px] px-7 py-3 bg-[#FAF7F1]/12 text-[#FAF7F1] border-[#FAF7F1]/45 hover:bg-[#FAF7F1] hover:text-[#163024]"
              message="Hello KTH Tours, I would like to start planning my African adventure."
            />
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About KTH Tours"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#FAF7F1]/75 uppercase transition-colors hover:text-[#DCC084] sm:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
