import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MapPin, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Destination, DestinationRegion, destinations } from '../data/destinations';
import { EDITORIAL_EASE, Reveal, SectionHeading } from './MotionPrimitives';
import { SafeImage } from './SafeImage';
import { WhatsAppButton } from './WhatsAppButton';

type RegionFilter = 'All' | DestinationRegion;
const regionFilters: RegionFilter[] = ['All', 'Uganda', 'Tanzania', 'Kenya'];

export function DestinationsSection() {
  const [selectedRegion, setSelectedRegion] = useState<RegionFilter>('All');
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);

  const visibleDestinations =
    selectedRegion === 'All'
      ? destinations
      : destinations.filter((d) => d.region === selectedRegion);

  useEffect(() => {
    if (!activeDestination) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveDestination(null);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeDestination]);

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="bg-[#F2EDE2] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading & Interactive Region Filter Bar */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="destinations-heading"
            kicker="Signature Destinations"
            title="Iconic landscapes across East Africa"
            description="Sample destinations you can explore with KTH Tours. Filter by country or select any destination to review highlights and inquire directly."
          />

          <div
            role="tablist"
            aria-label="Filter destinations by country"
            className="flex flex-wrap items-center gap-1 rounded-sm bg-[#FAF7F1] p-1 border border-[#163024]/10 self-start lg:self-auto"
          >
            {regionFilters.map((region) => {
              const isActive = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedRegion(region)}
                  className={`min-h-[38px] rounded-sm px-4 py-1.5 text-xs font-semibold tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#163024] text-[#FAF7F1]'
                      : 'text-[#434A42] hover:text-[#163024] hover:bg-[#163024]/5'
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Destination Card Grid */}
        <div
          id="destinations-grid"
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleDestinations.map((dest, index) => (
              <motion.article
                key={dest.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: EDITORIAL_EASE,
                }}
                className="group flex flex-col bg-[#FAF7F1] border border-[#163024]/10 rounded-sm overflow-hidden transition-shadow duration-300 hover:shadow-md"
              >
                {/* Image Slot */}
                <button
                  type="button"
                  onClick={() => setActiveDestination(dest)}
                  aria-label={`Explore ${dest.name}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
                >
                  <SafeImage
                    src={dest.imageUrl}
                    alt={dest.imageAlt}
                    objectPosition={dest.objectPosition}
                    containerClassName="h-full w-full"
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                    fallbackTitle={dest.name}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0F2219]/40 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"
                  />
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#5C635A]">
                    <span className="font-medium text-[#8A6525]">{dest.region}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dest.landscape}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-[#163024]">
                    {dest.name}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#434A42]">
                    {dest.shortDescription}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#163024]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveDestination(dest)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#163024] transition-colors hover:text-[#8A6525] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Explore</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    <WhatsAppButton
                      label="Inquire"
                      variant="link"
                      showIcon={false}
                      message={dest.inquiryMessage}
                      ariaLabel={`Inquire about ${dest.name} on WhatsApp`}
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <Reveal className="mt-10 text-center">
          <p className="text-xs text-[#5C635A]">
            Destinations shown are sample East African highlights. Routes and schedules are tailored upon inquiry.
          </p>
        </Reveal>
      </div>

      {/* Destination Detail Modal */}
      <AnimatePresence>
        {activeDestination && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveDestination(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="destination-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2219]/80 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm bg-[#FAF7F1] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveDestination(null)}
                aria-label="Close destination details"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#0F2219]/75 text-[#FAF7F1] transition-colors hover:bg-[#0F2219] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden">
                <SafeImage
                  src={activeDestination.imageUrl}
                  alt={activeDestination.imageAlt}
                  objectPosition={activeDestination.objectPosition}
                  containerClassName="h-full w-full"
                  fallbackTitle={activeDestination.name}
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C635A]">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#8A6525]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeDestination.region}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDestination.landscape}</span>
                </div>

                <h3
                  id="destination-modal-title"
                  className="mt-2 font-display text-3xl font-semibold text-[#163024] sm:text-4xl"
                >
                  {activeDestination.name}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#434A42]">
                  {activeDestination.editorialOverview}
                </p>

                <div className="mt-6 border-t border-[#163024]/12 pt-5">
                  <h4 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#8A6525] uppercase">
                    Typical Experience Highlights
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {activeDestination.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-[#1F241F]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B38A42]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#163024]/12 pt-6">
                  <WhatsAppButton
                    label={`Inquire about ${activeDestination.region}`}
                    variant="forest"
                    message={activeDestination.inquiryMessage}
                    ariaLabel={`Inquire about ${activeDestination.name} via WhatsApp`}
                  />
                  <a
                    href="#contact"
                    onClick={() => setActiveDestination(null)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#163024]/25 px-5 py-2.5 text-sm font-medium text-[#163024] transition-colors hover:border-[#163024] hover:bg-[#163024]/5 whitespace-nowrap shrink-0"
                  >
                    Use Contact Form
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
