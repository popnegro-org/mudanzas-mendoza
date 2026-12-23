import { useEffect } from "react";

import { faqs } from "../data/staticData";
import { Destination, Service, BlogArticle } from "../types";
import { themeConfig } from "../theme/theme.config";

interface SEOProps {
  title: string;
  description: string;
  canonicalUrl: string;
  isLocalPage?: boolean;
  destinationData?: Destination;
  serviceData?: Service;
  blogArticleData?: BlogArticle;
}

const serviceSpecificFAQs = new Map<string, { q: string; a: string }[]>([
  [
    "mudanzas-urgentes",
    [
      {
        q: "¿Ofrecen mudanzas de urgencia hoy mismo en Mendoza?",
        a: "Sí, disponemos de vehículos de guardia y peones de carga de respuesta veloz listos para programar traslados urgentes y fletes en el acto en toda la provincia.",
      },
      {
        q: "¿Cuánto tardan en llegar para un flete exprés?",
        a: "Por lo general, nuestras unidades de guardia pueden presentarse en tu domicilio en menos de 2 horas en zonas del Gran Mendoza, sujeto a disponibilidad inmediata.",
      },
    ],
  ],
  [
    "mudanzas-24-horas",
    [
      {
        q: "¿Es posible programar una mudanza de noche o durante un feriado?",
        a: "Efectivamente. Ofrecemos servicios de mudanza las 24 horas, incluyendo horarios nocturnos, fines de semana y feriados, ideal para no interrumpir tu jornada de trabajo comercial.",
      },
      {
        q: "¿El servicio nocturno tiene algún costo adicional?",
        a: "Los traslados nocturnos o en días feriados cuentan con tarifas diferenciales transparentes que se especifican y acuerdan por adelantado en tu cotización.",
      },
    ],
  ],
  [
    "mudanzas-residenciales",
    [
      {
        q: "¿Qué incluye el servicio de mudanza residencial en Mendoza?",
        a: "Incluye el traslado seguro en camión furgón cerrado, personal de carga y descarga calificado, seguro de carga de tránsito, y protección de muebles grandes con mantas de embalaje y fajas.",
      },
      {
        q: "¿Realizan mudanzas en dúplex, departamentos y barrios privados?",
        a: "Sí, nos especializamos en mudanzas familiares completas para todo tipo de residencias, incluyendo departamentos con accesos complejos y barrios cerrados con normativas de ingreso estrictas.",
      },
    ],
  ],
  [
    "transporte-de-muebles",
    [
      {
        q: "¿Hacen fletes para trasladar un solo mueble pesado?",
        a: "Sí, realizamos transporte de muebles individuales pesados o delicados como heladeras, sillones, mesas de pool, pianos o armarios, utilizando técnicas de sujeción seguras.",
      },
      {
        q: "¿Incluyen el desarme y armado de muebles de dormitorio?",
        a: "Sí, nuestro equipo cuenta con herramientas para desarmar y armar camas, roperos, placares o escritorios de forma rápida y profesional durante el traslado.",
      },
    ],
  ],
  [
    "traslado-de-offices",
    [
      {
        q: "¿Hacen mudanzas comerciales fuera del horario de oficina?",
        a: "Sí, planificamos traslados de oficinas y comercios de noche o durante los fines de semana para evitar frenar la productividad comercial o atención de tu empresa.",
      },
      {
        q: "¿Cómo protegen los equipos de computación y servidores?",
        a: "Utilizamos embalajes amortiguadores de alta resistencia y plástico de burbujas de alta densidad para resguardar racks, computadoras, monitores y documentación sensible.",
      },
    ],
  ],
  [
    "guardamuebles-mendoza",
    [
      {
        q: "¿Cuentan con depósitos de guardamuebles vigilados en Mendoza?",
        a: "Sí, disponemos de depósitos y guardamuebles secos, individuales, cerrados y monitoreados las 24 horas mediante sistemas de cámaras de seguridad y control de acceso.",
      },
      {
        q: "¿Cuál es el tiempo mínimo de alquiler de un guardamuebles?",
        a: "Ofrecemos alquiler flexible sin contratos a largo plazo. Podés almacenar tus pertenencias por días, semanas, meses o el tiempo exacto que dure tu mudanza o reforma.",
      },
    ],
  ],
  [
    "embalaje-y-desarme",
    [
      {
        q: "¿Qué materiales de embalaje profesional utilizan?",
        a: "Empleamos cajas de cartón corrugado de alta resistencia, plástico burbuja de alta densidad, film stretch industrial autoadherente, cinta de embalar ancha y mantas protectoras.",
      },
      {
        q: "¿El personal realiza el empaque total de vajilla y cristalería?",
        a: "Sí, ofrecemos un servicio premium donde nos encargamos de embalar detalladamente platos, copas, adornos y pertenencias delicadas en cajas rotuladas para máxima tranquilidad.",
      },
    ],
  ],
  [
    "izamientos-y-altura",
    [
      {
        q: "¿Cómo suben sillones o heladeras que no pasan por escaleras?",
        a: "Realizamos trabajos especializados de izamiento por el exterior de edificios, subiendo o bajando muebles grandes por balcones y ventanas con sistemas de poleas y arneses.",
      },
      {
        q: "¿Cuentan con seguros específicos para trabajos de izamiento?",
        a: "Sí, todo nuestro personal de altura está certificado e incluye seguro de responsabilidad civil y de accidentes personales homologados para operaciones de alto riesgo.",
      },
    ],
  ],
]);

