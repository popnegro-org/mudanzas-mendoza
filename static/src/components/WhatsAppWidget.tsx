import { MessageCircle } from 'lucide-react';
import { themeConfig } from '../theme/theme.config';

/** Compact, always-visible floating WhatsApp action. */
export default function WhatsAppWidget() {
  return (
    <a
      href={themeConfig.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      title="Consultar por WhatsApp"
      data-testid="floating-whatsapp"
      className="floating-whatsapp-button"
    >
      <MessageCircle aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
    </a>
  );
}
