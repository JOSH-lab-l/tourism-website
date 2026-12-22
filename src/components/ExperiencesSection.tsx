import { tourExperiences } from '../data/experiences';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { SafeImage } from './SafeImage';
import { WhatsAppButton } from './WhatsAppButton';

/**
 * Custom editorial woven-horizon artwork used for the Cultural Experiences card
 * so every experience slot has a distinct, cohesive visual without unverified stock photos.
 */
function CulturalArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#234334] via-[#183326] to-[#0F2219] p-8">
      <svg
        viewBox="0 0 360 270"
        className="h-full w-full max-w-[320px] opacity-90"
        aria-hidden="true"
        fill="none"
      >
        {/* Subtle geometric basketweave & horizon motifs in burnished gold and warm ivory */}
        <path
          d="M20 215 H340"
          stroke="#C8A258"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
        <path
          d="M55 215 L110 135 L165 215 M120 215 L180 110 L240 215 M195 215 L250 135 L305 215"
          stroke="#DCC084"
          strokeWidth="1.3"
          strokeOpacity="0.65"
        />
        <circle cx="180" cy="82" r="24" stroke="#C8A258" strokeWidth="1.2" strokeOpacity="0.7" />
        <circle cx="180" cy="82" r="10" stroke="#FAF7F1" strokeWidth="1" strokeOpacity="0.45" />
        {/* Rhythmic diamond lattice band */}
        {[40, 80, 120, 160, 200, 240, 280, 320].map((cx) => (
          <path
            key={cx}
            d={`M${cx} 228 L${cx + 12} 240 L${cx} 252 L${cx - 12} 240 Z`}
            stroke="#C8A258"
            strokeWidth="1"
            strokeOpacity="0.5"
          />
        ))}
        <path
          d="M20 258 H340"
          stroke="#FAF7F1"
          strokeWidth="0.75"
          strokeOpacity="0.25"
        />
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-5 text-center">
        <span className="font-display text-lg tracking-[0.06em] text-[#DCC084]/90">
          Craft, Rhythm &amp; Community
        </span>
      </div>
    </div>
  );
}

export function ExperiencesSection() {
  const featured = tourExperiences.filter((exp) => exp.featured);
  const secondary = tourExperiences.filter((exp) => !exp.featured);

  return (
    <section
      id="tours"
      aria-labelledby="tours-heading"
      className="bg-[#163024] py-20 text-[#FAF7F1] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="tours-heading"
            kicker="Tour Experiences"
            title="Journeys shaped around how you want to explore"
            description="Sample experience categories designed to be mixed and tailored. Contact us directly for personalized itinerary planning—no fixed public schedules or rates are listed in Phase 1."
            tone="light"
          />
          <Reveal>
            <WhatsAppButton
              label="Request Custom Ideas"
              variant="gold"
              message="Hello KTH Tours, I would like suggestions for a custom East African tour itinerary."
            />
          </Reveal>
        </div>

        {/* Row 1: Two large featured experiences */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {featured.map((exp, idx) => (
            <Reveal
              key={exp.id}
              delay={idx * 0.08}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#FAF7F1]/14 bg-[#1E4030]/45"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                {exp.imageUrl ? (
                  <SafeImage
                    src={exp.imageUrl}
                    alt={exp.imageAlt}
                    objectPosition={exp.objectPosition}
                    containerClassName="h-full w-full"
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                    fallbackTitle={exp.title}
                  />
                ) : (
                  <CulturalArtwork />
                )}
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-semibold tabular-nums text-[#DCC084]">
                    {exp.index}.
                  </span>
                  <h3 className="font-display text-3xl font-semibold leading-tight text-[#FAF7F1]">
                    {exp.title}
                  </h3>
                </div>

                <p className="mt-2 text-sm font-medium text-[#DCC084]/90">
                  {exp.subtitle}
                </p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#FAF7F1]/80 sm:text-base">
                  {exp.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF7F1]/12 pt-5">
                  <span className="text-xs text-[#FAF7F1]/70">
                    {exp.highlights.join(' · ')}
                  </span>
                  <WhatsAppButton
                    label="Inquire on WhatsApp"
                    variant="ivory"
                    className="min-h-[42px] px-4 py-2 text-xs font-semibold"
                    message={exp.inquiryMessage}
                    ariaLabel={`Inquire about ${exp.title} on WhatsApp`}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Row 2: Three balanced secondary experiences */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {secondary.map((exp, idx) => (
            <Reveal
              key={exp.id}
              delay={idx * 0.07}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#FAF7F1]/14 bg-[#1E4030]/35"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                {exp.imageUrl ? (
                  <SafeImage
                    src={exp.imageUrl}
                    alt={exp.imageAlt}
                    objectPosition={exp.objectPosition}
                    containerClassName="h-full w-full"
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                    fallbackTitle={exp.title}
                  />
                ) : (
                  <CulturalArtwork />
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-semibold tabular-nums text-[#DCC084]">
                    {exp.index}.
                  </span>
                  <h3 className="font-display text-2xl font-semibold leading-tight text-[#FAF7F1]">
                    {exp.title}
                  </h3>
                </div>

                <p className="mt-1.5 text-xs font-medium text-[#DCC084]/90">
                  {exp.subtitle}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#FAF7F1]/80">
                  {exp.description}
                </p>

                <div className="mt-6 border-t border-[#FAF7F1]/12 pt-4">
                  <WhatsAppButton
                    label="Inquire on WhatsApp"
                    variant="ivory"
                    className="w-full min-h-[42px] px-4 py-2 text-xs font-semibold"
                    message={exp.inquiryMessage}
                    ariaLabel={`Inquire about ${exp.title} on WhatsApp`}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