function getDefaultServiceFAQs(
  serviceTitle: string,
): { q: string; a: string }[] {
  return [
    {
      q: `¿Ofrecen servicio de ${serviceTitle} en Mendoza?`,
      a: `Esta sección explica qué tener en cuenta al comparar opciones de ${serviceTitle} en Mendoza y preparar una consulta.`,
    },
    {
      q: `¿Qué información conviene preparar para consultar por ${serviceTitle}?`,
      a: "Podés cotizar de manera gratuita y en segundos mediante nuestro cotizador interactivo o enviándonos un mensaje directo de WhatsApp.",
    },
  ];
}

function getServiceFAQs(
  serviceId: string,
  serviceTitle: string,
): { q: string; a: string }[] {
  return (
    serviceSpecificFAQs.get(serviceId) || getDefaultServiceFAQs(serviceTitle)
  );
}

export default function SEO({
  title,
  description,
  canonicalUrl,
  isLocalPage = false,
  destinationData,
  serviceData,
  blogArticleData,
}: SEOProps) {
  useEffect(() => {
    const updateMetaTag = (
      name: string,
      content: string,
      isProperty: boolean = false,
    ) => {
      const attribute = isProperty ? "property" : "name";
      let tag = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    const updateLinkTag = (rel: string, href: string) => {
      let tag = document.querySelector(`link[rel="${rel}"]`);
      if (!tag) {
        tag = document.createElement("link");
        tag.setAttribute("rel", rel);
        document.head.appendChild(tag);
      }
      tag.setAttribute("href", href);
    };

    // 1. Update Document Title
    document.title = title;

    // 2. Update Meta Description
    updateMetaTag("description", description);

    // 3. Update Canonical URL Link
    updateLinkTag("canonical", canonicalUrl);

    // 4. Update OpenGraph Tags
    updateMetaTag("og:title", title, true);
    updateMetaTag("og:description", description, true);
    updateMetaTag("og:url", canonicalUrl, true);
    updateMetaTag("og:type", blogArticleData ? "article" : "website", true);
    updateMetaTag("og:locale", "es_AR", true);
    updateMetaTag("og:site_name", themeConfig.brand.name, true);

    // Determine the image URL for social previews (OpenGraph & Twitter)
    let imageUrl = `${themeConfig.site.baseUrl}/img/mudanzas-mendoza-header-lg.webp`;
    if (serviceData?.image) {
      imageUrl = serviceData.image.startsWith("http")
        ? serviceData.image
        : `${themeConfig.site.baseUrl}${serviceData.image}`;
    } else if (blogArticleData?.image) {
      imageUrl = blogArticleData.image.startsWith("http")
        ? blogArticleData.image
        : `${themeConfig.site.baseUrl}${blogArticleData.image}`;
    }
    updateMetaTag("og:image", imageUrl, true);

    // 5. Update Twitter Card Tags
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);
    updateMetaTag("twitter:image", imageUrl);

    // 6. Update Keywords and Robots Tags
    updateMetaTag("robots", "index, follow");
    if (blogArticleData?.keywords && blogArticleData.keywords.length > 0) {
      updateMetaTag("keywords", blogArticleData.keywords.join(", "));
    } else {
      updateMetaTag("keywords", "mudanzas en Mendoza, mudanzas Mendoza, fletes Mendoza, precio de mudanza Mendoza, mudanzas Maipú, fletes Maipú, mudanzas locales Mendoza");
    }

    // 7. Update JSON-LD Schemas
    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${themeConfig.site.baseUrl}/#website`,
      name: themeConfig.brand.name,
      url: themeConfig.site.baseUrl,
      description: themeConfig.brand.tagline,
      inLanguage: themeConfig.site.locale,
    };

    const schemaId = "seo-structured-data";
    let schemaScript = document.getElementById(
      schemaId,
    ) as HTMLScriptElement | null;
    if (schemaScript) {
      schemaScript.remove();
    }
    schemaScript = document.createElement("script");
    schemaScript.id = schemaId;
    schemaScript.type = "application/ld+json";
    const schemaData: any[] = [websiteSchema];

    if (isLocalPage && destinationData) {
      // Local FAQ Page Schema for Destination Page
      const destFaqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question", // Use non-null assertion as destinationData is checked
            name: `¿Hacen mudanzas y fletes en ${destinationData.name}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Esta guía reúne información sobre mudanzas y fletes en ${destinationData.name}, Mendoza, para ayudarte a planificar el traslado y preparar una consulta.`,
            },
          },
          {
            "@type": "Question", // Use non-null assertion as destinationData is checked
            name: `¿Cuánto cuesta un flete o mudanza en la zona de ${destinationData.name}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Las tarifas para traslados en ${destinationData.name} se calculan en base al volumen de tu carga, cantidad de ayudantes necesarios y el trayecto. Podés solicitar tu presupuesto en segundos usando nuestro cotizador online gratuito.`,
            },
          },
        ],
      };
      schemaData.push(destFaqSchema);
    } else if (serviceData) {
      // FAQ Page Schema for Service Landing Page
      const serviceFaqs = getServiceFAQs(serviceData.id, serviceData.title); // Use non-null assertion as serviceData is checked
      const serviceFaqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          ...serviceFaqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
          {
            "@type": "Question",
            name: "¿Todas las mudanzas cuentan con póliza de seguro?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Exacto. Ofrecemos respaldo de seguro de carga integral para proteger el valor de tus bienes ante imprevistos, respaldado por compañías líderes de Argentina.",
            },
          },
        ],
      };
      schemaData.push(serviceFaqSchema);
    } else if (blogArticleData) {
      // BlogPosting Schema for Blog Post details
      const blogPostingSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": blogArticleData.title,
        "description": blogArticleData.summary,
        "image": blogArticleData.image.startsWith("http")
          ? blogArticleData.image
          : `${themeConfig.site.baseUrl}${blogArticleData.image}`,
        "datePublished": blogArticleData.date,
        "dateModified": blogArticleData.date,
        "author": {
          "@type": "Person",
          "name": blogArticleData.author || "Equipo editorial de Mudanzas en Mendoza",
        },
        "publisher": {
          "@type": "Organization",
          "name": "Mudanzas en Mendoza",
          "logo": {
            "@type": "ImageObject",
            "url": "https://mudanzasmendoza.com.ar/img/logo-light.svg",
          },
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
      };
      schemaData.push(blogPostingSchema);
    } else {
      // FAQ Page Schema for Main Page - generated dynamically from actual faqs data
      const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      };
      schemaData.push(faqSchema);
    }

    schemaScript.textContent = JSON.stringify(schemaData);
    document.head.appendChild(schemaScript);

    return () => {
      schemaScript.remove();
    };
  }, [
    title,
    description,
    canonicalUrl,
    isLocalPage,
    destinationData,
    serviceData,
    blogArticleData,
  ]);

  return null;
}
