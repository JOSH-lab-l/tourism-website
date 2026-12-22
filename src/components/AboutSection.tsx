import { siteConfig } from '../config/siteConfig';
import { Reveal } from './MotionPrimitives';
import { SafeImage } from './SafeImage';
import { WhatsAppButton } from './WhatsAppButton';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAF7F1] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photograph */}
          <Reveal className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 overflow-hidden rounded-sm">
              <SafeImage
                src="/src/assets/images/dest_lake_bunyonyi_1797915048554.jpg"
                alt="Calm morning mist drifting over Lake Bunyonyi and terraced green hillsides"
                containerClassName="aspect-[4/3] lg:aspect-auto lg:h-full w-full"
                className="transition-transform duration-700 ease-out hover:scale-[1.03]"
                fallbackTitle="East African Highlands"
              />
            </div>
            <p className="mt-3 text-xs tracking-[0.04em] text-[#5C635A]">
              Quiet morning light across the highlands of southwestern Uganda.
            </p>
          </Reveal>

          {/* Company Introduction */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#8A6525] uppercase">
                About {siteConfig.brand.name}
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-[#163024]"
              >
                {siteConfig.about.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="mt-6 space-y-4 text-base leading-relaxed text-[#434A42]">
              {siteConfig.about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            {/* Mission & Vision with hairline separation (no nested cards or thick left bars) */}
            <Reveal
              delay={0.14}
              className="mt-10 grid grid-cols-1 gap-8 border-t border-[#163024]/12 pt-8 sm:grid-cols-2"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-[#163024]">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#434A42]">
                  {siteConfig.about.missionPlaceholder}
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#163024]">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#434A42]">
                  {siteConfig.about.visionPlaceholder}
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={0.2}
              className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#163024]/12 pt-7"
            >
              <p className="max-w-md text-xs leading-relaxed text-[#5C635A]">
                {siteConfig.about.editorialNote}
              </p>
              <WhatsAppButton
                label="Start a Conversation"
                variant="outline"
                message="Hello KTH Tours, I would like to learn more about your company and upcoming travel options."
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
