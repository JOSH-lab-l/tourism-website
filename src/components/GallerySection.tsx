import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { GalleryCategory, galleryCategories, galleryItems } from '../data/gallery';
import { EDITORIAL_EASE, SectionHeading } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  // Reset lightbox safely when category changes
  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#FAF7F1] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="gallery-heading"
            kicker="Visual Gallery"
            title="Moments from forest mist to golden plains"
            description="Select any photograph to open the full view. Use arrow keys or Escape to navigate seamlessly."
          />

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-[#163024]/10 bg-[#F2EDE2] p-1 self-start lg:self-auto"
          >
            {galleryCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`min-h-[38px] rounded-sm px-4 py-1.5 text-xs font-semibold tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#163024] text-[#FAF7F1]'
                      : 'text-[#434A42] hover:text-[#163024] hover:bg-[#163024]/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Asymmetric Photo Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => {
              const spanWide = activeCategory === 'All' && item.span === 'wide';
              return (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                  className={`group relative overflow-hidden rounded-sm bg-[#163024] ${
                    spanWide ? 'sm:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open image: ${item.title} — ${item.location}`}
                    className={`relative block w-full overflow-hidden text-left cursor-pointer ${
                      spanWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      objectPosition={item.objectPosition}
                      containerClassName="h-full w-full"
                      className="transition-transform duration-700 ease-out group-hover:scale-105"
                      fallbackTitle={item.title}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0F2219]/82 via-[#0F2219]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[#FAF7F1]">
                      <div>
                        <p className="text-xs tracking-[0.06em] text-[#DCC084]">
                          {item.location} · {item.category}
                        </p>
                        <p className="mt-0.5 font-display text-xl font-semibold sm:text-2xl">
                          {item.title}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#FAF7F1]/15 text-[#FAF7F1] backdrop-blur-sm transition-transform duration-200 group-hover:scale-105"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    </figcaption>
                  </button>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} image preview`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1711]/95 p-4 backdrop-blur-sm sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="fixed right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#FAF7F1]/12 text-[#FAF7F1] transition-colors hover:bg-[#FAF7F1]/25 cursor-pointer sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous Button */}
            {visibleItems.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous photograph"
                className="fixed left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm bg-[#FAF7F1]/12 text-[#FAF7F1] transition-colors hover:bg-[#FAF7F1]/25 cursor-pointer sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            {/* Next Button */}
            {visibleItems.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                aria-label="Next photograph"
                className="fixed right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm bg-[#FAF7F1]/12 text-[#FAF7F1] transition-colors hover:bg-[#FAF7F1]/25 cursor-pointer sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}

            {/* Image & Caption */}
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
            >
              <img
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[74vh] w-auto max-w-full rounded-sm object-contain shadow-2xl"
              />
              <div className="mt-5 flex w-full max-w-3xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-[#DCC084] uppercase">
                    {activeItem.location} · {activeItem.category}
                  </p>
                  <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#FAF7F1]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#FAF7F1]/75">{activeItem.caption}</p>
                </div>
                <span className="text-xs font-medium tabular-nums text-[#FAF7F1]/65 shrink-0">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
