import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { themeConfig } from '../theme/theme.config';

/** Persistent WhatsApp entry point, shown after the visitor starts exploring the page. */
export default function WhatsAppWidget() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 240);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <a
      href={themeConfig.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      title="Consultar por WhatsApp"
      data-testid="floating-whatsapp"
      className={`floating-whatsapp-button${visible ? ' is-visible' : ''}`}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <MessageCircle aria-hidden="true" className="h-6 w-6 shrink-0" strokeWidth={2.2} />
      <span className="floating-whatsapp-label">Consultar por WhatsApp</span>
    </a>
  );
}
