import { MessageCircle } from 'lucide-react';
import { ReactNode } from 'react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

type WhatsAppVariant = 'forest' | 'gold' | 'ivory' | 'outline' | 'link';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: WhatsAppVariant;
  className?: string;
  showIcon?: boolean;
  children?: ReactNode;
  ariaLabel?: string;
}

const variantClasses: Record<WhatsAppVariant, string> = {
  forest:
    'bg-[#163024] text-[#FAF7F1] hover:bg-[#1E4030] border border-[#163024] shadow-sm',
  gold:
    'bg-[#B38A42] text-[#0F2219] hover:bg-[#C8A258] border border-[#B38A42] font-semibold',
  ivory:
    'bg-[#FAF7F1] text-[#163024] hover:bg-[#F2EDE2] border border-[#FAF7F1]',
  outline:
    'bg-transparent text-[#163024] border border-[#163024]/30 hover:border-[#163024] hover:bg-[#163024]/5',
  link:
    'bg-transparent text-[#163024] hover:text-[#8A6525] p-0 border-0 underline decoration-[#B38A42]/60 underline-offset-4 hover:decoration-[#8A6525]',
};

/**
 * Reusable WhatsApp CTA that constructs a properly URL-encoded wa.me link
 * from the configurable placeholder number in `src/config/siteConfig.ts`.
 */
export function WhatsAppButton({
  message,
  label = 'Inquire on WhatsApp',
  variant = 'forest',
  className = '',
  showIcon = true,
  children,
  ariaLabel,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);
  const isLink = variant === 'link';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} (opens WhatsApp)`}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B38A42] ${
        isLink
          ? 'text-sm font-medium'
          : 'min-h-[44px] rounded-sm px-5 py-2.5 text-sm font-medium tracking-[0.01em]'
      } ${variantClasses[variant]} ${className}`}
    >
      {showIcon && <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children ?? label}</span>
    </a>
  );
}
