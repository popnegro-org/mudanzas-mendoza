import { Destination } from "../types";

// Hardcoded main destinations (departments)
const mainDestinations: Destination[] = [
  {
    slug: "mudanzas-ciudad-mendoza",
    name: "Ciudad de Mendoza",
    region: "Gran Mendoza",
    title:
      "Mudanzas en Ciudad de Mendoza | Guía local",
    description:
      "Servicio de mudanzas y fletes en Ciudad de Mendoza. Traslados seguros para hogares y oficinas. Personal especializado y camiones equipados. ¡Pedí tu presupuesto hoy!",
    heroHeadline: "Mudanzas en Ciudad de Mendoza",
    heroSubheadline:
      "Servicio local, rápido y seguro para hogares, departamentos y oficinas en la capital mendocina.",
    leadText:
      "Esta guía reúne información para planificar una mudanza residencial o corporativa en la Ciudad de Mendoza y comparar las tareas necesarias para el traslado.",
    detailText:
      "Nuestro equipo está capacitado para manejar todo tipo de objetos, desde muebles robustos hasta artículos frágiles. Contamos con una flota de camiones equipados y ofrecemos servicios adicionales como embalaje profesional para asegurar que todo llegue a tu nuevo destino en perfectas condiciones. Si buscás una empresa de mudanzas eficiente y económica en Ciudad de Mendoza, estás en el lugar correcto.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-godoy-cruz",
    name: "Godoy Cruz",
    region: "Gran Mendoza",
    title:
      "Mudanzas en Godoy Cruz, Mendoza | Guía local",
    description:
      "¿Te mudás en Godoy Cruz? Conocé qué tener en cuenta para organizar fletes y mudanzas residenciales o de oficinas en la zona.",
    heroHeadline: "Mudanzas en Godoy Cruz",
    heroSubheadline:
      "Traslados residenciales y comerciales eficientes en todas las zonas de Godoy Cruz.",
    leadText:
      "Ofrecemos soluciones integrales de mudanzas en Godoy Cruz para familias y empresas que buscan un servicio sin estrés. Conocemos cada rincón del departamento, garantizando un servicio puntual y seguro.",
    detailText:
      "Brindamos un servicio adaptado a las características de Godoy Cruz, desde zonas céntricas transitadas hasta barrios residenciales. Nos encargamos de todo el proceso: carga, estiba cuidadosa, transporte y descarga. Además, contamos con seguros de carga completos para tu total tranquilidad.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-guaymallen",
    name: "Guaymallén",
    region: "Gran Mendoza",
    title:
      "Mudanzas en Guaymallén, Mendoza | Guía local",
    description:
      "Servicio experto de mudanzas en Guaymallén. Mudanzas de casas, departamentos y locales comerciales. Personal de confianza y flota moderna. ¡Cotizá ahora!",
    heroHeadline: "Mudanzas en Guaymallén",
    heroSubheadline:
      "La empresa de mudanzas líder en Guaymallén para traslados particulares y comerciales.",
    leadText:
      "Realizamos mudanzas profesionales en Guaymallén, el departamento más poblado del Gran Mendoza. Atendemos necesidades de traslados particulares, comerciales e industriales con la mayor rapidez.",
    detailText:
      "Nuestra amplia experiencia nos permite coordinar mudanzas en Guaymallén de forma ágil y segura. Disponemos de camiones de diversas capacidades equipados con mantas protectoras, rampas y sogas de alta resistencia para asegurar tus pertenencias.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-las-heras",
    name: "Las Heras",
    region: "Gran Mendoza",
    title:
      "Mudanzas en Las Heras, Mendoza | Guía local",
    description:
      "Servicio confiable de mudanzas en Las Heras. Traslados residenciales y comerciales. Personal calificado para carga y descarga segura. ¡Pedí presupuesto!",
    heroHeadline: "Mudanzas en Las Heras",
    heroSubheadline:
      "Hacemos que tu mudanza en Las Heras sea una experiencia tranquila, segura y libre de estrés.",
    leadText:
      "Garantizamos mudanzas profesionales en Las Heras, priorizando siempre la seguridad de tus muebles y electrodomésticos. Ofrecemos presupuestos personalizados y transparentes.",
    detailText:
      "Con personal altamente capacitado en el desarme, estibación y transporte de mobiliario, aseguramos que tus pertenencias lleguen intactas. Brindamos servicios en todas las localidades de Las Heras, tanto en zonas urbanas como de montaña.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-lujan-de-cuyo",
    name: "Luján de Cuyo",
    region: "Gran Mendoza",
    title:
      "Mudanzas en Luján de Cuyo, Mendoza | Guía local",
    description:
      "Mudanzas residenciales y comerciales en Luján de Cuyo. Cobertura en Chacras de Coria, Vistalba y zonas aledañas. Máxima protección para tus bienes. ¡Cotizá ya!",
    heroHeadline: "Mudanzas en Luján de Cuyo",
    heroSubheadline:
      "Mudanzas premium en Luján de Cuyo, Chacras de Coria, Vistalba y distritos vitivinícolas.",
    leadText:
      "Especialistas en mudanzas residenciales en Luján de Cuyo y zonas residenciales exclusivas como Chacras de Coria. Ofrecemos un servicio premium con atención al detalle.",
    detailText:
      "Sabemos que tus muebles son valiosos, por lo que aplicamos técnicas de embalaje avanzadas con cartón corrugado, film alveolar y mantas acolchadas. Mudate con la tranquilidad de contar con el mejor servicio de Luján de Cuyo.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-maipu",
    name: "Maipú",
    region: "Gran Mendoza",
    title:
      "Mudanzas en Maipú, Mendoza | Guía local",
    description:
      "Información para planificar mudanzas y fletes en Maipú: accesos, volumen, carga, descarga y datos para preparar un presupuesto.",
    heroHeadline: "Mudanzas en Maipú",
    heroSubheadline:
      "Guía local para conocer qué considerar al organizar una mudanza o un flete en Maipú, Mendoza.",
    leadText:
      "Esta guía local reúne aspectos para organizar traslados en Maipú, tanto en zonas urbanas como en áreas residenciales, bodegas e industrias.",
    detailText:
      "Antes de solicitar un presupuesto, conviene describir el volumen de los objetos, los puntos de origen y destino, los accesos, las distancias y si necesitás embalaje o ayuda con la carga y descarga.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-lavalle",
    name: "Lavalle",
    region: "Gran Mendoza",
    title:
      "Mudanzas en Lavalle, Mendoza | Guía local",
    description:
      "Servicio de fletes y mudanzas en Lavalle, Mendoza. Personal calificado, camiones propios y seguro de carga completo. ¡Pedí tu presupuesto hoy!",
    heroHeadline: "Mudanzas en Lavalle",
    heroSubheadline:
      "Traslados seguros y económicos en Villa Tulumaya, Costa de Araujo y todo el departamento de Lavalle.",
    leadText:
      "Esta guía resume aspectos para planificar mudanzas y fletes en Lavalle, Mendoza, y preparar la información necesaria para comparar presupuestos.",
    detailText:
      "Cubrimos todas las localidades de Lavalle, incluyendo Villa Tulumaya, Costa de Araujo, Gustavo André y Jocolí. Contamos con vehículos habilitados y equipados para todo tipo de terrenos, garantizando la máxima protección para tus muebles.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-san-martin",
    name: "San Martín",
    region: "Zona Este y Valle de Uco",
    title:
      "Mudanzas en San Martín, Mendoza | Guía local",
    description:
      "Servicio de mudanzas locales y de larga distancia en San Martín, Mendoza. Máxima seguridad para tu hogar o comercio. Cobertura en toda la Zona Este. ¡Cotizá!",
    heroHeadline: "Mudanzas en San Martín",
    heroSubheadline:
      "Conectamos San Martín con toda la provincia de Mendoza con total rapidez y seguridad.",
    leadText:
      "Llevamos nuestro profesionalismo a San Martín y toda la Zona Este de Mendoza. Brindamos servicios locales y traslados de larga distancia hacia la capital u otras provincias.",
    detailText:
      "Entendemos los desafíos de las mudanzas interurbanas. Por ello, planificamos la ruta óptima y aseguramos una estiba compacta y amortiguada para proteger tus pertenencias en el trayecto de ruta.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-rivadavia",
    name: "Rivadavia",
    region: "Zona Este y Valle de Uco",
    title:
      "Mudanzas en Rivadavia, Mendoza | Guía local",
    description:
      "Mudanzas residenciales y comerciales seguras en Rivadavia, Mendoza. Camiones propios, fletes y seguro de carga completo. Solicita tu presupuesto gratis.",
    heroHeadline: "Mudanzas en Rivadavia",
    heroSubheadline:
      "Tu mudanza en Rivadavia realizada por profesionales experimentados y de plena confianza.",
    leadText:
      "Ofrecemos soluciones eficientes en Rivadavia para que tu traslado sea ágil y exitoso. Nos destacamos por la puntualidad, cordialidad y el cuidado riguroso de cada bulto.",
    detailText:
      "Ya sea que te mudes de casa, departamento o traslades un local comercial, nuestro equipo te acompañará en cada paso. Contamos con canastos, cajas y materiales de protección de primer nivel.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-junin",
    name: "Junín",
    region: "Zona Este y Valle de Uco",
    title:
      "Mudanzas en Junín, Mendoza | Guía local",
    description:
      "Servicio de mudanzas y fletes en Junín, Mendoza. Cuidado excepcional de tus muebles. Personal especializado y presupuestos a medida. ¡Escribinos por WhatsApp!",
    heroHeadline: "Mudanzas en Junín",
    heroSubheadline:
      "Servicio personalizado de mudanzas en Junín con el máximo estándar de protección.",
    leadText:
      "Brindamos servicios de mudanzas en Junín respaldados por más de dos décadas de trayectoria. Nos encargamos de que la transición a tu nuevo hogar sea placentera.",
    detailText:
      "Trabajamos con personal permanente y de confianza, garantizando discreción y honestidad en el manejo de tus bienes familiares. Ofrecemos tarifas competitivas y facilidades de pago.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-tunuyan",
    name: "Tunuyán",
    region: "Zona Este y Valle de Uco",
    title:
      "Mudanzas en Tunuyán, Mendoza | Guía local",
    description:
      "Mudanzas residenciales, corporativas y fletes en Tunuyán, Mendoza. Personal capacitado y flota habilitada. Cobertura en todo el Valle de Uco. ¡Cotizá ya!",
    heroHeadline: "Mudanzas en Tunuyán",
    heroSubheadline:
      "Llegamos a Tunuyán y a todo el corazón del Valle de Uco con soluciones logísticas y mudanzas de nivel.",
    leadText:
      "Líderes en mudanzas en Tunuyán, combinamos logística de precisión con trato humano y cuidadoso para mudar hogares, cabañas y bodegas de la región.",
    detailText:
      "Nuestros vehículos se encuentran perfectamente adaptados para circular por rutas cordilleranas y caminos internos de fincas o bodegas. Ofrecemos embalaje reforzado para traslados prolongados.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-tupungato",
    name: "Tupungato",
    region: "Zona Este y Valle de Uco",
    title:
      "Mudanzas en Tupungato, Mendoza | Guía local",
    description:
      "Servicio profesional de mudanzas en Tupungato, Mendoza. Traslado de muebles, vajilla y objetos delicados. Personal con seguro y camiones propios. ¡Pedí presupuesto!",
    heroHeadline: "Mudanzas en Tupungato",
    heroSubheadline:
      "Mudanzas seguras y protegidas en Tupungato, rodeados de paisajes y viñedos de altura.",
    leadText:
      "Garantizamos un servicio puntual y seguro de mudanzas en Tupungato. Diseñamos planes a la medida de tu necesidad y presupuesto para traslados libres de estrés.",
    detailText:
      "Protegemos tus muebles con materiales aislantes de primera calidad para resguardarlos del polvo y vibraciones durante el traslado. Brindamos atención telefónica y por WhatsApp las 24 horas.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-san-carlos",
    name: "San Carlos",
    region: "Zona Este y Valle de Uco",
    title:
      "Mudanzas en San Carlos, Mendoza | Guía local",
    description:
      "¿Buscás fletes o mudanzas en San Carlos? Revisá el volumen, la distancia y las condiciones de acceso para preparar una consulta completa.",
    heroHeadline: "Mudanzas en San Carlos",
    heroSubheadline:
      "Servicio experto y cercano para tu próxima mudanza familiar o comercial en San Carlos.",
    leadText:
      "Llegamos a San Carlos con nuestra flota y personal capacitado, garantizando mudanzas rápidas, prolijas and seguras para viviendas rurales, urbanas y comercios.",
    detailText:
      "Nuestra prioridad es la satisfacción total del cliente. Por eso, implementamos un control estricto de inventario en cada carga y descarga, asegurando que no se pierda ni dañe ningún elemento.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-san-rafael",
    name: "San Rafael",
    region: "Sur de Mendoza",
    title:
      "Mudanzas en San Rafael, Mendoza | Guía local",
    description:
      "Servicio líder de mudanzas en San Rafael, Mendoza. Conectamos el sur mendocino con todo el país. Camiones grandes, seguro total y embalaje. ¡Cotizá online!",
    heroHeadline: "Mudanzas en San Rafael",
    heroSubheadline:
      "Mudanzas profesionales de alta calidad dentro de San Rafael o conectando con el resto del país.",
    leadText:
      "Ofrecemos el servicio de mudanzas más completo y confiable de San Rafael. Conectamos el sur de la provincia con Mendoza Capital y cualquier punto del país de manera directa.",
    detailText:
      "Con una flota preparada para viajes de larga distancia y personal experimentado en rutas nacionales, garantizamos que tus muebles viajen seguros. Ofrecemos tarifas especiales para mudanzas combinadas o compartidas.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-general-alvear",
    name: "General Alvear",
    region: "Sur de Mendoza",
    title:
      "Mudanzas en General Alvear, Mendoza | Guía local",
    description:
      "Mudanzas profesionales en General Alvear, Mendoza. Embalajes a medida, fletes rápidos y personal confiable. Solicitá tu cotización sin compromiso.",
    heroHeadline: "Mudanzas en General Alvear",
    heroSubheadline:
      "Traslados seguros y económicos en General Alvear con la seriedad que tu mudanza requiere.",
    leadText:
      "Llegamos a General Alvear con un servicio de mudanzas de calidad superior. Nos encargamos de todo el esfuerzo físico y logístico para que disfrutes de tu nuevo destino.",
    detailText:
      "Contamos con herramental moderno y personal capacitado para el desarme y posterior armado de camas, roperos y escritorios en destino, optimizando los tiempos del traslado.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-malargue",
    name: "Malargüe",
    region: "Sur de Mendoza",
    title:
      "Mudanzas en Malargüe, Mendoza | Guía local",
    description:
      "Servicio de mudanzas y fletes en Malargüe. Camiones preparados para caminos difíciles y clima extremo. Seguro de carga y personal calificado. ¡Cotizá hoy!",
    heroHeadline: "Mudanzas en Malargüe",
    heroSubheadline:
      "Llegamos al extremo sur de la provincia con la máxima seguridad y robustez logística.",
    leadText:
      "Especialistas en mudanzas en Malargüe, superando desafíos climáticos y de relieve para garantizar que tus pertenencias lleguen perfectas y a tiempo.",
    detailText:
      "Nuestra flota cuenta con mantenimiento de primer nivel y neumáticos adecuados para condiciones invernales en el sur mendocino. Brindamos seguro de carga total y monitoreo de ruta continuo.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-la-paz",
    name: "La Paz",
    region: "Zona Este y Valle de Uco",
    title:
      "Mudanzas en La Paz, Mendoza | Guía local",
    description:
      "Servicios de mudanzas y fletes en La Paz, Mendoza. Traslados familiares y comerciales rápidos y coordinados. ¡Solicitá tu presupuesto por WhatsApp!",
    heroHeadline: "Mudanzas en La Paz",
    heroSubheadline:
      "Llegamos al portal del Este mendocino con servicios de mudanzas eficientes e integrales.",
    leadText:
      "Ofrecemos un servicio confiable de mudanzas en La Paz, Mendoza, asegurando un traslado prolijo en el límite este de nuestra provincia.",
    detailText:
      "Especialistas en fletes y mudanzas de larga distancia conectando La Paz con Mendoza Ciudad, San Luis o Buenos Aires. Todo cubierto con seguros de carga completos.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-santa-rosa",
    name: "Santa Rosa",
    region: "Zona Este y Valle de Uco",
    title:
      "Mudanzas en Santa Rosa, Mendoza | Guía local",
    description:
      "Mudanzas residenciales y comerciales en Santa Rosa, Mendoza. Presupuestos económicos, personal de carga y camiones acondicionados. ¡Cotizá ya!",
    heroHeadline: "Mudanzas en Santa Rosa",
    heroSubheadline:
      "Mudate sin estrés en Santa Rosa con el respaldo de una empresa con más de 20 años de experiencia.",
    leadText:
      "Realizamos mudanzas eficientes en Santa Rosa, Mendoza, facilitando todo el proceso de carga, estiba, traslado y descarga de tus pertenencias.",
    detailText:
      "Brindamos tarifas sumamente accesibles y planes personalizados para traslados locales en Santa Rosa o mudanzas interurbanas de larga distancia.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-valle-de-uco",
    name: "Valle de Uco",
    region: "Zona Este y Valle de Uco",
    title:
      "Mudanzas en Valle de Uco, Mendoza | Guía local",
    description:
      "Servicio integral de mudanzas en el Valle de Uco (Tunuyán, Tupungato, San Carlos). Traslados residenciales, comerciales e industriales. ¡Pedí tu presupuesto hoy!",
    heroHeadline: "Mudanzas en Valle de Uco",
    heroSubheadline:
      "Conectando Tunuyán, Tupungato y San Carlos con la máxima seguridad y cuidado.",
    leadText:
      "Ofrecemos un servicio integral de mudanzas y traslados logísticos en toda la región del Valle de Uco. Atendemos necesidades de bodegas, hoteles turísticos y familias de la zona.",
    detailText:
      "Conocemos a la perfección las rutas y accesos de montaña de la región, brindando un traslado suave y seguro para equipamientos delicados de enología, turismo o mobiliario de hogar.",
    isDistrict: false,
  },
  {
    slug: "mudanzas-zona-este",
    name: "Zona Este",
    region: "Zona Este y Valle de Uco",
    title:
      "Mudanzas en Zona Este, Mendoza | Guía local",
    description:
      "Servicio profesional de mudanzas en toda la Zona Este de Mendoza. Camiones propios equipados, personal idóneo y seguro total. ¡Pedí tu cotización!",
    heroHeadline: "Mudanzas en Zona Este",
    heroSubheadline:
      "Servicio ágil de traslados en San Martín, Rivadavia, Junín, Santa Rosa y La Paz.",
    leadText:
      "Brindamos cobertura completa de fletes y mudanzas residenciales, comerciales y logísticas en toda la Zona Este de la provincia de Mendoza.",
    detailText:
      "Coordinamos traslados frecuentes entre los departamentos de la Zona Este y el Gran Mendoza, permitiendo optimizar tarifas para mudanzas combinadas o envíos exprés.",
    isDistrict: false,
  },
];

