import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { buildMailtoUrl, buildWhatsAppUrl, formatInquiryMessage } from '../utils/whatsapp';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { WhatsAppButton } from './WhatsAppButton';

interface FormValues {
  name: string;
  email: string;
  topic: string;
  travelWindow: string;
  travelers: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  topic: 'General Travel Inquiry',
  travelWindow: '',
  travelers: '',
  message: '',
};

const topicOptions = [
  'General Travel Inquiry',
  'Wildlife Safaris',
  'Gorilla Trekking',
  'Cultural Experiences',
  'Nature & Adventure',
  'Scenic Getaways',
  'Bwindi Impenetrable Forest',
  'Queen Elizabeth National Park',
  'Murchison Falls National Park',
  'Lake Bunyonyi',
  'Serengeti National Park',
  'Maasai Mara',
];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.message.trim().length < 15) {
    errors.message = 'Please share a brief note about your trip (at least 15 characters).';
  }
  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedMessage(null);
      return;
    }

    const formatted = formatInquiryMessage({
      topic: values.topic,
      name: values.name.trim(),
      email: values.email.trim(),
      travelWindow: values.travelWindow.trim() || undefined,
      travelers: values.travelers.trim() || undefined,
      notes: values.message.trim(),
    });
    setPreparedMessage(formatted);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const hasMapUrl = siteConfig.contact.googleMapsEmbedUrl.trim().length > 0;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FAF7F1] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="contact-heading"
          kicker="Contact Us"
          title="Begin planning your East African journey"
          description="Reach out via WhatsApp or prepare your inquiry message below. All contact placeholders are centralized for straightforward updates."
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Configurable Contact Details & Map Area */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            <Reveal className="space-y-6 border-t border-[#163024]/15 pt-6">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F2EDE2] text-[#163024]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#8A6525] uppercase">
                    Phone &amp; WhatsApp
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#163024]">
                    {siteConfig.contact.phoneDisplay}
                  </p>
                  {siteConfig.contact.isPhonePlaceholder && (
                    <p className="mt-0.5 text-xs text-[#5C635A]">
                      Placeholder number — update in site configuration before launch.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F2EDE2] text-[#163024]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#8A6525] uppercase">
                    Email
                  </h3>
                  <p className="mt-1 break-all text-base font-medium text-[#163024]">
                    {siteConfig.contact.email}
                  </p>
                  {siteConfig.contact.isEmailPlaceholder && (
                    <p className="mt-0.5 text-xs text-[#5C635A]">
                      Placeholder email address pending official confirmation.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F2EDE2] text-[#163024]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#8A6525] uppercase">
                    Office Location
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#163024]">
                    {siteConfig.contact.officeLocation}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  variant="forest"
                  className="w-full sm:w-auto"
                />
              </div>
            </Reveal>

            {/* Configurable Google Maps Embed Area */}
            <Reveal delay={0.1} className="overflow-hidden rounded-sm border border-[#163024]/12">
              {hasMapUrl ? (
                <div className="aspect-[16/10] w-full bg-[#E7DFD0]">
                  <iframe
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    title={`${siteConfig.brand.name} office location map`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center bg-[#F2EDE2] px-6 text-center">
                  {/* Subtle topographic contours background */}
                  <svg
                    viewBox="0 0 400 250"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                    aria-hidden="true"
                    fill="none"
                  >
                    <path
                      d="M-20 190 Q90 120 195 160 T420 110"
                      stroke="#163024"
                      strokeWidth="0.9"
                      strokeOpacity="0.28"
                    />
                    <path
                      d="M-20 155 Q100 85 210 130 T420 80"
                      stroke="#163024"
                      strokeWidth="0.9"
                      strokeOpacity="0.22"
                    />
                    <path
                      d="M-20 220 Q120 160 220 195 T420 150"
                      stroke="#B38A42"
                      strokeWidth="0.9"
                      strokeOpacity="0.32"
                    />
                    <path
                      d="M-20 120 Q130 50 245 95 T420 45"
                      stroke="#163024"
                      strokeWidth="0.8"
                      strokeOpacity="0.16"
                    />
                  </svg>
                  <MapPin
                    className="relative mb-2.5 h-6 w-6 text-[#8A6525]"
                    aria-hidden="true"
                  />
                  <p className="relative font-display text-xl font-semibold text-[#163024]">
                    Google Maps Embed Area
                  </p>
                  <p className="relative mt-1.5 max-w-xs text-xs leading-relaxed text-[#5C635A]">
                    No office address is assumed yet. Add a Google Maps embed URL in{' '}
                    <span className="font-medium text-[#163024]">siteConfig.ts</span> once
                    the official location is confirmed.
                  </p>
                </div>
              )}
            </Reveal>
          </div>

          {/* Right Column: Validated Inquiry Form with Honest Client-Side Handoff */}
          <Reveal
            delay={0.08}
            className="rounded-sm border border-[#163024]/12 bg-[#FDFBF7] p-6 sm:p-9 lg:col-span-7"
          >
            <h3 className="font-display text-2xl font-semibold text-[#163024] sm:text-3xl">
              Prepare Your Inquiry
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#434A42]">
              Complete the details below to validate and compose your travel inquiry. Because
              this Phase 1 showcase runs without a backend server, submitting prepares your
              message to send directly via WhatsApp, email, or clipboard copy.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#163024] uppercase"
                  >
                    Full Name <span className="text-[#8A6525]">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, name: event.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Your name"
                    className={`mt-2 block min-h-[44px] w-full rounded-sm border bg-[#FAF7F1] px-3.5 py-2.5 text-sm text-[#1F241F] placeholder:text-[#5C635A]/70 transition-colors focus:border-[#163024] focus:outline-none ${
                      errors.name ? 'border-[#9B2C2C]' : 'border-[#163024]/20'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" role="alert" className="mt-1.5 text-xs font-medium text-[#9B2C2C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#163024] uppercase"
                  >
                    Email Address <span className="text-[#8A6525]">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, email: event.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@example.com"
                    className={`mt-2 block min-h-[44px] w-full rounded-sm border bg-[#FAF7F1] px-3.5 py-2.5 text-sm text-[#1F241F] placeholder:text-[#5C635A]/70 transition-colors focus:border-[#163024] focus:outline-none ${
                      errors.email ? 'border-[#9B2C2C]' : 'border-[#163024]/20'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" role="alert" className="mt-1.5 text-xs font-medium text-[#9B2C2C]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <label
                    htmlFor="inquiry-topic"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#163024] uppercase"
                  >
                    Interest
                  </label>
                  <select
                    id="inquiry-topic"
                    name="topic"
                    value={values.topic}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, topic: event.target.value }))
                    }
                    className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#163024]/20 bg-[#FAF7F1] px-3 py-2.5 text-sm text-[#1F241F] focus:border-[#163024] focus:outline-none"
                  >
                    {topicOptions.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-window"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#163024] uppercase"
                  >
                    Travel Timeframe
                  </label>
                  <input
                    id="inquiry-window"
                    name="travelWindow"
                    type="text"
                    value={values.travelWindow}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, travelWindow: event.target.value }))
                    }
                    placeholder="e.g. August 2027"
                    className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#163024]/20 bg-[#FAF7F1] px-3.5 py-2.5 text-sm text-[#1F241F] placeholder:text-[#5C635A]/70 focus:border-[#163024] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-travelers"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#163024] uppercase"
                  >
                    Travelers
                  </label>
                  <input
                    id="inquiry-travelers"
                    name="travelers"
                    type="text"
                    value={values.travelers}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, travelers: event.target.value }))
                    }
                    placeholder="e.g. 2 adults"
                    className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#163024]/20 bg-[#FAF7F1] px-3.5 py-2.5 text-sm text-[#1F241F] placeholder:text-[#5C635A]/70 focus:border-[#163024] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-semibold tracking-[0.06em] text-[#163024] uppercase"
                >
                  Tell Us About Your Trip <span className="text-[#8A6525]">*</span>
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, message: event.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Share the destinations, interests, or questions you have in mind..."
                  className={`mt-2 block w-full rounded-sm border bg-[#FAF7F1] px-3.5 py-2.5 text-sm leading-relaxed text-[#1F241F] placeholder:text-[#5C635A]/70 transition-colors focus:border-[#163024] focus:outline-none ${
                    errors.message ? 'border-[#9B2C2C]' : 'border-[#163024]/20'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" role="alert" className="mt-1.5 text-xs font-medium text-[#9B2C2C]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#163024] px-7 py-2.5 text-sm font-semibold text-[#FAF7F1] transition-colors hover:bg-[#1E4030] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Prepare Inquiry Message
                </button>
                <span className="text-xs text-[#5C635A]">
                  Validated locally — no data is stored on a server.
                </span>
              </div>
            </form>

            {/* Prepared Honest Handoff Panel */}
            {preparedMessage && (
              <div
                role="status"
                aria-live="polite"
                className="mt-7 rounded-sm border border-[#B38A42]/45 bg-[#F2EDE2] p-5"
              >
                <p className="text-sm font-semibold text-[#163024]">
                  Your inquiry message is ready to send.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#434A42]">
                  Nothing has been submitted to a server yet. Choose how you would like to
                  share this inquiry directly with {siteConfig.brand.name}:
                </p>

                <pre className="mt-3 max-h-40 overflow-auto whitespace-pre-wrap rounded-sm border border-[#163024]/10 bg-[#FAF7F1] p-3 font-sans text-xs leading-relaxed text-[#1F241F]">
                  {preparedMessage}
                </pre>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(preparedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm bg-[#163024] px-4 py-2 text-xs font-semibold text-[#FAF7F1] transition-colors hover:bg-[#1E4030] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Open in WhatsApp</span>
                  </a>

                  <a
                    href={buildMailtoUrl(`${siteConfig.brand.name} Inquiry: ${values.topic}`, preparedMessage)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm border border-[#163024]/30 bg-[#FAF7F1] px-4 py-2 text-xs font-semibold text-[#163024] transition-colors hover:border-[#163024] whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm border border-[#163024]/20 px-4 py-2 text-xs font-semibold text-[#163024] transition-colors hover:bg-[#163024]/5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 shrink-0 text-[#163024]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
