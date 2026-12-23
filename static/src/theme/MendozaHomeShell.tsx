import SEO from '../components/SEO';
import Header from '../components/layout/Header';
import Footer from '../components/Footer';
import { services } from '../data/staticData';
import { destinations } from '../data/destinations';
import { MendozaHome } from './MendozaHome';

export default function MendozaHomeShell() {
  const onNavigate = (slug: string) => {
    let next = '/';
    if (slug === 'blog') next = '/blog';
    else if (slug === 'destinos') next = '/destinos';
    else if (slug === 'servicios') next = '/servicios';
    else if (slug.startsWith('blog/')) next = `/${slug}`;
    else if (services.some((service) => service.id === slug)) next = `/servicios/${slug}.html`;
    else if (destinations.some((destination) => destination.slug === slug)) next = `/mudanzas-mendoza/${slug}.html`;
    window.history.pushState({}, '', next);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans">
      <SEO
        title="Mudanzas en Mendoza | Guía, precios y servicios locales"
        description="Información para planificar mudanzas en Mendoza: precios, tiempos, servicios, fletes y cobertura por departamentos."
        canonicalUrl="https://mudanzasmendoza.com.ar/"
      />
      <Header activePage="" onNavigate={onNavigate} />
      <main className="flex-grow">
        <MendozaHome
          services={services}
          heroImage="/img/mudanzas-mendoza-header-lg.webp"
          heroImageAlt="Camiones preparados para servicios de mudanza en Mendoza"
        />
      </main>
      <Footer destinations={destinations} onNavigate={onNavigate} />
    </div>
  );
}