// Define districts by department
interface DistrictConfig {
  department: string;
  region: "Gran Mendoza" | "Zona Este y Valle de Uco" | "Sur de Mendoza";
  districts: string[];
}

const districtsConfig: DistrictConfig[] = [
  {
    department: "Ciudad de Mendoza",
    region: "Gran Mendoza",
    districts: [
      "Centro",
      "Quinta Sección",
      "Sexta Sección",
      "La Favorita",
      "Primera Sección",
      "Segunda Sección",
      "Tercera Sección",
      "Cuarta Sección",
    ],
  },
  {
    department: "Godoy Cruz",
    region: "Gran Mendoza",
    districts: [
      "Villa Hipódromo",
      "Las Tortugas",
      "San Francisco del Monte",
      "Gobernador Benegas",
      "Presidente Sarmiento",
      "San Vicente",
    ],
  },
  {
    department: "Guaymallén",
    region: "Gran Mendoza",
    districts: [
      "Dorrego",
      "Villa Nueva",
      "San José",
      "Rodeo de la Cruz",
      "Los Corralitos",
      "Belgrano",
      "El Bermejo",
      "Buena Nueva",
      "Capilla del Rosario",
      "Colonia Segovia",
      "Jesús Nazareno",
      "Kilómetro 11",
      "Kilómetro 8",
      "Las Cañas",
      "Nueva Ciudad",
    ],
  },
  {
    department: "Las Heras",
    region: "Gran Mendoza",
    districts: [
      "El Challao",
      "Panquehua",
      "El Plumerillo",
      "Uspallata",
      "Cieneguita",
      "El Borbollón",
      "El Pastal",
      "Capdeville",
      "Las Cuevas",
    ],
  },
  {
    department: "Luján de Cuyo",
    region: "Gran Mendoza",
    districts: [
      "Chacras de Coria",
      "Vistalba",
      "Carrodilla",
      "Potrerillos",
      "Agrelo",
      "Ugarteche",
      "Mayor Drummond",
      "Las Compuertas",
      "Perdriel",
      "Tres Esquinas",
      "Cacheuta",
      "El Carrizal",
    ],
  },
  {
    department: "Maipú",
    region: "Gran Mendoza",
    districts: [
      "Coquimbito",
      "Luzuriaga",
      "Fray Luis Beltrán",
      "Rodeo del Medio",
      "Gutiérrez",
      "Cruz de Piedra",
      "Ortega",
      "Lunlunta",
      "Russell",
      "Barrancas",
    ],
  },
  {
    department: "San Martín",
    region: "Zona Este y Valle de Uco",
    districts: [
      "Palmira",
      "Chapanay",
      "Montecaseros",
      "Tres Porteñas",
      "Buen Orden",
      "El Central",
      "El Divisadero",
      "El Ramblón",
      "Las Chimbas",
      "Alto Salvador",
    ],
  },
  {
    department: "Junín",
    region: "Zona Este y Valle de Uco",
    districts: [
      "La Colonia",
      "Algarrobo Grande",
      "Philipps",
      "Mundo Nuevo",
      "Medrano",
      "Rodríguez Peña",
      "Los Barriales",
    ],
  },
  {
    department: "Rivadavia",
    region: "Zona Este y Valle de Uco",
    districts: [
      "La Libertad",
      "Reducción",
      "Andrade",
      "Santa Maria de Oro",
      "Los Campamentos",
      "El Mirador",
      "San Isidro",
    ],
  },
  {
    department: "Santa Rosa",
    region: "Zona Este y Valle de Uco",
    districts: ["Las Catitas", "La Dormida", "12 de Octubre", "Ñacuñán"],
  },
  {
    department: "La Paz",
    region: "Zona Este y Valle de Uco",
    districts: ["Desaguadero", "Villa Antigua", "Las Chacritas"],
  },
  {
    department: "Tunuyán",
    region: "Zona Este y Valle de Uco",
    districts: [
      "Vista Flores",
      "Colonia Las Rosas",
      "Los Árboles",
      "El Algarrobo",
      "Villa Seca",
      "Las Pintadas",
      "Campo de Los Andes",
    ],
  },
  {
    department: "Tupungato",
    region: "Zona Este y Valle de Uco",
    districts: [
      "Gualtallary",
      "Cordón del Plata",
      "El Peral",
      "Anchoris",
      "La Arboleda",
      "Villa Bastías",
      "El Zampal",
    ],
  },
  {
    department: "San Carlos",
    region: "Zona Este y Valle de Uco",
    districts: ["La Consulta", "Eugenio Bustos", "Pareditas", "Chilecito"],
  },
  {
    department: "San Rafael",
    region: "Sur de Mendoza",
    districts: [
      "Rama Caída",
      "Las Paredes",
      "Cuadro Nacional",
      "Villa Atuel",
      "El Nihuil",
      "Monte Comán",
      "El Sosneado",
      "Goudge",
      "Real del Padre",
      "Villa 25 de Mayo",
      "Cañada Seca",
      "Cuadro Benegas",
    ],
  },
  {
    department: "General Alvear",
    region: "Sur de Mendoza",
    districts: ["Bowen", "San Pedro del Atuel", "Alvear Oeste"],
  },
  {
    department: "Malargüe",
    region: "Sur de Mendoza",
    districts: [
      "Las Leñas",
      "Agua Escondida",
      "Los Molles",
      "Río Grande",
      "Río Barrancas",
    ],
  },
  {
    department: "Lavalle",
    region: "Gran Mendoza",
    districts: [
      "Villa Tulumaya",
      "Costa de Araujo",
      "Gustavo André",
      "Jocolí",
      "Tres de Mayo",
      "El Vergel",
      "Las Violetas",
      "Paramillo",
    ],
  },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function cleanDepartmentName(department: string): string {
  return department.replace(" de Mendoza", "").replace("Mendoza", "");
}

const generatedDestinations: Destination[] = [];
const seenSlugs = new Set<string>();

districtsConfig.forEach(({ department, region, districts }) => {
  districts.forEach((district) => {
    let slug = `mudanzas-${slugify(district)}`;
    if (seenSlugs.has(slug)) {
      slug = `mudanzas-${slugify(district)}-${slugify(cleanDepartmentName(department))}`;
    }
    seenSlugs.add(slug);

    const name = `${district} (${cleanDepartmentName(department)})`;

    generatedDestinations.push({
      slug,
      name,
      region,
      title: `Mudanzas en ${district}, ${department} | Guía local`,
      description: `Servicio de mudanzas y fletes en ${district}, ${department}. Traslados residenciales y comerciales con camiones equipados y personal calificado. ¡Pedí tu presupuesto hoy!`,
      heroHeadline: `Mudanzas en ${district}`,
      heroSubheadline: `Servicio local rápido, seguro y económico en el distrito de ${district}, ${department}.`,
      leadText: `Esta página reúne información local para planificar una mudanza en ${district}, ${department}, y considerar volumen, accesos, carga y descarga antes de solicitar presupuesto.`,
      detailText: `Contamos con vehículos propios acondicionados (furgones cerrados, mantas protectoras, rampas y sogas de amarre con crique) y un equipo de operarios capacitados para mudanzas residenciales, corporativas y fletes rápidos en la zona de ${district}. Ofrecemos cobertura de seguro de carga y cotizaciones con precio cerrado por WhatsApp.`,
      isDistrict: true,
      parentDepartment: department,
    });
  });
});

export const destinations: Destination[] = [
  ...mainDestinations,
  ...generatedDestinations,
];
