import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { siteConfig, SocialLinkConfig } from '../config/siteConfig';
import { destinations } from '../data/destinations';
import { BrandMark } from './BrandMark';

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  );
}

function renderSocialIcon(platform: SocialLinkConfig['platform']) {
  switch (platform) {
    case 'instagram':
      return <Instagram className="h-4 w-4" aria-hidden="true" />;
    case 'facebook':
      return <Facebook className="h-4 w-4" aria-hidden="true" />;
    case 'youtube':
      return <Youtube className="h-4 w-4" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    case 'x':
    default:
      return <XIcon className="h-4 w-4" />;
  }
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0F2219] text-[#FAF7F1]">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-12 border-b border-[#FAF7F1]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-block">
              <BrandMark tone="light" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF7F1]/75">
              {siteConfig.brand.shortDescription}
            </p>

            {/* Configurable Social Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              {siteConfig.socialLinks.map((social) => {
                if (social.isConfigured && social.url) {
                  return (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${siteConfig.brand.name} on ${social.label}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#FAF7F1]/18 text-[#FAF7F1]/85 transition-colors hover:border-[#C8A258] hover:text-[#DCC084]"
                    >
                      {renderSocialIcon(social.platform)}
                    </a>
                  );
                }

                return (
                  <span
                    key={social.platform}
                    title={`${social.label} link not yet configured`}
                    aria-label={`${social.label} (coming soon)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#FAF7F1]/12 text-[#FAF7F1]/40"
                  >
                    {renderSocialIcon(social.platform)}
                  </span>
                );
              })}
            </div>
            <p className="mt-2.5 text-[11px] text-[#FAF7F1]/50">
              Social profile links can be added in site configuration when active.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#DCC084] uppercase">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#FAF7F1]/78 transition-colors hover:text-[#FAF7F1]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#DCC084] uppercase">
              Destinations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {destinations.map((dest) => (
                <li key={dest.id}>
                  <a
                    href="#destinations"
                    className="text-[#FAF7F1]/78 transition-colors hover:text-[#FAF7F1]"
                  >
                    {dest.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#DCC084] uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF7F1]/78">
              <li>
                <span className="block text-xs text-[#FAF7F1]/50">Phone &amp; WhatsApp</span>
                <span>{siteConfig.contact.phoneDisplay}</span>
              </li>
              <li>
                <span className="block text-xs text-[#FAF7F1]/50">Email</span>
                <span className="break-all">{siteConfig.contact.email}</span>
              </li>
              <li>
                <span className="block text-xs text-[#FAF7F1]/50">Office</span>
                <span>{siteConfig.contact.officeLocation}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-xs text-[#FAF7F1]/55 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p>{siteConfig.brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
