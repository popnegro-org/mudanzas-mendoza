import { MapPin, ArrowRight, Building, Mountain, Search, Truck } from "lucide-react";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { destinations } from "../data/destinations";
import FormSection from "../components/FormSection";

interface DestinationsPageProps {
  handleNavigation: (slug: string) => void;
}

const REGION_META: Record<string, { icon: typeof MapPin; description: string }> = {
  "Gran Mendoza": {
    icon: Building,
    description:
      "Cobertura en los departamentos del oasis metropolitano, con tiempos de respuesta ágiles.",
  },
  "Zona Este y Valle de Uco": {
    icon: Mountain,
    description:
      "Traslados coordinados hacia el Este y el Valle de Uco, con logística pensada para rutas de altura y distancia.",
  },
  "Sur de Mendoza": {
    icon: Truck,
    description:
      "Conectamos San Rafael, General Alvear y Malargüe con el resto de la provincia y el país.",
  },
};

export default function DestinationsPage({ handleNavigation }: DestinationsPageProps) {
  const [query, setQuery] = useState("");
  const regions = Array.from(new Set(destinations.map((d) => d.region)));
  const normalizedQuery = query.trim().toLocaleLowerCase("es-AR");
  const departments = useMemo(
    () => destinations.filter((destination) => {
      if (destination.isDistrict) return false;
      if (!normalizedQuery) return true;
      const normalize = (value: string) =>
        value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es-AR");
      return [destination.name, destination.region, destination.heroSubheadline]
        .some((value) => normalize(value).includes(normalize(normalizedQuery)));
    }),
    [normalizedQuery],
  );

  return (
    <motion.div
      key="destinos-index"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white"
    >
      <div className="bg-slate-50 border-b border-slate-200 text-slate-600 py-3 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNavigation("")}
            className="hover:text-slate-900 transition-colors font-semibold cursor-pointer"
          >
            Inicio
          </button>
          <span>/</span>
          <span className="text-brand-green-600 font-semibold">Destinos y Cobertura</span>
        </div>
      </div>

      <section className="relative bg-white text-slate-800 overflow-hidden py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-green-500/10 border border-brand-green-500/20 text-brand-green-600 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            Cobertura en Mendoza
          </div>
          <h1 className="page-hero-title max-w-4xl mx-auto">
            Mudanzas y fletes en <span className="text-brand-green-600">Mendoza</span>: departamentos y distritos
          </h1>
          <p className="hero-description max-w-3xl mx-auto font-medium">
            Buscá tu localidad o departamento y consultá la disponibilidad del servicio según el origen, el destino y la fecha de tu mudanza.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="mx-auto max-w-2xl">
            <label htmlFor="destination-search" className="mb-2 block text-sm font-semibold text-slate-800">
              Buscar departamento o localidad
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                id="destination-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Ej. Maipú, San Rafael, Valle de Uco"
                className="min-h-12 w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-green-600 focus:ring-2 focus:ring-brand-green-600/20"
                autoComplete="off"
              />
            </div>
            <p className="mt-2 text-sm text-slate-500" aria-live="polite">
              {departments.length} {departments.length === 1 ? "destino encontrado" : "destinos encontrados"}
            </p>
          </div>
          {departments.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
              <h2 className="font-semibold text-slate-900">No encontramos ese destino</h2>
              <p className="mt-2 text-sm text-slate-600">Probá con otro nombre o consultanos para confirmar la cobertura.</p>
            </div>
          ) : regions.map((region) => {
            const meta = REGION_META[region] ?? {
              icon: MapPin,
              description: "Localidades de la zona incluidas en el índice. Consultá disponibilidad para tu recorrido.",
            };
            const Icon = meta.icon;
            const regionDeps = departments.filter((d) => d.region === region);
            if (regionDeps.length === 0) return null;

            return (
              <div key={region} className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-green-500/10 border border-brand-green-500/20 flex items-center justify-center text-brand-green-500 shrink-0">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">{region}</h2>
                    <p className="section-description mt-1 max-w-2xl">{meta.description}</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {regionDeps.map((dest) => (
                    <button
                      key={dest.slug}
                      type="button"
                      onClick={() => handleNavigation(dest.slug)}
                      className="destination-card-wrapper text-left group"
                    >
                      <div>
                        <h3 className="font-bold text-slate-800 group-hover:text-brand-green-600 transition-colors">
                          {dest.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">{dest.heroSubheadline}</p>
                      </div>
                      <span className="destination-card-cta-button mt-4">
                        Ver cobertura
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <FormSection
        title="¿Listo para planificar tu mudanza en Mendoza?"
        description="Completá el cotizador para consultar disponibilidad y coordinar el traslado según tu recorrido."
        className="py-16 bg-white border-t border-slate-200"
      />
    </motion.div>
  );
}
