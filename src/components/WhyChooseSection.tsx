import { serviceValues } from '../data/values';
import { Reveal, SectionHeading } from './MotionPrimitives';

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="values-heading"
      className="border-y border-[#163024]/10 bg-[#F2EDE2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              id="values-heading"
              kicker="Why Travel With Us"
              title="An attentive approach to planning your journey"
              description="Good travel starts well before you leave home. We focus on thoughtful service fundamentals rather than inflated promises."
            />
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {serviceValues.map((value, idx) => (
              <Reveal
                key={value.index}
                delay={idx * 0.06}
                className="flex flex-col border-t border-[#163024]/18 pt-6"
              >
                <span className="text-xs font-semibold tabular-nums tracking-[0.14em] text-[#8A6525]">
                  {value.index}.
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#163024]">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#434A42]">
                  {value.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
