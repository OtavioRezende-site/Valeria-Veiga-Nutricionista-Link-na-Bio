import type { SVGProps } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export function WhatsAppIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return <FaWhatsapp aria-hidden="true" className={className} {...props} />;
}
