/* =========================================================
   Huertos M&M · Editorial Luxury E-Commerce (Flow + Hierbas Orgánicas)
   Fondo blanco, fotografía grande, mobile-first, 0 pop-ups,
   menú fijo + lateral deslizable, pruebas de uso y botón WhatsApp.
   ========================================================= */
const LOGO = 'logo.png';
const WA = 'https://wa.me/524424969694';
const DB_KEY = 'huertos_flow_v1';
const CART_KEY = 'huertos_cart_v2';
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

/* ---------------- FOTOGRAFÍA BOTÁNICA DE ALTA RESOLUCIÓN ---------------- */
const PHOTOS = {
  hero1: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1400&q=80',
  hero2: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1400&q=80',
  hero3: 'https://images.unsplash.com/photo-1584589167171-541ce45f1eea?auto=format&fit=crop&w=1400&q=80',
  plagas: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=900&q=80',
  nutricion: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=900&q=80',
  orquideas: 'https://images.unsplash.com/photo-1567748157439-651aca2ff064?auto=format&fit=crop&w=900&q=80',
  trasplante: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80',
  huerto: 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=900&q=80',
  proof1: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=800&q=80',
  proof2: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=800&q=80',
  proof3: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
  soil: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=900&q=80',
  leaves: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
  herbs: 'https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?auto=format&fit=crop&w=900&q=80'
};

/* ---------------- 1. SLIDES EDITORIALES (HERO) ---------------- */
const PROMOS = [
  {
    eyebrow: 'Botánica Orgánica Aplicada',
    title: 'Nutrición viva y cuidado consciente desde la raíz.',
    desc: 'Fórmulas limpias, sustratos mineralizados y guías prácticas según la necesidad real de tus plantas. Compra libremente sin cuenta o acumula Semillas en cada pedido.',
    cta1: ['Explorar soluciones', 'scroll-needs'],
    cta2: ['Ver tienda completa', 'shop'],
    img: PHOTOS.hero1
  },
  {
    eyebrow: 'Paquetes por Necesidad · Hasta 24% OFF',
    title: 'Sistemas completos listos para rescatar tu jardín.',
    desc: 'Cada paquete reúne la dosis exacta, su curso en video en español y un Mini Ebook descargable para acompañarte paso a paso.',
    cta1: ['Ver paquetes ahorrativos', 'offers'],
    cta2: ['Pruebas de uso', 'scroll-proof'],
    img: PHOTOS.hero2
  },
  {
    eyebrow: 'Especial Orquídeas & Interior',
    title: 'Raíces oxigenadas, floraciones que regresan cada año.',
    desc: 'Corteza seleccionada de pino, carbón vegetal y bionutrición líquida formulada para plantas epífitas.',
    cta1: ['Solución Orquídeas', 'prob:orquideas'],
    cta2: ['Mini Ebooks gratuitos', 'ebooks'],
    img: PHOTOS.hero3
  }
];

/* ---------------- 2. NECESIDADES / PROBLEMAS DEL CLIENTE ---------------- */
const PROBLEMS = [
  {
    id: 'plagas',
    short: 'Control de plagas',
    label: 'Necesidad 01',
    title: '¿Plagas en hojas, tallos o envés?',
    cardDesc: 'Pulgón, mosca blanca, cochinilla u hongos sin químicos agresivos.',
    heroDesc: 'Corta el ciclo reproductivo de pulgón, mosca blanca, cochinilla y araña roja con fórmulas biodegradables seguras para niños, mascotas y polinizadores.',
    img: PHOTOS.plagas,
    color: '#7c5316'
  },
  {
    id: 'nutricion',
    short: 'Nutrición y hojas verdes',
    label: 'Necesidad 02',
    title: '¿Hojas amarillas o crecimiento detenido?',
    cardDesc: 'Regenera suelos agotados y devuelve el verde profundo.',
    heroDesc: 'Alimenta la microbiología de tus macetas por doble vía (raíz y hoja) con ácidos húmicos vivos que jamás queman raíces.',
    img: PHOTOS.nutricion,
    color: '#143d22'
  },
  {
    id: 'orquideas',
    short: 'Cuidado de orquídeas',
    label: 'Necesidad 03',
    title: '¿Quieres que tu orquídea vuelva a florecer?',
    cardDesc: 'Sustrato epífito aireado, inmersión y estímulo floral.',
    heroDesc: 'Las raíces de tus Phalaenopsis necesitan respirar y recibir luz filtrada. Dales corteza calibrada y nutrición específica para activar nuevas varas.',
    img: PHOTOS.orquideas,
    color: '#6b305b'
  },
  {
    id: 'trasplante',
    short: 'Trasplante sin estrés',
    label: 'Necesidad 04',
    title: '¿Cambio de maceta sin marchitez?',
    cardDesc: 'Mezclas esponjosas y micorrizas para anclaje inmediato.',
    heroDesc: 'Evita el shock post-trasplante preparando una estructura aireada con minerales, fibra de coco e inoculación directa de hongos micorrízicos.',
    img: PHOTOS.trasplante,
    color: '#5c4338'
  },
  {
    id: 'huerto',
    short: 'Huerto en casa',
    label: 'Necesidad 05',
    title: '¿Cosechar tus alimentos en balcón o cocina?',
    cardDesc: 'Hortalizas limpias en maceta y germinados en 5 días.',
    heroDesc: 'Cultiva hojas verdes, jitomates cherry, aromáticas y germinados ricos en hierro en espacios pequeños con sustrato 100% orgánico.',
    img: PHOTOS.huerto,
    color: '#1c4d66'
  }
];

/* ---------------- 3. PRUEBAS DE USO Y RESULTADOS REALES ---------------- */
const PROOFS = [
  {
    id: 'pf-1',
    timeline: 'Día 1 → Día 18 · Protocolo Neem',
    img: PHOTOS.proof1,
    quote: '“Mis rosales y monstreras llevaban meses con mosca blanca y melaza; a la tercera aplicación los brotes salieron completamente limpios.”',
    detail: 'Aplicación cada 6 días al atardecer cubriendo el envés con Jabón Potásico + Neem 1L y refuerzo foliar en la segunda semana.',
    author: 'Elena Villaseñor',
    city: 'Querétaro, Qro.',
    prodId: 'kit-cero-plagas',
    prodName: 'Paquete Rescate Cero Plagas'
  },
  {
    id: 'pf-2',
    timeline: 'Semana 4 · Cambio de corteza + Alimento',
    img: PHOTOS.hero3,
    quote: '“Pensé que mi orquídea nunca volvería a dar flores. Cambié la tierra apelmazada por la corteza M&M y hoy tiene una vara con 11 botones.”',
    detail: 'Riego por inmersión de 10 minutos cada vez que las raíces pasan a tono plateado, alternando Alimento Líquido Premium.',
    author: 'Mariana Cárdenas',
    city: 'Ciudad de México',
    prodId: 'kit-orquideas',
    prodName: 'Paquete Orquídeas en Flor'
  },
  {
    id: 'pf-3',
    timeline: 'Día 25 · Trasplante con Micorrizas',
    img: PHOTOS.proof2,
    quote: '“Antes cada vez que cambiaba una planta de maceta se ponía amarilla. Con las micorrizas y el sustrato mineral no perdió ni una sola hoja.”',
    detail: 'Inoculación directa en cepellón al subir 4 cm de talla de maceta, manteniendo luz filtrada los primeros 5 días.',
    author: 'Rodrigo Téllez',
    city: 'Guadalajara, Jal.',
    prodId: 'kit-trasplante',
    prodName: 'Paquete Trasplante Seguro'
  }
];

/* ---------------- 4. CATÁLOGO BOTÁNICO Y PAQUETES ---------------- */
const PRODUCTS = [
  {
    id: 'kit-cero-plagas', mainProb: 'plagas', isPkg: true,
    name: 'Paquete Rescate Cero Plagas', cat: 'Paquetes', prob: ['plagas','nutricion'],
    price: 489, oldPrice: 634, size: 'Sistema 3 piezas', pkg: 'kit', color: '#8a5a19', bgImg: PHOTOS.plagas,
    includes: ['Jabón Potásico + Neem (1 L)', 'Neem Preventivo (250 ml)', 'Humus Líquido Foliar (1 L)'],
    rating: 5.0, reviews: 142, badge: 'Ahorra $145',
    origin: 'Extracto puro de semilla de Azadirachta indica + sales potásicas vegetales y ácidos fúlvicos.',
    desc: 'El protocolo orgánico de 21 días para erradicar pulgón, mosca blanca, cochinilla y araña roja mientras regeneras hojas dañadas.',
    howTo: 'Rocía Neem cada 6 días en el envés al atardecer y alterna Humus Líquido Foliar desde la segunda semana.'
  },
  {
    id: 'kit-nutricion', mainProb: 'nutricion', isPkg: true,
    name: 'Paquete Nutrición Doble Vía', cat: 'Paquetes', prob: ['nutricion','huerto'],
    price: 469, oldPrice: 589, size: 'Sistema 3 piezas', pkg: 'kit', color: '#143d22', bgImg: PHOTOS.nutricion,
    includes: ['Humus de Lombriz (3 L)', 'Humus Líquido Foliar (1 L)', 'Enraizante con Micorrizas (250 g)'],
    rating: 5.0, reviews: 118, badge: 'Ahorra $120',
    origin: 'Lombricomposta madura de lombriz roja californiana + consorcio micorrízico activo.',
    desc: 'Recupera plantas con hojas amarillas o crecimiento lento combinando absorción inmediata por hoja y liberación sostenida en raíz.',
    howTo: 'Aplica de 2 a 4 cucharadas de Humus sólido al mes en la base y nebuliza Humus Líquido cada 15 días al caer el sol.'
  },
  {
    id: 'kit-orquideas', mainProb: 'orquideas', isPkg: true,
    name: 'Paquete Orquídeas en Flor', cat: 'Paquetes', prob: ['orquideas'],
    price: 429, oldPrice: 543, size: 'Sistema 3 piezas', pkg: 'kit', color: '#6b305b', bgImg: PHOTOS.orquideas,
    includes: ['Sustrato Corteza Profesional (1 kg)', 'Alimento Líquido Orquídeas (400 ml)', 'Neem Preventivo (250 ml)'],
    rating: 5.0, reviews: 135, badge: '-21% Paquete',
    origin: 'Corteza de pino tratada térmicamente, carbón vegetal hortícola y bionutrientes florales.',
    desc: 'Oxigenación radicular máxima y nutrición balanceada para despertar nuevas varas florales en Phalaenopsis y epífitas.',
    howTo: 'Renueva la corteza degradada y aplica Alimento Líquido quincenalmente durante tus riegos por inmersión.'
  },
  {
    id: 'kit-trasplante', mainProb: 'trasplante', isPkg: true,
    name: 'Paquete Trasplante Cero Shock', cat: 'Paquetes', prob: ['trasplante','huerto'],
    price: 449, oldPrice: 547, size: 'Sistema 3 piezas', pkg: 'kit', color: '#5c4338', bgImg: PHOTOS.trasplante,
    includes: ['Sustrato Premium M&M (3 L)', 'Fibra de Coco Lavada (3 L)', 'Enraizante con Micorrizas (250 g)'],
    rating: 4.9, reviews: 98, badge: 'Ahorra $98',
    origin: 'Mezcla mineral aireada (perlita/tepojal), fibra de coco baja en sales y micorrizas benéficas.',
    desc: 'Todo lo necesario para cambiar hasta 6 macetas medianas garantizando drenaje limpio y rápido anclaje radicular.',
    howTo: 'Combina Sustrato con Fibra de Coco e inocula 1 cucharadita de Micorrizas tocando directamente el cepellón.'
  },
  {
    id: 'kit-huerto', mainProb: 'huerto', isPkg: true,
    name: 'Paquete Mi Primer Huerto', cat: 'Paquetes', prob: ['huerto','nutricion'],
    price: 479, oldPrice: 578, size: 'Sistema 4 piezas', pkg: 'kit', color: '#1c4d66', bgImg: PHOTOS.huerto,
    includes: ['Sustrato Premium (3 L)', 'Humus de Lombriz (3 L)', 'Fibra de Coco (3 L)', 'Semillas de Amaranto'],
    rating: 5.0, reviews: 84, badge: 'Ahorra $99',
    origin: 'Insumos 100% libres de agroquímicos aptos para cultivo alimentario urbano.',
    desc: 'Inicia tus macetas de hojas verdes y aromáticas mientras cosechas tus primeros germinados en cocina en 5 días.',
    howTo: 'Prepara contenedores con Sustrato + Humus y pon a remojar 1 cucharada de semillas de amaranto 8 horas.'
  },
  {
    id: 'neem-1l', name: 'Jabón Potásico + Neem (1 L)', cat: 'Control de plagas', prob: ['plagas','huerto'],
    price: 269, oldPrice: 320, size: '1 Litro · Atomizador', pkg: 'spray', color: '#8a5a19', bgImg: PHOTOS.plagas,
    rating: 4.9, reviews: 148, badge: '-16%',
    origin: 'Sales potásicas de ácidos grasos vegetales + aceite prensado en frío de Neem.',
    desc: 'Control orgánico de contacto contra pulgón, mosca blanca, cochinilla y ácaros sin dejar residuos tóxicos.',
    howTo: 'Agita antes de usar y rocía cubriendo envés y tallos al atardecer cada 5–7 días durante 3 semanas.'
  },
  {
    id: 'neem-250', name: 'Jabón Potásico + Neem (250 ml)', cat: 'Control de plagas', prob: ['plagas','orquideas'],
    price: 129, oldPrice: null, size: '250 ml · Bolsillo', pkg: 'spray', color: '#7a5220', bgImg: PHOTOS.leaves,
    rating: 4.8, reviews: 86, badge: 'Preventivo',
    origin: 'Fórmula lista para aplicar ideal para plantas de interior y cuarentena de ejemplares nuevos.',
    desc: 'Presentación práctica para botiquín preventivo y atención inmediata a los primeros brotes en interior.',
    howTo: 'Pulveriza a 20 cm de distancia al caer la tarde.'
  },
  {
    id: 'humus-sol-3l', name: 'Humus de Lombriz Sólido (3 L)', cat: 'Nutrición', prob: ['nutricion','huerto','trasplante'],
    price: 165, oldPrice: null, size: 'Bolsa 3 Litros', pkg: 'bag', color: '#143d22', bgImg: PHOTOS.soil,
    rating: 5.0, reviews: 214, badge: 'Esencial',
    origin: 'Humus puro cernido de lombriz californiana con pH neutro y alta carga microbiana.',
    desc: 'Regenerador biológico del suelo que nutre de forma sostenida sin riesgo de quemar raíces.',
    howTo: 'Distribuye de 2 a 4 cucharadas soperas en corona alrededor del tallo cada 30 días y riega.'
  },
  {
    id: 'humus-liq-1l', name: 'Humus Líquido Foliar (1 L)', cat: 'Nutrición', prob: ['nutricion','plagas'],
    price: 195, oldPrice: 235, size: '1 Litro · Foliar', pkg: 'spray', color: '#1e5631', bgImg: PHOTOS.nutricion,
    rating: 4.9, reviews: 119, badge: '-17%',
    origin: 'Extracto líquido estabilizado rico en ácidos fúlvicos y aminoácidos de rápida asimilación.',
    desc: 'Absorción directa por estomas para devolver brillo, turgencia y verde intenso en 72 horas.',
    howTo: 'Nebuliza sobre el follaje cada 15 días al atardecer o muy temprano sin sol directo.'
  },
  {
    id: 'sustrato-mm-3l', name: 'Sustrato Premium M&M (3 L)', cat: 'Sustratos', prob: ['trasplante','nutricion','huerto'],
    price: 179, oldPrice: null, size: 'Bolsa 3 Litros', pkg: 'bag', color: '#5c4338', bgImg: PHOTOS.trasplante,
    rating: 4.9, reviews: 176, badge: 'Más vendido',
    origin: 'Mezcla balanceada de humus activo, fibra vegetal y granulometría mineral drenante.',
    desc: 'Listo para plantar directo en maceta: evita compactación, pudrición radicular y asfixia.',
    howTo: 'Coloca en maceta con drenaje sin mezclar con tierra pesada y da un riego suave de asiento.'
  },
  {
    id: 'enraizante-mic', name: 'Enraizante con Micorrizas (250 g)', cat: 'Trasplante', prob: ['trasplante','huerto','nutricion'],
    price: 229, oldPrice: null, size: '250 g · Concentrado', pkg: 'bottle', color: '#47332b', bgImg: PHOTOS.soil,
    rating: 4.9, reviews: 94, badge: 'Raíz fuerte',
    origin: 'Esporas activas de hongos endomicorrízicos y bioestimulantes radiculares naturales.',
    desc: 'Crea simbiosis viva con la raíz multiplicando hasta 10 veces el área de absorción de agua y nutrientes.',
    howTo: 'Espolvorea 1 cucharadita en contacto físico directo con las raíces durante el trasplante.'
  },
  {
    id: 'fibra-coco-3l', name: 'Fibra de Coco Lavada (3 L)', cat: 'Sustratos', prob: ['trasplante','huerto'],
    price: 139, oldPrice: null, size: 'Bolsa 3 Litros', pkg: 'bag', color: '#795548', bgImg: PHOTOS.trasplante,
    rating: 4.8, reviews: 67, badge: 'Sustentable',
    origin: 'Fibra de mesocarpio de coco lavada y estabilizada, libre de exceso de sales.',
    desc: 'Aporta esponjosidad duradera y retiene humedad útil manteniendo cámaras de oxígeno.',
    howTo: 'Integra un 30% en tus mezclas de maceta o úsala para semilleros y esquejes.'
  },
  {
    id: 'orq-sustrato-1k', name: 'Sustrato Corteza Orquídeas (1 kg)', cat: 'Orquídeas', prob: ['orquideas','trasplante'],
    price: 199, oldPrice: null, size: 'Bolsa 1 kg', pkg: 'bag', color: '#6b305b', bgImg: PHOTOS.orquideas,
    rating: 5.0, reviews: 132, badge: 'Epífitas',
    origin: 'Corteza calibrada de pino + carbón vegetal purificador + fibra natural.',
    desc: 'Drenaje instantáneo y ventilación diseñada especialmente para raíces de Phalaenopsis.',
    howTo: 'Humedece 20 minutos antes de usar, retira raíces secas y acomoda alrededor de la planta.'
  },
  {
    id: 'orq-alim-400', name: 'Alimento Líquido Orquídeas (400 ml)', cat: 'Orquídeas', prob: ['orquideas','nutricion'],
    price: 215, oldPrice: 259, size: '400 ml · Floración', pkg: 'bottle', color: '#7e386b', bgImg: PHOTOS.hero3,
    rating: 4.9, reviews: 108, badge: '-17%',
    origin: 'Bionutriente líquido libre de urea pesada, suave para el velamen radicular.',
    desc: 'Impulsa la emisión de nuevas varas florales y prolonga la vida de los botones abiertos.',
    howTo: 'Incorpora cada 15 días en el agua de inmersión o sobre raíces previamente hidratadas.'
  },
  {
    id: 'semillas-amaranto', name: 'Semillas de Amaranto Germinado', cat: 'Huerto', prob: ['huerto'],
    price: 95, oldPrice: null, size: '120 g · +15 cosechas', pkg: 'seeds', color: '#2b5938', bgImg: PHOTOS.herbs,
    rating: 4.9, reviews: 73, badge: '5 días',
    origin: 'Semilla criolla ecológica sin tratamiento químico, alta germinación.',
    desc: 'Cultiva brotes frescos ricos en hierro, calcio y proteína vegetal directo en tu cocina.',
    howTo: 'Remoja 8 h, escurre y enjuaga mañana y noche en frasco inclinado durante 5 días.'
  },
  {
    id: 'casa-nido', name: 'Casa Nido de Aves Artesanal', cat: 'Huerto', prob: ['huerto','plagas'],
    price: 449, oldPrice: 520, size: 'Madera natural', pkg: 'house', color: '#1c4d66', bgImg: PHOTOS.proof3,
    rating: 5.0, reviews: 41, badge: '-14%',
    origin: 'Carpintería artesanal mexicana curada con cera y aceites botánicos.',
    desc: 'Fomenta la biodiversidad en jardín o terraza atrayendo aves aliadas en el control de insectos.',
    howTo: 'Coloca a 2.5 m de altura orientada hacia el este y resguardada de lluvia directa.'
  }
];

/* ---------------- 5. CURSOS EN VIDEO EN ESPAÑOL + MATERIAL GRÁFICO Y ESCRITO ---------------- */
const COURSES = [
  { id:'pla', prob:'plagas', title:'Adiós plagas: control orgánico con Neem', level:'Intermedio', duration:'34 min · Español', pts:180,
    ytId:'uQMvDh-todg', img:PHOTOS.plagas,
    desc:'Clases en video en español + lámina gráfica de identificación de insectos + cuaderno escrito descargable de 4 páginas.',
    graphic:{
      title:'Lámina Gráfica · Identificador de Campo',
      cells:[
        ['Pulgón en brotes tiernos','Colonias verdes o negras en puntas nuevas; dejan melaza brillante. Aplicar cada 5 días.'],
        ['Mosca blanca en envés','Vuelan en nube blanca al mover la maceta. Cubrir 100% reverso de hojas al atardecer.'],
        ['Cochinilla algodonosa','Motas cerosas blancas en uniones de tallo. Limpiar exceso y aplicar protocolo de 21 días.']
      ]
    },
    written:{
      title:'Cuaderno de Trabajo: Protocolo de 21 Días',
      checklist:['Día 1: Aislar ejemplar afectado y primera aplicación completa al atardecer.','Día 6: Segunda aplicación para cortar ninfas recién nacidas.','Día 12: Tercera aplicación + limpieza de polvo en hojas.','Día 18: Aplicación final preventiva + refuerzo con Humus Líquido Foliar.']
    },
    lessons:[
      ['Módulo 1 · Jabón Potásico y Aceite de Neem contra plagas','9 min','Cómo actúan en sinergia para eliminar insectos chupadores sin afectar tu hogar.','uQMvDh-todg'],
      ['Módulo 2 · Cómo preparar y emulsionar la dosis exacta','11 min','Proporción correcta en agua templada y preparación del atomizador.','OCIN1V1PcTw'],
      ['Módulo 3 · Técnica de aplicación en envés y tallos','14 min','Demostración práctica sin quemar follaje y frecuencia preventiva.','TmvB55-wqqk']
    ],
    quiz:{q:'¿En qué momento y zona es más efectiva la aplicación contra plagas?',o:['Al mediodía sobre la tierra seca','Al atardecer cubriendo el envés de las hojas','Una sola vez cada seis meses'],a:1}},

  { id:'nut', prob:'nutricion', title:'Nutrición orgánica y rescate de hojas amarillas', level:'Básico', duration:'32 min · Español', pts:150,
    ytId:'VreaKCmzL_Q', img:PHOTOS.nutricion,
    desc:'Diagnóstico visual en video en español para traducir el color de tus hojas, dosificar Humus y aplicar nutrición foliar.',
    graphic:{
      title:'Infografía · Lectura de Hojas Amarillas',
      cells:[
        ['Hojas bajas amarillas firmes','Deficiencia móvil de nitrógeno. Aplicar Humus de Lombriz sólido en corona mensual.'],
        ['Hoja pálida con venas verdes','Clorosis por pH alcalino o sales. Regular con ácidos húmicos + Humus Líquido Foliar.'],
        ['Hojas blandas + sustrato húmedo','Exceso de riego. Airear y espaciar riegos antes de abonar.']
      ]
    },
    written:{
      title:'Tabla Escrita de Dosificación por Maceta',
      checklist:['Maceta chica (10–15 cm): 2 cucharadas soperas de Humus sólido cada 30 días.','Maceta mediana (20–30 cm): 4 cucharadas soperas en corona alrededor del tallo.','Maceta grande (+35 cm): 1 taza completa seguida de riego suave.','Refuerzo foliar: 4 disparos por planta al atardecer cada 15 días en primavera-verano.']
    },
    lessons:[
      ['Módulo 1 · 7 causas reales de las hojas amarillas','12 min','Ejemplos reales frente a cámara diferenciando falta de nutrientes vs. exceso de agua.','VreaKCmzL_Q'],
      ['Módulo 2 · Cómo aplicar Humus de Lombriz paso a paso','8 min','Incorporación superficial correcta para activar microorganismos benéficos.','rYWgoI1sp9U'],
      ['Módulo 3 · Plan de recuperación y calendario anual','12 min','Ajuste de abonado en primavera, verano, otoño e invierno.','f8iRX2gzV4c']
    ],
    quiz:{q:'¿Cuándo conviene nebulizar el Humus Líquido Foliar?',o:['Bajo sol intenso de mediodía','Al atardecer o mañana fresca','Únicamente en invierno'],a:1}},

  { id:'orq', prob:'orquideas', title:'Orquídeas: riego por inmersión y floración anual', level:'Todos los niveles', duration:'38 min · Español', pts:220,
    ytId:'YIu-l62K2aM', img:PHOTOS.orquideas,
    desc:'Domina en español la lectura de raíces epífitas, el cambio de corteza y cómo despertar nuevas varas florales.',
    graphic:{
      title:'Esquema · Semáforo Radicular Phalaenopsis',
      cells:[
        ['Raíz verde brillante','Planta hidratada: esperar antes de volver a regar.'],
        ['Raíz gris o plateada','Momento exacto de sumergir 10 minutos con Alimento Líquido.'],
        ['Raíz café hueca','Tejido seco a retirar con tijera desinfectada durante el cambio de corteza.']
      ]
    },
    written:{
      title:'Protocolo Escrito de Floración Anual',
      checklist:['Mantener en maceta transparente ventilada para permitir fotosíntesis radicular.','Sumergir 10 minutos sin mojar la corona central de hojas y escurrir al 100%.','Renovar corteza de pino cada 18 a 24 meses.','Ubicar cerca de ventana luminosa sin sol directo para inducir vara floral.']
    },
    lessons:[
      ['Módulo 1 · Cómo regar una orquídea Phalaenopsis correctamente','12 min','Lectura del velamen radicular e inmersión segura paso a paso.','YIu-l62K2aM'],
      ['Módulo 2 · Trasplante en corteza profesional','13 min','Corte sanitario de raíces y acomodo estable en sustrato epífito.','Kn-14ox4ays'],
      ['Módulo 3 · Cómo estimular una nueva floración','13 min','Factores de luz, fresco nocturno y nutrición quincenal.','-fePPz9QuxU']
    ],
    quiz:{q:'¿Qué color de raíces indica que tu orquídea necesita riego hoy?',o:['Verde oscuro brillante','Gris o plateado','Nunca se miran las raíces'],a:1}},

  { id:'sus', prob:'trasplante', title:'Sustratos y Trasplante 101 sin estrés', level:'Básico', duration:'28 min · Español', pts:140,
    ytId:'-UyC2wAcJQA', img:PHOTOS.trasplante,
    desc:'Secretos prácticos de vivero en español para cambiar de maceta protegiendo el cepellón con micorrizas.',
    graphic:{
      title:'Diagrama · Capas de una Maceta Saludable',
      cells:[
        ['Orificios despejados','Drenaje libre en la base sin agua acumulada en platos inferiores.'],
        ['Contacto con Micorrizas','1 cucharadita directa bajo el cepellón para multiplicar pelos absorbentes.'],
        ['Mezcla aireada M&M + Coco','60% Sustrato Premium + 30% Fibra de Coco + 10% Humus superficial.']
      ]
    },
    written:{
      title:'Checklist Pre y Post Trasplante',
      checklist:['24 h antes: hidratar suavemente la planta para mantener unido el cepellón.','Elegir maceta nueva únicamente 3 a 5 cm más ancha que la anterior.','Aplicar Enraizante con Micorrizas tocando físicamente las raíces.','Resguardar 5 días en luz suave indirecta tras el primer riego de asiento.']
    },
    lessons:[
      ['Módulo 1 · Cómo trasplantar sin que tu planta muera','14 min','Errores frecuentes y manejo anti-shock de vivero profesional.','-UyC2wAcJQA'],
      ['Módulo 2 · Extracción limpia y cambio de maceta','14 min','Nivel correcto del cuello del tallo y asentamiento sin compactar.','7pKUPYnR_MI']
    ],
    quiz:{q:'¿Cuál es la función principal de las micorrizas en el trasplante?',o:['Pintar el sustrato','Expandir la red radicular y reducir el estrés post-cambio','Tapar el drenaje'],a:1}},

  { id:'urb', prob:'huerto', title:'Huerto en macetas y germinados desde cero', level:'Básico–Intermedio', duration:'39 min · Español', pts:200,
    ytId:'FQygzzZ6mVw', img:PHOTOS.huerto,
    desc:'Aprende en video a mapear tus horas de sol, sembrar tus primeras hortalizas y cosechar germinados en cocina.',
    graphic:{
      title:'Mapa · Horas de Sol y Contenedores',
      cells:[
        ['6+ h de sol · 35–40 cm','Jitomate cherry, chile serrano, pimiento y fresa.'],
        ['3–4 h de sol · 20 cm','Lechugas de corte, espinaca, acelga, rábano y cilantro.'],
        ['Luz indirecta · Frasco','Germinados ecológicos de amaranto listos en 5 días.']
      ]
    },
    written:{
      title:'Guía Escrita de Asociaciones y Siembra',
      checklist:['Asociar Jitomate + Albahaca para mejorar aroma y repeler mosca blanca.','Sembrar Menta y Hierbabuena siempre en maceta individual.','Germinados: remojar 8 h y enjuagar mañana y noche a 45° de inclinación.','Cosechar hojas externas en lechugas para mantener producción continua.']
    },
    lessons:[
      ['Módulo 1 · Huerto en macetas fácil para principiantes','14 min','Luz solar, contenedores con drenaje y mezcla nutritiva inicial.','FQygzzZ6mVw'],
      ['Módulo 2 · Cómo empezar tu huerto casero paso a paso','13 min','Siembra, riego eficiente y primeros cultivos nobles.','EXBdkfuw-cE'],
      ['Módulo 3 · Germinados frescos en casa en 5 días','12 min','Técnica limpia en frasco de vidrio sin tierra ni complicaciones.','74TBlwlBxX0']
    ],
    quiz:{q:'¿Cuántas horas de sol directo requieren hortalizas de fruto como el jitomate?',o:['5 a 6 horas diarias','Media hora al mes','Sombra cerrada'],a:0}}
];

/* ---------------- 6. BLOG HÍBRIDO (YOUTUBE EN ESPAÑOL + ARTÍCULOS CON FOTOGRAFÍA) ---------------- */
const POSTS = [
  { id:'v-pla', type:'video', ytId:'OCIN1V1PcTw', prob:'plagas', cat:'Video en Español · Plagas', read:'Tutorial en video',
    img:'https://i.ytimg.com/vi/OCIN1V1PcTw/hqdefault.jpg',
    title:'Cómo preparar y aplicar Jabón Potásico con Aceite de Neem paso a paso',
    ex:'Aprende en video la emulsión correcta, por qué aplicar al caer la tarde y cómo cubrir el envés para cortar plagas de raíz.',
    points:['El jabón potásico integra el aceite de neem y suaviza el escudo ceroso del insecto.','Rociar de abajo hacia arriba alcanza el 80% de huevecillos ocultos.','Repetir cada 5–6 días durante 3 semanas asegura que no queden nuevas generaciones.'],
    relProd:['kit-cero-plagas','neem-1l','humus-liq-1l'] },
  { id:'a-pla', type:'article', prob:'plagas', cat:'Artículo Editorial · Plagas', read:'4 min lectura',
    img:PHOTOS.plagas,
    title:'El protocolo de 21 días: por qué una sola aplicación nunca basta',
    ex:'Entender el ciclo biológico entre huevecillo, ninfa y adulto es la clave para despedirte definitivamente del pulgón y la mosca blanca.',
    gallery:[
      [PHOTOS.leaves,'Día 1 a 6 · Corte de adultos y melaza','La primera nebulización al atardecer limpia adultos activos y lava la melaza que atrae hongos.'],
      [PHOTOS.proof1,'Día 12 a 21 · Brotes nuevos intactos','Las aplicaciones de seguimiento interceptan las larvas recién eclosionadas mientras el Humus Líquido fortalece hojas nuevas.']
    ],
    relProd:['kit-cero-plagas','neem-250'] },

  { id:'v-nut', type:'video', ytId:'VreaKCmzL_Q', prob:'nutricion', cat:'Video en Español · Nutrición', read:'Tutorial en video',
    img:'https://i.ytimg.com/vi/VreaKCmzL_Q/hqdefault.jpg',
    title:'¿Por qué se ponen amarillas las hojas? 7 causas reales y solución',
    ex:'Aprende frente a cámara a distinguir hambre nutricional, clorosis férrica y exceso de riego antes de abonar.',
    points:['Hojas bajas amarillas pero firmes indican que tu planta pide nitrógeno orgánico.','Tocar el sustrato a 4 cm evita confundir sequía con pudrición.','La doble vía (raíz + foliar) acelera la respuesta verde sin estresar la planta.'],
    relProd:['kit-nutricion','humus-sol-3l','humus-liq-1l'] },
  { id:'a-nut', type:'article', prob:'nutricion', cat:'Artículo Editorial · Suelo Vivo', read:'5 min lectura',
    img:PHOTOS.nutricion,
    title:'Humus sólido vs. Humus foliar: el sistema de doble vía explicado',
    ex:'Descubre cómo trabajan juntos la microbiología lenta del suelo y la absorción rápida a través de los estomas de la hoja.',
    gallery:[
      [PHOTOS.soil,'Nutrición profunda de 30 días en raíz','El Humus sólido libera nutrientes gradualmente en cada riego y esponja tierras compactadas.'],
      [PHOTOS.nutricion,'Respuesta foliar en 72 horas','Aplicado en niebla fina al atardecer, entrega aminoácidos y ácidos fúlvicos de inmediato.']
    ],
    relProd:['kit-nutricion','humus-sol-3l'] },

  { id:'v-orq', type:'video', ytId:'YIu-l62K2aM', prob:'orquideas', cat:'Video en Español · Orquídeas', read:'Tutorial en video',
    img:'https://i.ytimg.com/vi/YIu-l62K2aM/hqdefault.jpg',
    title:'Cómo regar una orquídea Phalaenopsis correctamente sin pudrir raíces',
    ex:'Guía visual en español sobre el color real del velamen radicular y la técnica exacta de inmersión de 10 minutos.',
    points:['Raíces verdes = esperar; raíces gris plateado = regar hoy.','Jamás regar con hielos ni dejar agua en el fondo del portamacetas.','Escurrir por completo protege el cuello y el corazón de la planta.'],
    relProd:['kit-orquideas','orq-sustrato-1k','orq-alim-400'] },
  { id:'a-orq', type:'article', prob:'orquideas', cat:'Artículo Editorial · Orquídeas', read:'4 min lectura',
    img:PHOTOS.orquideas,
    title:'5 señales claras de que tu orquídea prepara una nueva vara floral',
    ex:'Puntas activas color esmeralda, hojas firmes color verde manzana y cómo distinguir una raíz nueva de un tallo de flores.',
    gallery:[
      [PHOTOS.orquideas,'Luz filtrada cerca de ventana','Una iluminación brillante sin sol directo de mediodía es el motor energético principal para florecer.'],
      [PHOTOS.hero3,'Nutrición quincenal en inmersión','El Alimento Líquido Premium aporta el balance ideal para sostener más botones abiertos por meses.']
    ],
    relProd:['kit-orquideas','orq-alim-400'] },

  { id:'v-tras', type:'video', ytId:'-UyC2wAcJQA', prob:'trasplante', cat:'Video en Español · Trasplante', read:'Tutorial en video',
    img:'https://i.ytimg.com/vi/-UyC2wAcJQA/hqdefault.jpg',
    title:'Cómo trasplantar sin que tu planta muera: secretos reales de vivero',
    ex:'Paso a paso en español para elegir la talla correcta de maceta, cuidar el cepellón y evitar el decaimiento post-trasplante.',
    points:['Subir solo 3 a 5 cm de diámetro evita encharcamientos peligrosos.','Hidratar 24 horas antes mantiene el bloque radicular unido y flexible.','Inocular micorrizas multiplica la absorción desde la primera semana.'],
    relProd:['kit-trasplante','sustrato-mm-3l','enraizante-mic'] },
  { id:'a-tras', type:'article', prob:'trasplante', cat:'Artículo Editorial · Sustratos', read:'5 min lectura',
    img:PHOTOS.trasplante,
    title:'Anatomía del sustrato perfecto: aireación mineral, coco y vida orgánica',
    ex:'Por qué la tierra negra común se compacta como piedra en maceta y cómo formular una cama porosa donde las raíces prosperen.',
    gallery:[
      [PHOTOS.soil,'Estructura que respira y drena','Al regar, el agua debe infiltrarse uniformemente en segundos sin formar charcos lodosos arriba.'],
      [PHOTOS.proof2,'Simbiosis radicular con micorrizas','Los hongos benéficos abrazan cada raíz protegiéndola frente al estrés del cambio de casa.']
    ],
    relProd:['kit-trasplante','fibra-coco-3l'] },

  { id:'v-hue', type:'video', ytId:'FQygzzZ6mVw', prob:'huerto', cat:'Video en Español · Huerto', read:'Tutorial en video',
    img:'https://i.ytimg.com/vi/FQygzzZ6mVw/hqdefault.jpg',
    title:'Huerto en macetas súper fácil: guía práctica en español desde cero',
    ex:'Cómo elegir ubicación solar, profundidad de macetas y tus primeros cultivos nobles para cosechar en casa.',
    points:['Hortalizas de hoja prosperan desde 3–4 horas de sol en macetas de 20 cm.','Jitomates y chiles piden 6 horas de sol y contenedores de 35–40 cm.','Cosechar hojas exteriores permite tener ensalada fresca por meses.'],
    relProd:['kit-huerto','semillas-amaranto','sustrato-mm-3l'] },
  { id:'a-hue', type:'article', prob:'huerto', cat:'Artículo Editorial · Huerto Urbano', read:'5 min lectura',
    img:PHOTOS.huerto,
    title:'Asociación de cultivos y germinados: cosecha el doble en poco espacio',
    ex:'Combina jitomate con albahaca en balcón mientras produces brotes crujientes de amaranto en tu cocina en solo 5 días.',
    gallery:[
      [PHOTOS.herbs,'Aromáticas protectoras en maceta','Intercalar albahaca, cebollín y cilantro confunde insectos y mejora el aroma de tu terraza.'],
      [PHOTOS.proof3,'Equilibrio natural y polinizadores','Un huerto diverso con flores y refugios atrae vida benéfica que cuida tus cosechas.']
    ],
    relProd:['kit-huerto','casa-nido'] }
];

/* ---------------- 5B. MINI EBOOKS GRATUITOS DESCARGABLES POR PROBLEMA ---------------- */
const EBOOKS = [
    {
        "accent":  "#fff5e0",
        "id":  "eb-plagas",
        "desc":  "Manual ilustrado de 12 páginas reales con fichas diagnósticas por insecto, tabla de dosis orgánicas y bitácora marcable de 21 días.",
        "color":  "#8c5300",
        "pkgId":  "kit-cero-plagas",
        "coverTitle":  "Semáforo de Plagas",
        "prob":  "plagas",
        "grad":  "linear-gradient(135deg,#6f4b00,#c88700)",
        "pagesData":  [
                          {
                              "t":  "Portada Oficial",
                              "b":  [
                                        [
                                            "Bienvenido a tu Manual de Rescate Huertos M\u0026M",
                                            "Este Mini Ebook de 12 páginas fue diseñado por especialistas de Huertos M\u0026M para que cualquier persona pueda identificar en menos de 60 segundos qué plaga ataca sus plantas y aplicar un protocolo 100% libre de venenos."
                                        ],
                                        [
                                            "¿Qué aprenderás en estas 12 páginas?",
                                            "• Regla de inspección rápida en 3 zonas críticas de la planta.\n• Fichas individuales de las 6 plagas más comunes en México.\n• Cómo funciona la dupla Jabón Potásico + Aceite de Neem.\n• Tabla exacta de horarios, frecuencias y errores que debes evitar.\n• Calendario imprimible de 21 días para cortar el ciclo del huevo al adulto."
                                        ]
                                    ],
                              "s":  "Guía Práctica Gratuita · Control Orgánico Sin Tóxicos"
                          },
                          {
                              "t":  "Índice y Diagnóstico en 60 Segundos",
                              "b":  [
                                        [
                                            "Paso 1: Brotes tiernos y puntas nuevas (20 seg)",
                                            "Los insectos chupadores buscan la savia más dulce y blanda en las hojas recién nacidas y botones florales. Si ves hojas nuevas enrolladas o pegajosas, ahí está el foco principal."
                                        ],
                                        [
                                            "Paso 2: El envés de las hojas medias (20 seg)",
                                            "Voltea al menos 4 hojas a media altura. El 80% de las colonias de mosca blanca, araña roja y huevecillos se refugia debajo de la hoja para protegerse del sol y la lluvia."
                                        ],
                                        [
                                            "Paso 3: Axilas de tallos y superficie del sustrato (20 seg)",
                                            "Revisa las uniones entre tallo y rama buscando motas blancas (cochinilla) y sopla ligeramente sobre la tierra húmeda para detectar mosquitos negros del sustrato."
                                        ]
                                    ],
                              "s":  "Cómo revisar tu planta antes de aplicar cualquier producto"
                          },
                          {
                              "t":  "Plaga 1 · Pulgón (Verde, Negro y Amarillo)",
                              "b":  [
                                        [
                                            "Cómo identificarlo sin confundirlo",
                                            "Insectos pequeños de cuerpo blando en forma de pera (1 a 3 mm) agrupados en colonias densas sobre tallos tiernos, capullos de rosa, hibiscos y hortalizas."
                                        ],
                                        [
                                            "Señales de alerta en tu planta",
                                            "• Hojas nuevas arrugadas o encrespadas hacia abajo.\n• Melaza brillante y pegajosa sobre las hojas inferiores.\n• Presencia de hormigas subiendo por el tallo (las hormigas \"ordeñan\" y protegen al pulgón)."
                                        ],
                                        [
                                            "Protocolo específico M\u0026M",
                                            "Rocía Jabón Potásico + Neem directo sobre la colonia al atardecer. El jabón ablanda su exoesqueleto de inmediato; repite a los 5 y 10 días."
                                        ]
                                    ],
                              "s":  "Nivel de urgencia: Medio–Alto · Reproducción muy rápida"
                          },
                          {
                              "t":  "Plaga 2 · Mosca Blanca",
                              "b":  [
                                        [
                                            "Cómo identificarla al instante",
                                            "Pequeñísimas moscas blancas de 1.5 mm cubiertas de polvillo ceroso. Al sacudir ligeramente la maceta, sale volando una pequeña nube blanca desde el reverso de las hojas."
                                        ],
                                        [
                                            "Daño que provoca si no se atiende",
                                            "Succiona savia debilitando toda la planta, amarillea hojas, frena el crecimiento y su melaza atrae al hongo negro \"fumagina\" que bloquea la fotosíntesis."
                                        ],
                                        [
                                            "Protocolo específico M\u0026M",
                                            "Aísla la maceta a 1.5 m de otras plantas. Aplica dirigiendo la boquilla del atomizador de abajo hacia arriba para empapar el 100% del envés cada 5 días durante 21 días."
                                        ]
                                    ],
                              "s":  "Nivel de urgencia: Alto · Vuela entre macetas cercanas"
                          },
                          {
                              "t":  "Plaga 3 · Cochinilla Algodonosa y de Escama",
                              "b":  [
                                        [
                                            "Cómo distinguir ambas variantes",
                                            "• Algodonosa: parece pequeños trozos de algodón blanco pegados en nudos, tallos y hasta raíces.\n• Escama o lapa: pequeños escudos cafés ovalados adheridos firmemente al tallo."
                                        ],
                                        [
                                            "Por qué los remedios caseros suelen fallar",
                                            "Su capa cerosa repele el agua simple. Necesitas un tensoactivo orgánico (Jabón Potásico) que disuelva esa cera protectora para que el Neem penetre."
                                        ],
                                        [
                                            "Protocolo específico M\u0026M",
                                            "Si hay cúmulos grandes, retira primero los más visibles con un hisopo humedecido en Jabón Potásico + Neem y enseguida rocía toda la planta incluyendo uniones ocultas."
                                        ]
                                    ],
                              "s":  "Nivel de urgencia: Alto · Se protege bajo escudo ceroso"
                          },
                          {
                              "t":  "Plaga 4 · Araña Roja (Ácaros)",
                              "b":  [
                                        [
                                            "Cómo identificarla a tiempo",
                                            "Son ácaros diminutos (casi microscópicos, rojizos o amarillentos). Primero notarás miles de puntitos amarillos pálidos en el haz de la hoja (punteado clorótico) y después finísimas telarañas entre tallo y hoja."
                                        ],
                                        [
                                            "Por qué aparece de repente",
                                            "Ama el calor seco y el polvo acumulado sobre el follaje; odia la humedad ambiental."
                                        ],
                                        [
                                            "Protocolo específico M\u0026M",
                                            "Limpia o ducha suavemente el polvo del follaje temprano y aplica Jabón Potásico + Neem al atardecer cada 4–5 días por 3 semanas sin saltar aplicaciones."
                                        ]
                                    ],
                              "s":  "Nivel de urgencia: Muy Alto en temporadas secas y calurosas"
                          },
                          {
                              "t":  "Plaga 5 · Trips y Minadores de Hoja",
                              "b":  [
                                        [
                                            "Señales visuales inconfundibles",
                                            "• Trips: insectos alargados diminutos que raspan la hoja dejando manchas plateadas/metálicas con minúsculos puntitos negros.\n• Minador: larvas que cavan caminos o \"serpentinas\" blancas por dentro de la hoja."
                                        ],
                                        [
                                            "Impacto en flores y hortalizas",
                                            "Deforman botones florales antes de abrir y reducen el área verde útil en cítricos, jitomates y monstera."
                                        ],
                                        [
                                            "Protocolo específico M\u0026M",
                                            "Retira únicamente las hojas con galerías activas muy severas y aplica el tratamiento orgánico cubriendo brotes nuevos cada 6 días."
                                        ]
                                    ],
                              "s":  "Nivel de urgencia: Medio · Muy comunes en plantas de interior y huerto"
                          },
                          {
                              "t":  "Plaga 6 · Mosca del Sustrato (Fungus Gnat)",
                              "b":  [
                                        [
                                            "Cómo reconocerla",
                                            "Mosquitos negros diminutos y torpes que corretean o vuelan rasante sobre la tierra húmeda cada vez que riegas tus plantas de interior."
                                        ],
                                        [
                                            "Cuál es la causa raíz real",
                                            "Los adultos no dañan las hojas, pero sus larvas viven en los primeros 3 cm de tierra constantemente encharcada o materia orgánica sin compostar."
                                        ],
                                        [
                                            "Protocolo específico M\u0026M",
                                            "1) Deja secar los primeros 3 cm de sustrato entre riegos.\n2) Rocía ligeramente la superficie del sustrato con Neem.\n3) Renueva la capa superior con Sustrato Premium M\u0026M bien aireado."
                                        ]
                                    ],
                              "s":  "Nivel de urgencia: Bajo–Medio · Indicador de exceso de riego"
                          },
                          {
                              "t":  "Ciencia Orgánica · Jabón Potásico + Neem",
                              "b":  [
                                        [
                                            "Acción 1: Jabón Potásico (Efecto físico inmediato)",
                                            "Elaborado a base de sales potásicas de ácidos grasos vegetales. Reblandece la cutícula externa del insecto de cuerpo blando sin afectar abejas cuando ya secó y además aporta potasio foliar al degradarse."
                                        ],
                                        [
                                            "Acción 2: Extracto de Neem (Azadiractina)",
                                            "Actúa como regulador biológico: impide que las larvas muden a estado adulto y quita el apetito a los insectos masticadores y chupadores, deteniendo la puesta de nuevos huevos."
                                        ],
                                        [
                                            "Seguridad total en casa",
                                            "100% biodegradable, sin plazo tóxico residual para tus mascotas, niños ni para hortalizas comestibles (solo lava tus verduras antes de consumir)."
                                        ]
                                    ],
                              "s":  "Por qué juntos logran control total sin dañar tu hogar"
                          },
                          {
                              "t":  "Tabla Maestra de Aplicación y Errores a Evitar",
                              "b":  [
                                        [
                                            "Horario ideal de aplicación",
                                            "Siempre al ATARDECER (después de las 6:30 pm) o muy temprano sin sol directo. Nunca rocíes bajo sol de mediodía para evitar efecto lupa o manchas."
                                        ],
                                        [
                                            "Distancia y cobertura",
                                            "Pulveriza en niebla fina a 20–25 cm de la planta: primero de abajo hacia arriba (envés), luego tallos y finalmente el haz superior sin que escurra en exceso."
                                        ],
                                        [
                                            "3 errores frecuentes que debes evitar",
                                            "1. Dejar de aplicar tras la primera vez porque \"ya no se ven bichos\" (los huevos eclosionan a los 5 días).\n2. Mezclar con vinagre, alcohol puro o detergente lavatrastes (queman la cera natural de las hojas).\n3. No agitar el envase antes de cada uso."
                                        ]
                                    ],
                              "s":  "Reglas de oro para cuidar el follaje durante el rescate"
                          },
                          {
                              "t":  "Bitácora Imprimible · Plan de 21 Días",
                              "b":  [
                                        [
                                            "Semana 1 · Golpe de corte inicial",
                                            "[  ] Día 1: Aislamiento de planta + Aplicación 1 completa en envés y tallos.\n[  ] Día 4: Revisión visual de envés sin regar en exceso.\n[  ] Día 6: Aplicación 2 (elimina ninfas recién nacidas)."
                                        ],
                                        [
                                            "Semana 2 · Control de segunda generación",
                                            "[  ] Día 10: Nebulización con Humus Líquido Foliar al atardecer para dar energía.\n[  ] Día 12: Aplicación 3 de Jabón Potásico + Neem en toda la planta."
                                        ],
                                        [
                                            "Semana 3 · Blindaje y alta definitiva",
                                            "[  ] Día 18: Aplicación 4 preventiva de cierre.\n[  ] Día 21: Inspección de brotes nuevos limpios y reintegración junto a tus demás plantas."
                                        ]
                                    ],
                              "s":  "Marca cada casilla para cortar el ciclo reproductivo por completo"
                          },
                          {
                              "t":  "Prevención Mensual y Paquete Recomendado",
                              "b":  [
                                        [
                                            "Protocolo de Cuarentena Verde para plantas recién compradas",
                                            "Cada vez que llegue una planta nueva del vivero, mantenla separada 12 a 14 días en observación y dale 1 rociada preventiva de Neem Bolsillo 250 ml."
                                        ],
                                        [
                                            "Una planta bien nutrida resiste el triple",
                                            "Las plagas atacan preferentemente plantas estresadas o débiles. Abonar mensualmente con Humus de Lombriz fortalece las paredes celulares de tus hojas."
                                        ],
                                        [
                                            "Tu Paquete Solución en Tienda Huertos M\u0026M",
                                            "Paquete Rescate Integral Cero Plagas: incluye Jabón Potásico + Neem (1 L) + Neem Preventivo (250 ml) + Humus Líquido Foliar (1 L) con descuento directo en nuestra tienda en línea."
                                        ]
                                    ],
                              "s":  "Mantén tu colección sana todo el año"
                          }
                      ],
        "title":  "Semáforo Visual de las 6 Plagas Más Comunes + Plan de 21 Días",
        "file":  "ebooks/eb-plagas.pdf"
    },
    {
        "accent":  "#e6f6e3",
        "id":  "eb-nutricion",
        "desc":  "Guía ilustrada de 8 páginas reales para diagnosticar el color de tus hojas, dosificar Humus por tamaño de maceta y abonar según la estación.",
        "color":  "#0d631b",
        "pkgId":  "kit-nutricion",
        "coverTitle":  "Hojas Amarillas",
        "prob":  "nutricion",
        "grad":  "linear-gradient(135deg,#0d631b,#388e3c)",
        "pagesData":  [
                          {
                              "t":  "Portada Oficial",
                              "b":  [
                                        [
                                            "Tus hojas hablan: aprende a traducirlas",
                                            "Cuando una planta pone hojas amarillas, pierde brillo o deja de crecer, nos está enviando un mensaje exacto sobre lo que ocurre debajo de la tierra."
                                        ],
                                        [
                                            "Contenido de este Mini Ebook (8 páginas)",
                                            "• Árbol de decisión: ¿Exceso de agua o falta de nutrientes?\n• Mapa de síntomas en hojas bajas vs. hojas nuevas.\n• Humus sólido vs. Humus líquido foliar: cómo combinarlos.\n• Tabla exacta de dosis por diámetro de maceta y calendario anual."
                                        ]
                                    ],
                              "s":  "Guía Gratuita de Diagnóstico Foliar y Suelo Vivo"
                          },
                          {
                              "t":  "Árbol de Decisión en 3 Preguntas",
                              "b":  [
                                        [
                                            "Pregunta 1: ¿Cómo se siente el sustrato a 4 cm de profundidad?",
                                            "Introduce un dedo en la tierra. Si sale lodoso, frío o huele a humedad encerrada, las hojas amarillas blandas son por asfixia radicular (suspende riego primero). Si drena bien, pasamos a nutrición."
                                        ],
                                        [
                                            "Pregunta 2: ¿Cuáles hojas amarillean primero?",
                                            "• Hojas más viejas (abajo): deficiencia móvil (principalmente Nitrógeno).\n• Hojas más nuevas (arriba): bloqueo de micronutrientes como Hierro o falta de luz."
                                        ],
                                        [
                                            "Pregunta 3: ¿Cuánto lleva en la misma maceta sin abonar?",
                                            "En maceta, el riego arrastra nutrientes cada semana. Después de 2 a 3 meses sin abono orgánico, la reserva mineral del sustrato se agota."
                                        ]
                                    ],
                              "s":  "No fertilices a ciegas antes de comprobar esto"
                          },
                          {
                              "t":  "Guía Visual Parte 1 · Deficiencias Principales",
                              "b":  [
                                        [
                                            "Falta de Nitrógeno (Amarillamiento parejo abajo)",
                                            "Las hojas inferiores pierden el verde de forma uniforme mientras la planta intenta salvar sus puntas superiores. Solución: Humus de Lombriz sólido + refuerzo foliar."
                                        ],
                                        [
                                            "Falta de Fósforo y Energía Radicular",
                                            "Crecimiento estancado, tallos muy delgados y tonos apagados o ligeramente violáceos. Solución: Enraizante con Micorrizas + Humus M\u0026M."
                                        ],
                                        [
                                            "Falta de Potasio (Bordes débiles y poca floración)",
                                            "Botones florales que no abren o bordes amarillentos en hojas adultas. Solución: Abonado orgánico constante durante primavera y verano."
                                        ]
                                    ],
                              "s":  "Nitrógeno, Fósforo y Potasio explicados fácil"
                          },
                          {
                              "t":  "Guía Visual Parte 2 · Clorosis y Puntas Secas",
                              "b":  [
                                        [
                                            "Hoja amarilla con nervaduras (venas) bien verdes",
                                            "Clorosis férrica: suele ocurrir por regar siempre con agua muy dura/alcalina que bloquea la absorción. El Humus de Lombriz regula el pH de forma natural gracias a sus ácidos húmicos."
                                        ],
                                        [
                                            "Puntas cafés crujientes en plantas de interior",
                                            "Común en cunas de Moisés, helechos, calatheas y palmas por aire muy seco o por acumulación de sales de fertilizantes químicos azules/sintéticos."
                                        ],
                                        [
                                            "Cómo desintoxicar una maceta saturada de químicos",
                                            "Realiza un riego profundo dejando escurrir y sustituye los primeros 3 cm superiores de tierra por Humus de Lombriz Californiana puro."
                                        ]
                                    ],
                              "s":  "Hierro, sales acumuladas y humedad ambiental"
                          },
                          {
                              "t":  "La Magia del Suelo Vivo · Humus de Lombriz",
                              "b":  [
                                        [
                                            "Millones de microorganismos benéficos por gramo",
                                            "A diferencia de las sales sintéticas que empobrecen el suelo, el Humus aporta bacterias y hongos benéficos que solubilizan nutrientes al ritmo exacto que pide tu planta."
                                        ],
                                        [
                                            "Mejora física inmediata del sustrato",
                                            "Une partículas finas creando micro-esponjas que retienen humedad útil y a la vez permiten paso de oxígeno hacia las raíces."
                                        ],
                                        [
                                            "pH neutro y seguridad absoluta",
                                            "Incluso si aplicas el doble de dosis por accidente, el Humus de Lombriz jamás deshidrata ni quema raíces tiernas."
                                        ]
                                    ],
                              "s":  "Por qué no quema raíces y regenera tierras cansadas"
                          },
                          {
                              "t":  "Nutrición Doble Vía · Sólido + Líquido Foliar",
                              "b":  [
                                        [
                                            "Vía 1: Raíz (Liberación lenta de 30 días)",
                                            "El Humus sólido colocado en corona alrededor del tallo baja gradualmente con cada riego, alimentando la base de forma sostenida todo el mes."
                                        ],
                                        [
                                            "Vía 2: Hoja con Humus Líquido Foliar (Acción en 72 h)",
                                            "Las hojas poseen poros microscópicos llamados estomas. Al rociar Humus Líquido al atardecer, la planta absorbe ácidos fúlvicos y aminoácidos directo al tejido verde."
                                        ],
                                        [
                                            "Cuándo usar ambos juntos",
                                            "En plantas recién rescatadas, al salir del invierno, en etapa de pre-floración y en hortalizas de alto consumo."
                                        ]
                                    ],
                              "s":  "El sistema profesional de recuperación rápida y duradera"
                          },
                          {
                              "t":  "Tabla de Dosis y Calendario de las 4 Estaciones",
                              "b":  [
                                        [
                                            "Tabla práctica por diámetro de maceta",
                                            "• Maceta pequeña (10–15 cm): 2 cucharadas soperas al mes.\n• Maceta mediana (20–30 cm): 4 cucharadas soperas al mes.\n• Maceta grande (35–50 cm): 1 taza completa al mes.\n• Jardineras / árboles en suelo: 2 a 3 tazas alrededor de la zona de goteo."
                                        ],
                                        [
                                            "Ritmo anual inteligente",
                                            "• Primavera y Verano (Crecimiento activo): Humus sólido mensual + Humus Líquido cada 15 días.\n• Otoño (Preparación radicular): Humus sólido mensual.\n• Invierno (Reposo vegetativo): 1 aplicación ligera cada 45 días."
                                        ]
                                    ],
                              "s":  "Cuánto y cada cuándo aplicar según maceta y época"
                          },
                          {
                              "t":  "Rutina de 5 Minutos al Mes y Paquete Recomendado",
                              "b":  [
                                        [
                                            "Tu ritual del día 1 de cada mes",
                                            "[  ] Limpiar polvo de hojas grandes con paño húmedo para que respiren.\n[  ] Retirar hojas secas basales con tijera limpia.\n[  ] Escarbar suavemente 1 cm superficial, aplicar Humus sólido y regar.\n[  ] A mitad de mes (día 15), dar 4 disparos de Humus Líquido al atardecer."
                                        ],
                                        [
                                            "Paquete Nutrición Doble Vía Huertos M\u0026M",
                                            "Incluye Humus de Lombriz Sólido (3 L) + Humus Líquido Foliar en Atomizador (1 L) + Enraizante con Micorrizas (250 g) listo para pedir en nuestra tienda."
                                        ]
                                    ],
                              "s":  "Checklist para hojas verdes y brillantes todo el año"
                          }
                      ],
        "title":  "Mapa de Hojas Amarillas y Calendario Anual de Nutrición Orgánica",
        "file":  "ebooks/eb-nutricion.pdf"
    },
    {
        "accent":  "#f8e6f3",
        "id":  "eb-orquideas",
        "desc":  "Manual ilustrado de 10 páginas reales para entender las raíces epífitas, regar por inmersión sin pudrir y lograr floraciones cada año.",
        "color":  "#742a61",
        "pkgId":  "kit-orquideas",
        "coverTitle":  "SOS Orquídeas",
        "prob":  "orquideas",
        "grad":  "linear-gradient(135deg,#742a61,#b3539b)",
        "pagesData":  [
                          {
                              "t":  "Portada Oficial",
                              "b":  [
                                        [
                                            "Las orquídeas no son difíciles: solo son distintas",
                                            "El 90% de las orquídeas que mueren en casa son tratadas como si fueran geranios de tierra. En cuanto entiendes cómo viven en la selva, duran décadas y florecen cada año."
                                        ],
                                        [
                                            "Lo que encontrarás en estas 10 páginas",
                                            "• Secreto epífito: raíces que respiran y hacen fotosíntesis.\n• Los 5 errores mortales (incluyendo el mito de los hielos).\n• Semáforo visual de raíces y riego por inmersión paso a paso.\n• Cambio de corteza, corte de vara floral e inducción de botones."
                                        ]
                                    ],
                              "s":  "Guía Especializada Phalaenopsis · Floración Anual"
                          },
                          {
                              "t":  "El Secreto Epífito · Cómo Viven en la Naturaleza",
                              "b":  [
                                        [
                                            "Viven abrazadas a las ramas de los árboles",
                                            "Las Phalaenopsis no son parásitas ni viven enterradas en lodo: se sujetan a la corteza alta de los árboles tropicales donde reciben lluvia tibia pasajera y viento inmediato."
                                        ],
                                        [
                                            "Sus raíces tienen \"velamen\" esponjoso y clorofila",
                                            "Esa capa gruesa que recubre la raíz absorbe agua y nutrientes en minutos durante el aguacero y después necesita rodearse de AIRE y LUZ filtrada."
                                        ],
                                        [
                                            "Por qué usan maceta transparente",
                                            "No es solo estética: te permite ver el color interno de las raíces y permite que sigan realizando fotosíntesis."
                                        ]
                                    ],
                              "s":  "Entiende su origen y nunca volverás a ahogar una orquídea"
                          },
                          {
                              "t":  "Los 5 Errores que Matan al 90% de las Orquídeas",
                              "b":  [
                                        [
                                            "1. Regar con cubos de hielo (Mito peligroso)",
                                            "Las Phalaenopsis son plantas tropicales sensibles al frío; el hielo quema el tejido celular del velamen y provoca choque térmico."
                                        ],
                                        [
                                            "2. Dejar agua acumulada en el portamacetas decorativo",
                                            "Si el fondo queda sumergido en 2 cm de agua estancada, las raíces se pudren sin oxígeno en menos de una semana."
                                        ],
                                        [
                                            "3. Plantarlas en tierra negra común o peat moss puro",
                                            "Compacta y asfixia todo el sistema radicular.\n4. Mojar la corona central (unión superior de hojas) de noche.\n5. Exponerlas a sol directo de mediodía tras un cristal (quema hojas)."
                                        ]
                                    ],
                              "s":  "Evita estas prácticas desde hoy mismo"
                          },
                          {
                              "t":  "El Semáforo Visual de las Raíces",
                              "b":  [
                                        [
                                            "LUZ VERDE (Raíces verde intenso y brillante)",
                                            "Significa ALTO al riego. El velamen sigue lleno de humedad. Aunque hayan pasado 8 días, espera."
                                        ],
                                        [
                                            "LUZ PLATEADA / GRISÁCEA (Raíces blanco-plateadas)",
                                            "Significa ADELANTE: momento exacto de hidratar. Tanto las raíces superiores como las del fondo de la maceta se ven plateadas y la maceta se siente ligera."
                                        ],
                                        [
                                            "RAÍCES AÉREAS (Las que salen fuera de la maceta)",
                                            "¡Nunca las cortes! Son antenas respiratorias totalmente sanas y normales; no intentes forzarlas a entrar rompiéndolas."
                                        ]
                                    ],
                              "s":  "Olvida regar \"todos los domingos\": lee el color real"
                          },
                          {
                              "t":  "Riego por Inmersión Paso a Paso",
                              "b":  [
                                        [
                                            "Paso 1: Prepara el recipiente con agua a temperatura ambiente",
                                            "Llena un tazón limpio con agua reposada o filtrada. Cada 15 días agrega la dosis indicada de Alimento Líquido Premium para Orquídeas M\u0026M."
                                        ],
                                        [
                                            "Paso 2: Sumerge 3/4 partes de la maceta por 10 minutos",
                                            "Introduce la maceta transparente cuidando que el nivel del agua quede 1 cm por debajo del cuello de las hojas. Verás cómo las raíces cambian de plateado a verde esmeralda."
                                        ],
                                        [
                                            "Paso 3: Escurrido total obligatorio (5 minutos)",
                                            "Saca la maceta y déjala escurrir en el fregadero hasta que no caiga ni una sola gota antes de regresarla a su portamacetas ventilado."
                                        ]
                                    ],
                              "s":  "La técnica profesional de 10 minutos sin riesgo"
                          },
                          {
                              "t":  "Anatomía del Sustrato Epífito Profesional",
                              "b":  [
                                        [
                                            "1. Corteza de pino seleccionada y tratada (Base estructural)",
                                            "Trozos firmes que dejan cámaras grandes de aire entre raíz y raíz mientras guardan la humedad justa en su superficie."
                                        ],
                                        [
                                            "2. Carbón vegetal hortícola (Filtro purificador)",
                                            "Absorbe impurezas, previene proliferación de hongos y bacterias ácidas y retarda la descomposición de la corteza."
                                        ],
                                        [
                                            "3. Fibra natural controlada",
                                            "Aporta puentes ligeros de humedad uniforme en climas secos como el centro y norte de México."
                                        ]
                                    ],
                              "s":  "Qué necesita tener la mezcla dentro de la maceta"
                          },
                          {
                              "t":  "Cuándo y Cómo Trasplantar tu Orquídea",
                              "b":  [
                                        [
                                            "El mejor momento para hacerlo",
                                            "Justo cuando termina su floración y empiezan a asomar puntitas verdes nuevas en las raíces. (Solo trasplanta con flor si detectas emergencia por raíces podridas)."
                                        ],
                                        [
                                            "Corte sanitario seguro",
                                            "1) Humedece raíces 10 min para volverlas flexibles.\n2) Retira toda la corteza vieja deshecha.\n3) Con tijera desinfectada corta SOLO raíces cafés huecas o blandas como papel; conserva todas las firmes (sean verdes o amarillas claras del centro)."
                                        ],
                                        [
                                            "Acomodo firme",
                                            "Coloca la planta al centro y rellena con Sustrato Profesional Orquídeas 1 kg dando golpecitos laterales a la maceta."
                                        ]
                                    ],
                              "s":  "Renueva su casa cada 18 a 24 meses"
                          },
                          {
                              "t":  " cayó la Última Flor: ¿Qué Hago con la Vara?",
                              "b":  [
                                        [
                                            "Caso A: La vara floral se puso amarilla o seca color paja",
                                            "Ya cumplió su ciclo completo. Córtala limpia a 2 cm de la base con tijera desinfectada para que la orquídea ahorre energía y forme hojas y raíces fuertes."
                                        ],
                                        [
                                            "Caso B: La vara sigue verde y firme",
                                            "Cuenta desde abajo hacia arriba los \"nudos\" (pequeños anillos triangulares). Haz un corte diagonal limpio 1.5 cm por encima del 3er nudo: de ahí puede brotar una sub-vara lateral con flores nuevas."
                                        ],
                                        [
                                            "Tip de experto",
                                            "Si la planta tiene pocas hojas o está débil, conviene cortar la vara entera para priorizar su salud y obtener una floración doble la próxima temporada."
                                        ]
                                    ],
                              "s":  "Las dos opciones correctas según el estado del tallo floral"
                          },
                          {
                              "t":  "Cómo Provocar una Nueva Vara Espectacular",
                              "b":  [
                                        [
                                            "1. Iluminación abundante pero filtrada",
                                            "Colócala a menos de 1 metro de una ventana orientada al este o con cortina traslúcida. Hojas verde manzana = luz ideal; hojas verde muy oscuro = le falta luz para florecer."
                                        ],
                                        [
                                            "2. El estímulo natural de temperatura (Otoño)",
                                            "Un descenso ligero de 4 °C a 5 °C entre el día y la noche cerca de la ventana durante 3 semanas le avisa biológicamente que es hora de emitir vara."
                                        ],
                                        [
                                            "3. Nutrición quincenal constante",
                                            "El Alimento Líquido Orquídeas 400 ml aporta los bionutrientes exactos para formar más botones por vara y evitar su caída prematura."
                                        ]
                                    ],
                              "s":  "Luz brillante + contraste nocturno + bionutrición"
                          },
                          {
                              "t":  "Bitácora Anual de Orquídeas y Paquete M\u0026M",
                              "b":  [
                                        [
                                            "Checklist de revisión semanal (1 minuto)",
                                            "[  ] Revisar color de raíces antes de decidir si toca inmersión.\n[  ] Verificar que el portamacetas esté 100% seco al fondo.\n[  ] Secar con servilleta de papel si cayó alguna gota en el centro de las hojas.\n[  ] Revisar axilas y envés con Neem 250 ml preventivo cada mes."
                                        ],
                                        [
                                            "Paquete Orquídeas en Flor Huertos M\u0026M",
                                            "Incluye Sustrato Profesional Corteza (1 kg) + Alimento Líquido Orquídeas (400 ml) + Neem Preventivo (250 ml) con 21% de ahorro en tienda."
                                        ]
                                    ],
                              "s":  "Resumen rápido para conservar a la mano"
                          }
                      ],
        "title":  "Manual SOS Orquídeas: Riego por Inmersión, Raíces y Vara Floral",
        "file":  "ebooks/eb-orquideas.pdf"
    },
    {
        "accent":  "#efebe9",
        "id":  "eb-trasplante",
        "desc":  "Manual práctico de 8 páginas reales con proporciones exactas de sustrato, uso de micorrizas y protocolo anti-marchitez de 72 horas.",
        "color":  "#5d4037",
        "pkgId":  "kit-trasplante",
        "coverTitle":  "Trasplante Cero Shock",
        "prob":  "trasplante",
        "grad":  "linear-gradient(135deg,#5d4037,#9c6f5e)",
        "pagesData":  [
                          {
                              "t":  "Portada Oficial",
                              "b":  [
                                        [
                                            "Por qué se ponen tristes las plantas después de trasplantarlas",
                                            "Cambiar de maceta equivale a una mudanza quirúrgica para los pelos absorbentes microscópicos de la raíz. Con la preparación correcta, tu planta ni siquiera se detiene: dispara hojas nuevas."
                                        ],
                                        [
                                            "Contenido de estas 8 páginas",
                                            "• 6 señales de que urge trasplante (y cuándo NO hacerlo).\n• Regla de tallas de maceta y drenaje.\n• Recetario exacto de mezclas por familia de plantas.\n• Inoculación de micorrizas y protocolo de las primeras 72 horas."
                                        ]
                                    ],
                              "s":  "Guía Gratuita · Cambia de Maceta Sin Perder ni una Planta"
                          },
                          {
                              "t":  "Cuándo Sí y Cuándo NO Trasplantar",
                              "b":  [
                                        [
                                            "Señales inequívocas de que tu planta pide casa nueva",
                                            "1. Raíces saliendo por los agujeros inferiores de drenaje.\n2. El agua se escurre de golpe por las orillas o tarda demasiado en bajar.\n3. La planta se seca al día siguiente de regarla porque ya casi no queda sustrato.\n4. La maceta plástica se deforma o la planta cabecea por su peso."
                                        ],
                                        [
                                            "Cuándo esperar un poco",
                                            "• Recién llegada a tu casa: dale primero 10–14 días de aclimatación a tu luz.\n• En pleno invierno frío o plena floración (salvo emergencia por pudrición)."
                                        ]
                                    ],
                              "s":  "Aprende a elegir el momento ideal"
                          },
                          {
                              "t":  "La Regla de Oro de los 3 a 5 Centímetros",
                              "b":  [
                                        [
                                            "Por qué una maceta enorme pudre raíces pequeñas",
                                            "Si pasas una planta de una maceta de 12 cm a una de 30 cm, todo el volumen de tierra alrededor quedará mojado por semanas sin raíces que beban esa agua, generando hongos y asfixia."
                                        ],
                                        [
                                            "Cómo medir la talla perfecta",
                                            "Elige una maceta nueva que mida únicamente entre 3 y 5 cm más de diámetro total que la actual (o 5 a 8 cm en plantas grandes de piso como ficus o monstera adulta)."
                                        ],
                                        [
                                            "Drenaje innegociable",
                                            "Toda maceta debe tener orificios amplios abajo. Nunca pongas una capa gruesa de piedras grandes al fondo pensando que drena más: eleva el nivel de saturación."
                                        ]
                                    ],
                              "s":  "El error más común: pasar a una maceta gigante"
                          },
                          {
                              "t":  "Los 3 Pilares de un Sustrato Profesional",
                              "b":  [
                                        [
                                            "1. Estructura y Aireación Mineral (30%)",
                                            "Perlita, tepojal o pómez crean canales permanentes de oxígeno que no se aplastan con los meses de riego."
                                        ],
                                        [
                                            "2. Retención Esponjosa Inteligente (30–40%)",
                                            "La Fibra de Coco Premium lavada guarda hasta 8 veces su peso en humedad disponible sin formar lodo pesado."
                                        ],
                                        [
                                            "3. Nutrición Orgánica Viva (30%)",
                                            "El Humus de Lombriz aporta nutrientes disponibles y microorganismos. Nuestro Sustrato Premium M\u0026M ya integra esta proporción equilibrada."
                                        ]
                                    ],
                              "s":  "Por qué la tierra negra sola se vuelve cemento en maceta"
                          },
                          {
                              "t":  "Recetario Exacto por Tipo de Planta",
                              "b":  [
                                        [
                                            "Receta 1 · Interior y Tropicales (Monstera, Pothos, Filodendros, Helechos)",
                                            "• 70% Sustrato Premium Humus + Minerales M\u0026M\n• 30% Fibra de Coco Premium para esponjosidad extra."
                                        ],
                                        [
                                            "Receta 2 · Hortalizas, Frutales en Maceta y Aromáticas",
                                            "• 60% Sustrato Premium M\u0026M\n• 25% Humus de Lombriz Californiana extra\n• 15% Fibra de Coco."
                                        ],
                                        [
                                            "Receta 3 · Suculentas, Cactus y Rosas del Desierto",
                                            "• 60% Sustrato Premium M\u0026M + 40% mineral drenante adicional (perlita/tepojal). Riego espaciado."
                                        ]
                                    ],
                              "s":  "Prepara la cama ideal según la especie que tengas"
                          },
                          {
                              "t":  "El Escudo Secreto · Enraizante con Micorrizas",
                              "b":  [
                                        [
                                            "¿Qué son las micorrizas?",
                                            "Son hongos benéficos simbióticos que se unen a las raíces de tu planta funcionando como miles de extensiones microscópicas que buscan agua y fósforo donde la raíz sola no alcanza."
                                        ],
                                        [
                                            "Beneficio directo durante el trasplante",
                                            "Reducen hasta en un 80% el estrés hídrico post-cambio, protegen el cuello radicular frente a patógenos y aceleran el anclaje en la nueva maceta."
                                        ],
                                        [
                                            "Regla clave de aplicación",
                                            "Las micorrizas deben TOCAR físicamente las raíces: espolvorea 1 cucharadita directo en el hueco de plantación y sobre el cepellón."
                                        ]
                                    ],
                              "s":  "La alianza natural de 400 millones de años"
                          },
                          {
                              "t":  "Trasplante Paso a Paso Sin Romper Raíces",
                              "b":  [
                                        [
                                            "1. Hidratación 24 horas antes",
                                            "Riega tu planta el día anterior: así el cepellón estará unido y flexible, ni seco desmoronándose ni escurriendo lodo."
                                        ],
                                        [
                                            "2. Extracción suave y revisión",
                                            "Sostén la base del tallo entre tus dedos, inclina la maceta y presiona ligeramente sus paredes (nunca jales del tallo). Si las raíces dan vueltas apretadas en espiral abajo, aflójalas suavemente con las yemas."
                                        ],
                                        [
                                            "3. Nivel del cuello y relleno sin aplastar",
                                            "Coloca base de sustrato, espolvorea Micorrizas, centra la planta a la misma altura que tenía antes (no entierres el tallo de más) y rellena dando palmaditas externas a la maceta."
                                        ]
                                    ],
                              "s":  "Técnica limpia de principio a fin"
                          },
                          {
                              "t":  "Las Primeras 72 Horas y Paquete Recomendado",
                              "b":  [
                                        [
                                            "Cuidados inmediatos tras terminar",
                                            "[  ] Dar un primer riego lento y profundo de asentamiento para eliminar bolsas grandes de aire.\n[  ] Colocar en sombra luminosa / luz indirecta suave por 5 días (evita sol directo fuerte recién trasplantada).\n[  ] No aplicar fertilizantes sintéticos; deja trabajar a las Micorrizas y al Humus.\n[  ] Volver a regar solo cuando los primeros 3 cm superiores empiecen a secar."
                                        ],
                                        [
                                            "Paquete Trasplante Seguro Huertos M\u0026M",
                                            "Incluye Sustrato Premium M\u0026M (3 L) + Fibra de Coco (3 L) + Enraizante con Micorrizas (250 g) con ahorro especial en tienda."
                                        ]
                                    ],
                              "s":  "Checklist post-trasplante para recuperación perfecta"
                          }
                      ],
        "title":  "Recetario de Sustratos por Planta y Checklist de Trasplante Cero Shock",
        "file":  "ebooks/eb-trasplante.pdf"
    },
    {
        "accent":  "#e3f2fd",
        "id":  "eb-huerto",
        "desc":  "Manual práctico de 10 páginas reales para iniciar tu huerto urbano en balcón o patio y cosechar germinados frescos desde el día 5.",
        "color":  "#16466b",
        "pkgId":  "kit-huerto",
        "coverTitle":  "5 Cosechas en Casa",
        "prob":  "huerto",
        "grad":  "linear-gradient(135deg,#16466b,#2e7db5)",
        "pagesData":  [
                          {
                              "t":  "Portada Oficial",
                              "b":  [
                                        [
                                            "Tu primer bocado cultivado en casa cambia todo",
                                            "No necesitas jardín grande ni experiencia previa: con una ventana iluminada, un balcón o un rincón de patio puedes cosechar hojas frescas, aromáticas y germinados llenos de nutrientes."
                                        ],
                                        [
                                            "Contenido de este Mini Ebook (10 páginas)",
                                            "• Mapa solar: qué sembrar según la luz real de tu casa.\n• Tabla de tamaños y profundidades de macetas.\n• Paso a paso de tus primeras 5 cosechas ganadoras.\n• Asociación de cultivos, riego y biodiversidad urbana."
                                        ]
                                    ],
                              "s":  "Guía Gratuita · De Cero a Cosechar tus Propios Alimentos"
                          },
                          {
                              "t":  "Paso 1 · Mapea las Horas de Sol de tu Espacio",
                              "b":  [
                                        [
                                            "Zona A: Sol abundante (5 a 7+ horas de sol directo)",
                                            "Ideal para cultivos de FRUTO y flor: jitomate cherry, chile serrano, pimiento morrón, fresa, calabacita y romero."
                                        ],
                                        [
                                            "Zona B: Sol parcial / Semisombra luminosa (3 a 4 horas de sol)",
                                            "Perfecta para cultivos de HOJA y RAÍZ: lechugas, espinaca, acelga, arúgula, rábano, betabel, cilantro, perejil y menta."
                                        ],
                                        [
                                            "Zona C: Interior con luz indirecta (Barra de cocina)",
                                            "Ideal para GERMINADOS comestibles en frasco (amaranto, lenteja, alfalfa) y microgreens rápidos."
                                        ]
                                    ],
                              "s":  "El 80% del éxito en el huerto depende de elegir según tu luz"
                          },
                          {
                              "t":  "Paso 2 · Contenedores y Profundidades Exactas",
                              "b":  [
                                        [
                                            "Profundidad de 15 a 20 cm (Jardineras y macetas bajas)",
                                            "Suficiente para rábanos, lechugas de hoja suelta, espinaca, arúgula, cilantro, cebollín y fresas."
                                        ],
                                        [
                                            "Profundidad de 25 a 30 cm (Macetas medianas)",
                                            "Acelga grande, betabel, zanahoria corta, albahaca arbustiva, kale y chiles pequeños."
                                        ],
                                        [
                                            "Profundidad de 35 a 45 cm / 18–20 Litros (Macetas profundas)",
                                            "Indispensable para jitomate cherry, jitomate saladette, berenjena y pepino, acompañados de un tutor firme desde jóvenes."
                                        ]
                                    ],
                              "s":  "Cuánto espacio necesita cada raíz para producir bien"
                          },
                          {
                              "t":  "Cosecha #1 · Germinados de Amaranto en 5 Días",
                              "b":  [
                                        [
                                            "Qué necesitas en tu cocina",
                                            "1 sobre de Semillas Ecológicas de Amaranto M\u0026M, 1 frasco limpio de boca ancha y 1 trozo de tela tul/malla fina con liga."
                                        ],
                                        [
                                            "Calendario exacto día por día",
                                            "• Noche 1: Lava 1 cucharada sopera de semillas y déjalas en remojo con agua purificada 8 horas.\n• Día 1 al 4: Escurre toda el agua a través de la malla. Enjuaga con agua fresca cada mañana y cada noche, dejando el frasco inclinado boca abajo a 45° en sombra ventilada.\n• Día 5: Ponlos 2 horas cerca de luz indirecta para activar clorofila y ¡disfrútalos en ensaladas, tostadas o bowls!"
                                        ]
                                    ],
                              "s":  "Tu victoria rápida llena de hierro, calcio y proteína vegetal"
                          },
                          {
                              "t":  "Cosechas #2 y #3 · Lechugas Eternas y Rábanos",
                              "b":  [
                                        [
                                            "Cosecha #2: Lechugas de corte continuo (35 días)",
                                            "Siembra a solo 0.5 cm de profundidad manteniendo la humedad superficial con atomizador hasta germinar. Secreto: NO arranques la lechuga entera; corta con tijera las hojas exteriores grandes y el corazón central seguirá dándote hojas nuevas por 2 meses."
                                        ],
                                        [
                                            "Cosecha #3: Rabanitos crujientes (25 a 30 días)",
                                            "Uno de los cultivos más veloces del mundo: germinan en 3 a 4 días. Deja 5 cm de separación entre cada semilla y mantén humedad constante para que salgan tiernos y suaves."
                                        ]
                                    ],
                              "s":  "Resultados rápidos para mantener la motivación al máximo"
                          },
                          {
                              "t":  "Cosechas #4 y #5 · Aromáticas y Jitomate Cherry",
                              "b":  [
                                        [
                                            "Cosecha #4: Albahaca y Cilantro siempre tupidos",
                                            "Truco de poda en albahaca: corta siempre justo arriba de un par de hojitas laterales (nudo); de ahí saldrán DOS ramas nuevas en vez de una sola vara larga con flor."
                                        ],
                                        [
                                            "Cosecha #5: Jitomate Cherry en maceta de 35–40 cm",
                                            "Entierra dos tercios del tallo inicial al trasplantarlo con Micorrizas (todo el tallo enterrado sacará raíces fuertes). Poda los \"chupones\" axilares si es indeterminado y abona cada 15 días con Humus de Lombriz."
                                        ]
                                    ],
                              "s":  "Aroma diario en tu cocina y tus primeros frutos al sol"
                          },
                          {
                              "t":  "Tabla de Asociación de Cultivos en Maceta",
                              "b":  [
                                        [
                                            "Combinaciones ganadoras (Buenos vecinos)",
                                            "• Jitomate + Albahaca + Caléndula: mejor sabor y menos mosca blanca.\n• Lechuga + Rábano + Cebollín: aprovechan distinta profundidad y velocidad.\n• Chile + Cilantro / Orégano: excelente equilibrio de humedad y protección."
                                        ],
                                        [
                                            "Vecinos que prefieren macetas separadas",
                                            "• Menta y Hierbabuena: sus raíces son tan vigorosas e invasivas que siempre deben ir en su propia maceta individual.\n• Jitomate lejos de hinojo o papa."
                                        ]
                                    ],
                              "s":  "Qué sembrar junto en la misma jardinera y qué separar"
                          },
                          {
                              "t":  "Riego Inteligente en Huerto Urbano",
                              "b":  [
                                        [
                                            "Horarios óptimos",
                                            "Temprano por la mañana (7–9 am) o al caer la tarde. Riega siempre directo a la base del sustrato, evitando mojar las hojas de jitomates y calabazas de noche para prevenir hongos como el oídio."
                                        ],
                                        [
                                            "Acolchado protector (Mulch)",
                                            "Cubre la superficie de tus macetas al sol con 2 cm de hoja seca limpia, paja o fibra de coco: reduce la evaporación del agua a la mitad en días calurosos."
                                        ]
                                    ],
                              "s":  "Cómo regar macetas sin lavar nutrientes ni pudrir"
                          },
                          {
                              "t":  "Biodiversidad Urbana · Polinizadores y Aves",
                              "b":  [
                                        [
                                            "Flores aliadas entre tus hortalizas",
                                            "Intercalar lavanda, cempasúchil, albahaca en flor o caléndula atrae abejas y sírfidos que polinizan tus jitomates y chiles multiplicando la cosecha."
                                        ],
                                        [
                                            "Control biológico natural con aves",
                                            "Colocar una Casa Nido de Aves Artesanal en jardín o terraza invita a pequeñas aves insectívoras que mantienen a raya orugas y pulgones de forma natural."
                                        ]
                                    ],
                              "s":  "Convierte tu balcón o jardín en un ecosistema vivo"
                          },
                          {
                              "t":  "Bitácora de Mi Primer Huerto y Paquete M\u0026M",
                              "b":  [
                                        [
                                            "Checklist de inicio exitoso",
                                            "[  ] Medir mis horas de sol directo antes de elegir semillas.\n[  ] Preparar macetas con drenaje usando Sustrato Premium + Fibra de Coco + Humus.\n[  ] Iniciar hoy mismo mi primer frasco de Germinados de Amaranto en cocina.\n[  ] Abonar con Humus de Lombriz cada 15–30 días según cultivo."
                                        ],
                                        [
                                            "Paquete Mi Primer Huerto en Casa Huertos M\u0026M",
                                            "Incluye Sustrato Premium (3 L) + Humus de Lombriz (3 L) + Fibra de Coco (3 L) + Semillas Ecológicas de Amaranto con descuento directo en tienda."
                                        ]
                                    ],
                              "s":  "Lista de arranque para tu primera semana"
                          }
                      ],
        "title":  "Tus Primeras 5 Cosechas en Casa + Guía Rápida de Germinados",
        "file":  "ebooks/eb-huerto.pdf"
    }
];

/* ---------------- 6. RECOMPENSAS ESTILO STARBUCKS (SEMILLAS 🌱) ---------------- */
const REWARDS = [
  { id:'rw-80', t:'Bono $80 MXN de descuento', c:180, discount:80, type:'fixed', desc:'Aplicable directo en tu bolsa en pedidos desde $350 MXN.' },
  { id:'rw-amaranto', t:'Semillas de Amaranto sin costo', c:260, prodId:'semillas-amaranto', type:'gift', desc:'Agrega un sobre ecológico de Amaranto de regalo a tu pedido.' },
  { id:'rw-15pct', t:'15% de descuento en tu compra', c:420, discount:15, type:'pct', desc:'Bonificación porcentual sobre toda tu bolsa actual.' },
  { id:'rw-mic', t:'Enraizante con Micorrizas gratis', c:550, prodId:'enraizante-mic', type:'gift', desc:'Nuestro concentrado radicular de 250 g ($229) sin costo.' },
  { id:'rw-kit', t:'Bono $250 MXN para Paquetes', c:900, discount:250, type:'fixed', desc:'Recompensa mayor aplicable en cualquier paquete o producto.' }
];

const LEVELS = [['Semilla',0],['Brote',150],['Plántula',350],['Arbusto',650],['Árbol',1000],['Bosque',1600]];
const ADVISORS = ['Ing. Martín M.','Bióloga Mariana M.'];
const TOPICS = ['Control de plagas','Nutrición y hojas amarillas','Cuidado de orquídeas','Trasplante sin estrés','Huerto en casa'];

/* ---------------- ILUSTRACIÓN LIMPIA DE ENVASES MINIMALISTAS ---------------- */
function pkgSVG(p){
  const c = p.color || '#143d22';
  if(p.pkg === 'spray'){
    return `<svg viewBox="0 0 120 150" fill="none">
      <rect x="48" y="22" width="24" height="12" rx="2" fill="#1d241f"/>
      <path d="M40 14h38l8 8H40z" fill="${c}"/><path d="M74 21l13 9-4 5-12-7" fill="${c}"/>
      <rect x="34" y="34" width="52" height="102" rx="16" fill="${c}"/>
      <rect x="39" y="54" width="42" height="60" rx="6" fill="#fcfcfa"/>
      <text x="60" y="76" text-anchor="middle" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="#121914" font-family="Georgia,serif">HUERTOS</text>
      <text x="60" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="${c}" font-family="Georgia,serif">M&amp;M</text>
      <line x1="47" y1="96" x2="73" y2="96" stroke="${c}" stroke-width="1" opacity=".5"/>
      <text x="60" y="106" text-anchor="middle" font-size="6.5" letter-spacing="1" fill="#666" font-family="sans-serif">100% ORGÁNICO</text>
    </svg>`;
  }
  if(p.pkg === 'bottle'){
    return `<svg viewBox="0 0 120 150" fill="none">
      <rect x="46" y="16" width="28" height="15" rx="3" fill="#1d241f"/>
      <rect x="32" y="31" width="56" height="105" rx="14" fill="${c}"/>
      <rect x="38" y="52" width="44" height="62" rx="6" fill="#fcfcfa"/>
      <text x="60" y="75" text-anchor="middle" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="#121914" font-family="Georgia,serif">FÓRMULA</text>
      <text x="60" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="${c}" font-family="Georgia,serif">M&amp;M</text>
      <line x1="46" y1="96" x2="74" y2="96" stroke="${c}" stroke-width="1" opacity=".5"/>
      <text x="60" y="106" text-anchor="middle" font-size="6.5" letter-spacing="1" fill="#666" font-family="sans-serif">CONCENTRADO</text>
    </svg>`;
  }
  if(p.pkg === 'kit'){
    return `<svg viewBox="0 0 130 150" fill="none">
      <path d="M18 32h58l4 102a6 6 0 01-6 6H20a6 6 0 01-6-6l4-102z" fill="${c}"/>
      <rect x="24" y="54" width="46" height="58" rx="5" fill="#fcfcfa"/>
      <text x="47" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="#121914" font-family="Georgia,serif">M&amp;M</text>
      <text x="47" y="92" text-anchor="middle" font-size="6.5" letter-spacing="1" fill="${c}" font-family="sans-serif">SISTEMA</text>
      <rect x="64" y="46" width="46" height="94" rx="13" fill="#1a2e20" stroke="#fff" stroke-width="2.5"/>
      <rect x="71" y="66" width="32" height="48" rx="5" fill="#fcfcfa"/>
      <text x="87" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#1a2e20" font-family="Georgia,serif">RAÍZ</text>
    </svg>`;
  }
  if(p.pkg === 'house'){
    return `<svg viewBox="0 0 120 150" fill="none">
      <path d="M18 62L60 24l42 38H18z" fill="#5c4338"/>
      <rect x="28" y="60" width="64" height="70" rx="6" fill="#b88c65"/>
      <circle cx="60" cy="90" r="13" fill="#231912"/>
      <rect x="56" y="110" width="8" height="12" rx="4" fill="#5c4338"/>
    </svg>`;
  }
  if(p.pkg === 'seeds'){
    return `<svg viewBox="0 0 120 150" fill="none">
      <rect x="26" y="22" width="68" height="110" rx="8" fill="#f5efe4" stroke="${c}" stroke-width="2"/>
      <rect x="34" y="44" width="52" height="66" rx="5" fill="#fff"/>
      <text x="60" y="73" text-anchor="middle" font-size="10" font-weight="700" fill="${c}" font-family="Georgia,serif">M&amp;M</text>
      <text x="60" y="88" text-anchor="middle" font-size="7" letter-spacing="1.2" fill="#555" font-family="sans-serif">SEMILLAS</text>
    </svg>`;
  }
  return `<svg viewBox="0 0 120 150" fill="none">
    <path d="M25 26h70l5 104a7 7 0 01-7 7H27a7 7 0 01-7-7l5-104z" fill="${c}"/>
    <rect x="34" y="50" width="52" height="62" rx="6" fill="#fcfcfa"/>
    <text x="60" y="74" text-anchor="middle" font-size="8" font-weight="700" letter-spacing="1.2" fill="#121914" font-family="Georgia,serif">HUERTOS</text>
    <text x="60" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="${c}" font-family="Georgia,serif">M&amp;M</text>
    <line x1="44" y1="96" x2="76" y2="96" stroke="${c}" stroke-width="1" opacity=".45"/>
    <text x="60" y="105" text-anchor="middle" font-size="6.5" letter-spacing="1" fill="#666" font-family="sans-serif">SUSTRATO VIVO</text>
  </svg>`;
}

/* ---------------- BASE DE DATOS Y ESTADO ---------------- */
function uid(){ return Math.random().toString(36).slice(2,9) }
function dateAgo(d){ const t=new Date(); t.setDate(t.getDate()-d); return t.toISOString().slice(0,10) }
function dateAhead(d){ return dateAgo(-d) }
function fmt(d){ return new Date(d+'T12:00').toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'}) }
function money(n){ return '$' + Number(n).toLocaleString('es-MX') + ' MXN' }
function moneyShort(n){ return '$' + Number(n).toLocaleString('es-MX') }
const seedsFor = amount => Math.max(5, Math.round(amount / 10));

function seed(){
  const users = [
    { id:'admin', name:'Administrador M&M', email:'admin@huertosmm.com', pass:'admin', role:'admin', city:'Querétaro', points:0, spent:0, enroll:{}, ases:[], redeemed:[], activeCoupon:null },
    { id:'u-maria', name:'María González', email:'maria@huertos.com', pass:'1234', role:'client', phone:'442 555 0110', city:'Querétaro', address:'Av. Universidad 240, Centro', zip:'76000',
      joined:dateAgo(140), points:340, spent:1491,
      enroll:{ pla:{done:[0,1],quiz:false,date:dateAgo(20)}, nut:{done:[0,1,2],quiz:true,date:dateAgo(45)} },
      ases:[{id:uid(),topic:'Cuidado de orquídeas',date:dateAhead(4),status:'Confirmada',mode:'Videollamada',advisor:ADVISORS[1],notes:''}],
      redeemed:[], activeCoupon:null },
    { id:'u-luis', name:'Luis Hernández', email:'luis@correo.com', pass:'1234', role:'client', phone:'55 4123 8890', city:'CDMX', address:'Col. Roma Norte 118', zip:'06700',
      joined:dateAgo(60), points:190, spent:898, enroll:{}, ases:[], redeemed:[], activeCoupon:null }
  ];
  const orders = [
    { folio:'MM-2041', userId:null, guest:true, customer:'Roberto Sánchez (Invitado)', email:'roberto@gmail.com', city:'CDMX', address:'Insurgentes Sur 1420', date:dateAgo(1), status:'Confirmado',
      items:[{id:'sustrato-mm-3l',name:'Sustrato Premium M&M (3 L)',price:179,qty:2},{id:'enraizante-mic',name:'Enraizante con Micorrizas (250 g)',price:229,qty:1}],
      subtotal:587, shipping:89, discount:0, total:676, seedsEarned:0 },
    { folio:'MM-2018', userId:'u-maria', guest:false, customer:'María González', email:'maria@huertos.com', city:'Querétaro', address:'Av. Universidad 240', date:dateAgo(11), status:'Entregado',
      items:[{id:'kit-cero-plagas',name:'Paquete Rescate Cero Plagas',price:489,qty:1},{id:'kit-orquideas',name:'Paquete Orquídeas en Flor',price:429,qty:1}],
      subtotal:918, shipping:0, discount:0, total:918, seedsEarned:92 }
  ];
  return { users, orders };
}

let DB = JSON.parse(localStorage.getItem(DB_KEY) || 'null') || seed();
let CART = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
const save = () => localStorage.setItem(DB_KEY, JSON.stringify(DB));
const saveCart = () => localStorage.setItem(CART_KEY, JSON.stringify(CART));
save();

/* ---------------- ESTADO DE NAVEGACIÓN (0 POP-UPS: TODO EN PÁGINA) ---------------- */
let ME = DB.users.find(u => u.id === sessionStorage.getItem('huertos_user')) || null;
let PAGE = 'home';          // home | problem | shop | offers | pdp | courses | course | blog | post | ebooks | ebook | ases | auth | checkout | receipt | acct | admin
let PREV_PAGE = 'home';
let ACTIVE_PROB = 'plagas';
let CUR_PROD = 'kit-cero-plagas';
let PDP_QTY = 1;
let CUR_COURSE = 'pla';
let COURSE_TAB = 'videos';
let CUR_LESSON = 0;
let CUR_POST = 'v-pla';
let CUR_EBOOK = 'eb-plagas';
let EBOOK_PAGE = 0;
let AUTH_MODE = 'login';
let AUTH_NEXT = null;
let LAST_ORDER = null;

let SHOP_CAT = 'Todos';
let SHOP_PROB = 'all';
let SHOP_SORT = 'feat';
let SEARCH_OPEN = false;
let SEARCH_Q = '';
let BLOG_TYPE = 'all';
let ACCT_TAB = 'overview';
let ADMIN_TAB = 'dash';
let HERO_IDX = 0;
let SIDE_OPEN = false;
let BAG_OPEN = false;
let JUST_ADDED = null;
let charts = [];

const level = p => { let i=0; LEVELS.forEach((l,k)=>{ if(p>=l[1]) i=k }); return i };
const progress = (u,c) => { const e=u.enroll?.[c.id]; if(!e) return 0; return Math.round(((e.done.length + (e.quiz?1:0)) / (c.lessons.length+1))*100) };
const cartCount = () => CART.reduce((s,x)=>s+x.qty, 0);
const cartSubtotal = () => CART.reduce((s,x)=>{ const p=PRODUCTS.find(k=>k.id===x.id); return s + (p?p.price*x.qty:0); }, 0);

function go(page, opts={}){
  if(page !== PAGE && !['auth','checkout','receipt'].includes(PAGE)) PREV_PAGE = PAGE;
  PAGE = page;
  if(opts.prob) ACTIVE_PROB = opts.prob;
  if(opts.prod){ CUR_PROD = opts.prod; PDP_QTY = 1; }
  if(opts.course){ CUR_COURSE = opts.course; COURSE_TAB = opts.ctab || 'videos'; CUR_LESSON = 0; }
  if(opts.post) CUR_POST = opts.post;
  if(opts.ebook){ CUR_EBOOK = opts.ebook; EBOOK_PAGE = 0; }
  if(opts.acctTab) ACCT_TAB = opts.acctTab;
  if(opts.adminTab) ADMIN_TAB = opts.adminTab;
  if(opts.shopProb !== undefined) SHOP_PROB = opts.shopProb;
  if(opts.cat) SHOP_CAT = opts.cat;
  if(opts.authMode) AUTH_MODE = opts.authMode;
  SIDE_OPEN = false;
  BAG_OPEN = false;
  document.body.classList.toggle('has-pdp-bar', PAGE === 'pdp');
  render();
  if(!opts.keepScroll) window.scrollTo({top:0, behavior:'smooth'});
}

function addToCart(prodId, qty=1, openBag=false){
  const p = PRODUCTS.find(x=>x.id===prodId);
  if(!p) return;
  const ex = CART.find(x=>x.id===prodId);
  if(ex) ex.qty += qty; else CART.push({id:prodId, qty});
  saveCart();
  JUST_ADDED = prodId;
  if(openBag) BAG_OPEN = true;
  render();
  setTimeout(()=>{ if(JUST_ADDED===prodId){ JUST_ADDED=null; render(); } }, 1400);
}

function calcCartTotals(){
  const subtotal = cartSubtotal();
  let discount = 0, couponLabel = '';
  if(ME && ME.activeCoupon){
    const rw = REWARDS.find(r=>r.id===ME.activeCoupon);
    if(rw){
      if(rw.type==='fixed' && subtotal >= 250){ discount = Math.min(subtotal, rw.discount); couponLabel = rw.t; }
      else if(rw.type==='pct'){ discount = Math.round(subtotal * (rw.discount/100)); couponLabel = rw.t; }
    }
  }
  const afterDisc = Math.max(0, subtotal - discount);
  const shipping = afterDisc === 0 ? 0 : (afterDisc >= 699 ? 0 : 89);
  const total = afterDisc + shipping;
  const seeds = seedsFor(afterDisc);
  return { subtotal, discount, couponLabel, shipping, total, seeds };
}

/* ---------------- HEADER FIJO + DRAWER LATERAL FIJO + BOLSA LATERAL ---------------- */
function headerHTML(){
  const cnt = cartCount();
  return `
  <div class="announce">
    Envío gratis desde $699 MXN <span>·</span> 100% Orgánico <span>·</span> Compra sin cuenta o suma Semillas
  </div>
  <header class="site-header">
    <div class="header-in">
      <div class="hdr-left">
        <button class="icon-btn" id="btn-side" aria-label="Abrir menú">
          <span class="ms">menu</span>
        </button>
        <nav class="desk-nav">
          <button class="${PAGE==='home'||PAGE==='problem'?'on':''}" data-nav="home">Soluciones</button>
          <button class="${PAGE==='offers'?'on':''}" data-nav="offers">Paquetes</button>
          <button class="${PAGE==='shop'?'on':''}" data-nav="shop">Productos</button>
          <button class="${PAGE==='courses'||PAGE==='course'?'on':''}" data-nav="courses">Cursos</button>
          <button class="${PAGE==='blog'||PAGE==='post'?'on':''}" data-nav="blog">Blog</button>
          <button class="${PAGE==='ebooks'||PAGE==='ebook'?'on':''}" data-nav="ebooks">Ebooks Gratis</button>
        </nav>
      </div>

      <button class="brand" id="go-home">
        <img src="${LOGO}" onerror="this.src='https://huertosmm.com/media/logo.png'" alt="Huertos M&M">
        <span class="brand-name">Huertos M&amp;M</span>
      </button>

      <div class="hdr-right">
        ${ME && ME.role==='admin' ? `
          <button class="btn btn-o btn-sm" id="btn-adm-switch" style="margin-right:4px">${PAGE==='admin'?'Tienda':'Admin'}</button>
        ` : ''}
        ${ME && ME.role==='client' ? `
          <button class="seeds-pill" data-acct="rewards" title="Mis Recompensas">${ME.points} 🌱</button>
        ` : ''}
        <button class="icon-btn" id="btn-search-tog" aria-label="Buscar">
          <span class="ms">${SEARCH_OPEN?'close':'search'}</span>
        </button>
        <button class="icon-btn" id="btn-acct" aria-label="Mi cuenta" title="${ME ? ME.name : 'Iniciar sesión'}">
          <span class="ms">${ME ? 'account_circle' : 'person'}</span>
        </button>
        <button class="bag-btn" id="btn-bag">
          <span class="ms" style="font-size:19px">shopping_bag</span>
          <span class="bag-cnt">${cnt}</span>
        </button>
      </div>
    </div>

    ${SEARCH_OPEN ? `
      <div class="search-bar">
        <form class="search-in" id="search-form">
          <span class="ms" style="color:var(--muted)">search</span>
          <input id="q-inp" placeholder="Buscar por planta, síntoma o producto (ej. mosca blanca, orquídeas, humus)…" value="${SEARCH_Q}" autofocus>
          ${SEARCH_Q ? `<button type="button" id="q-clear" style="font-size:12px;color:var(--muted)">Limpiar</button>` : ''}
          <button type="submit" class="btn btn-d btn-sm">Buscar</button>
        </form>
      </div>
    ` : ''}
  </header>

  ${SIDE_OPEN ? sideDrawerHTML() : ''}
  ${BAG_OPEN ? bagDrawerHTML() : ''}`;
}

function sideDrawerHTML(){
  return `
  <div class="backdrop" id="side-bg"></div>
  <aside class="side-drawer">
    <div class="drw-h">
      <span class="brand-name" style="font-size:21px">Menú</span>
      <button class="icon-btn" id="close-side"><span class="ms">close</span></button>
    </div>
    <div class="drw-b">
      <div class="drw-sec-label">Soluciones según tu necesidad</div>
      ${PROBLEMS.map(p=>`
        <button class="drw-need" data-prob="${p.id}">
          <img src="${p.img}" alt="${p.short}" loading="lazy">
          <div><b>${p.short}</b><small>Paquete · Curso · Guía</small></div>
          <span class="ms" style="color:var(--light);font-size:18px">chevron_right</span>
        </button>
      `).join('')}

      <div class="drw-sec-label">Explorar tienda y academia</div>
      <button class="drw-link" data-nav="home"><span>Inicio</span><span class="ms">north_east</span></button>
      <button class="drw-link" data-nav="offers"><span>Paquetes ahorrativos</span><span class="ms">north_east</span></button>
      <button class="drw-link" data-nav="shop"><span>Todos los productos</span><span class="ms">north_east</span></button>
      <button class="drw-link" data-nav="courses"><span>Cursos en video (Español)</span><span class="ms">north_east</span></button>
      <button class="drw-link" data-nav="blog"><span>Blog: videos y artículos</span><span class="ms">north_east</span></button>
      <button class="drw-link" data-nav="ebooks"><span>Mini Ebooks gratuitos (PDF)</span><span class="ms">north_east</span></button>
      <button class="drw-link" data-nav="ases"><span>Asesoría personalizada 1-a-1</span><span class="ms">north_east</span></button>
    </div>
    <div class="drw-f">
      ${ME ? `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <div><b style="font-size:14px;display:block">${ME.name}</b><small style="color:var(--muted)">${ME.role==='client'?ME.points+' Semillas 🌱':'Administrador'}</small></div>
          <button id="side-logout" style="font-size:12px;color:var(--muted);text-decoration:underline">Salir</button>
        </div>
        <button class="btn btn-d w100 btn-sm" id="side-go-acct">${ME.role==='admin'?'Ir a Panel Admin':'Ir a Mi Cuenta y Recompensas'}</button>
      ` : `
        <button class="btn btn-d w100 btn-sm" id="side-go-auth">Iniciar sesión / Crear cuenta gratis</button>
      `}
    </div>
  </aside>`;
}

function bagDrawerHTML(){
  const { subtotal, discount, couponLabel, shipping, total, seeds } = calcCartTotals();
  const freeLeft = Math.max(0, 699 - (subtotal - discount));
  return `
  <div class="backdrop" id="bag-bg"></div>
  <aside class="bag-drawer">
    <div class="drw-h">
      <div>
        <b style="font-family:var(--serif);font-size:22px;font-weight:600">Tu Bolsa (${cartCount()})</b>
      </div>
      <button class="icon-btn" id="close-bag"><span class="ms">close</span></button>
    </div>
    <div class="drw-b">
      ${CART.length ? `
        <div style="margin-bottom:18px">
          <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:6px;color:var(--muted)">
            <span>${freeLeft>0 ? `Faltan ${moneyShort(freeLeft)} para envío sin costo` : 'Envío estándar sin costo desbloqueado'}</span>
            <b>${Math.min(100,Math.round(((subtotal-discount)/699)*100))}%</b>
          </div>
          <div class="bar"><i style="width:${Math.min(100,Math.round(((subtotal-discount)/699)*100))}%"></i></div>
        </div>

        ${CART.map(item => {
          const p = PRODUCTS.find(x=>x.id===item.id);
          if(!p) return '';
          return `
            <div class="citem">
              <div class="cthumb">${pkgSVG(p)}</div>
              <div>
                <b style="font-size:13.5px;display:block;line-height:1.3">${p.name}</b>
                <small style="color:var(--muted)">${moneyShort(p.price)}</small><br>
                <div class="qty">
                  <button data-qminus="${p.id}">−</button>
                  <span>${item.qty}</span>
                  <button data-qplus="${p.id}">+</button>
                </div>
              </div>
              <div style="text-align:right">
                <b style="font-size:14px">${moneyShort(p.price*item.qty)}</b><br>
                <button data-qdel="${p.id}" style="font-size:11.5px;color:var(--light);margin-top:6px">Quitar</button>
              </div>
            </div>`;
        }).join('')}

        <div style="margin-top:16px;padding:12px 14px;border-radius:10px;background:var(--bg-soft);font-size:12.5px;color:var(--muted)">
          ${ME
            ? `Con tu cuenta activa sumarás <b style="color:var(--forest)">+${seeds} Semillas 🌱</b> en esta compra.`
            : `Puedes pagar directo como <b style="color:var(--ink)">invitado</b> sin crear usuario, o <button id="bag-login" style="color:var(--forest);font-weight:600;text-decoration:underline">iniciar sesión</button> para ganar +${seeds} Semillas.`}
        </div>
      ` : `
        <div style="text-align:center;padding:64px 16px;color:var(--muted)">
          <span class="ms" style="font-size:38px;color:var(--light);margin-bottom:10px;display:block">shopping_bag</span>
          <p style="margin-bottom:18px;font-size:14px">Tu bolsa está vacía por ahora.</p>
          <button class="btn btn-o btn-sm" id="bag-explore">Explorar soluciones</button>
        </div>
      `}
    </div>
    ${CART.length ? `
      <div class="drw-f">
        <div style="display:flex;justify-content:space-between;font-size:13px;color:var(--muted);margin-bottom:4px"><span>Subtotal</span><span>${moneyShort(subtotal)}</span></div>
        ${discount>0 ? `<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--forest);margin-bottom:4px"><span>${couponLabel}</span><span>−${moneyShort(discount)}</span></div>` : ''}
        <div style="display:flex;justify-content:space-between;font-size:13px;color:var(--muted);margin-bottom:12px"><span>Envío nacional</span><span>${shipping===0?'Sin costo':moneyShort(shipping)}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:17px;font-weight:600;padding-top:10px;border-top:1px solid var(--line);margin-bottom:14px">
          <span>Total</span><span>${money(total)}</span>
        </div>
        <button class="btn btn-p w100" id="go-checkout">Proceder al pago</button>
      </div>
    ` : ''}
  </aside>`;
}

/* ---------------- TARJETAS EDITORIALES REUTILIZABLES ---------------- */
function prodCardHTML(p){
  const added = JUST_ADDED === p.id;
  return `
  <article class="pcard">
    <div class="pcard-media" data-pview="${p.id}">
      <img class="studio-bg" src="${p.bgImg}" alt="" loading="lazy">
      <span class="p-tag ${p.oldPrice?'sale':''}">${p.badge}</span>
      ${pkgSVG(p)}
    </div>
    <span class="pcard-cat">${p.cat} · ${p.size}</span>
    <h4 data-pview="${p.id}">${p.name}</h4>
    <div class="pcard-meta">★ ${p.rating.toFixed(1)} (${p.reviews}) · +${seedsFor(p.price)} 🌱</div>
    <div class="pcard-price">
      <b>${moneyShort(p.price)}</b>
      ${p.oldPrice ? `<s>${moneyShort(p.oldPrice)}</s>` : ''}
    </div>
    <button class="pcard-btn ${added?'added':''}" data-add="${p.id}">
      ${added ? '✓ En tu bolsa' : 'Agregar a la bolsa'}
    </button>
  </article>`;
}

function postCardHTML(p){
  const isVid = p.type === 'video';
  return `
  <article class="bcard">
    <div class="bcard-img" data-post="${p.id}">
      <img src="${p.img}" alt="${p.title}" loading="lazy">
      <span class="bcard-badge">
        <span class="ms" style="font-size:15px;color:${isVid?'#b3261e':'var(--forest)'}">${isVid?'play_circle':'photo_camera'}</span>
        ${isVid ? 'Video YouTube · Español' : 'Artículo con Fotografía'}
      </span>
    </div>
    <div class="bcard-body">
      <span class="pcard-cat">${p.cat} · ${p.read}</span>
      <h4 data-post="${p.id}">${p.title}</h4>
      <p>${p.ex}</p>
      <div>
        <button class="link-u" data-post="${p.id}">
          ${isVid ? 'Reproducir video y guía' : 'Leer artículo completo'}
          <span class="ms" style="font-size:16px">arrow_forward</span>
        </button>
      </div>
    </div>
  </article>`;
}

function ebookCardHTML(eb){
  const total = eb.pagesData.length;
  return `
  <div class="ebook-ed">
    <div class="ebook-spine" style="background:${eb.grad};cursor:pointer" data-ebook="${eb.id}">
      <small>HUERTOS M&amp;M</small>
      <b>${eb.coverTitle}</b>
      <small>${total} PÁGS. PDF</small>
    </div>
    <div>
      <span class="eyebrow" style="margin-bottom:4px">Material Gratuito · ${total} páginas reales verificadas</span>
      <h4 style="font-size:22px;margin-bottom:6px;cursor:pointer" data-ebook="${eb.id}">${eb.title}</h4>
      <p style="font-size:13.5px;color:var(--muted)">${eb.desc}</p>
    </div>
    <div class="ebook-actions">
      <button class="btn btn-d btn-sm" data-ebook="${eb.id}">Leer ${total} páginas en línea</button>
      <a class="btn btn-o btn-sm" href="${eb.file}" download>Descargar PDF (${total} págs.)</a>
    </div>
  </div>`;
}

function ytPlayerHTML(ytId, title){
  if(location.protocol === 'file:'){
    return `
      <div class="yt-frame" style="background:url('https://i.ytimg.com/vi/${ytId}/hqdefault.jpg') center/cover">
        <a class="yt-mock" href="https://www.youtube.com/watch?v=${ytId}" target="_blank" rel="noopener"
           style="display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(12,18,14,.46);color:#fff;gap:12px;text-align:center;padding:20px">
          <div class="play-circle" style="position:static"><span class="ms" style="font-size:28px">play_arrow</span></div>
          <b style="font-size:14.5px">Reproducir tutorial en español en YouTube ↗</b>
          <small style="opacity:.85;font-size:12px;max-width:420px">En vista de archivo local (file://) se abre directo en YouTube; en servidor web (http://localhost:8080 o dominio) se reproduce aquí mismo.</small>
        </a>
      </div>`;
  }
  return `
    <div class="yt-frame">
      <iframe src="https://www.youtube.com/embed/${ytId}?rel=0&hl=es" title="${title}"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen></iframe>
    </div>`;
}

/* ---------------- HUB ENFOCADO 1 · 2 · 3 SOBRE FONDO BLANCO ---------------- */
function solutionStageHTML(probId){
  const pr = PROBLEMS.find(x=>x.id===probId) || PROBLEMS[0];
  const pkg = PRODUCTS.find(p=>p.mainProb===pr.id);
  const indiv = PRODUCTS.filter(p=>!p.isPkg && p.prob.includes(pr.id)).slice(0,3);
  const crs = COURSES.find(c=>c.prob===pr.id) || COURSES[0];
  const posts = POSTS.filter(b=>b.prob===pr.id);
  const ebook = EBOOKS.find(e=>e.prob===pr.id);
  const addedPkg = pkg && JUST_ADDED === pkg.id;

  return `
  <div class="solution-stage" id="solution-stage">
    <div class="sol-banner">
      <div class="sol-banner-img"><img src="${pr.img}" alt="${pr.short}"></div>
      <div class="sol-banner-txt">
        <span class="eyebrow">${pr.label} · Ruta Enfocada en 3 Pasos</span>
        <h3>${pr.title}</h3>
        <p>${pr.heroDesc}</p>
        <div class="tabs" style="margin:18px 0 0">
          ${PROBLEMS.map(p=>`<button class="${p.id===pr.id?'on':''}" data-switch-prob="${p.id}">${p.short}</button>`).join('')}
        </div>
      </div>
    </div>

    <div class="sol-body">
      <!-- 01. PAQUETE SOLUCIÓN -->
      <div class="sol-block">
        <div class="sec-head" style="margin-bottom:20px">
          <div>
            <span class="eyebrow">01 · El Paquete</span>
            <h3 style="font-size:30px">Sistema completo para ${pr.short.toLowerCase()}</h3>
          </div>
          <button class="link-u" data-nav="shop">Ver todos los productos <span class="ms" style="font-size:16px">arrow_forward</span></button>
        </div>

        ${pkg ? `
          <div class="pkg-editorial">
            <div class="pkg-ed-media" data-pview="${pkg.id}" style="cursor:pointer">
              <img class="bg-photo" src="${pr.img}" alt="">
              <div class="pkg-render">${pkgSVG(pkg)}</div>
            </div>
            <div class="pkg-ed-info">
              <span class="pcard-cat">Paquete Recomendado · ${pkg.badge}</span>
              <h4 style="font-size:28px;margin:6px 0 10px;cursor:pointer" data-pview="${pkg.id}">${pkg.name}</h4>
              <p style="color:var(--muted);font-size:14.5px">${pkg.desc}</p>
              <div class="pkg-chips">
                ${(pkg.includes||[]).map(i=>`<span>✓ ${i}</span>`).join('')}
              </div>
              <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
                <div>
                  <b style="font-size:22px;font-weight:600">${money(pkg.price)}</b>
                  ${pkg.oldPrice ? `<s style="color:var(--light);font-size:14px;margin-left:8px">${moneyShort(pkg.oldPrice)}</s>` : ''}
                </div>
                <button class="btn btn-p" data-add="${pkg.id}">${addedPkg ? '✓ Agregado a tu bolsa' : 'Agregar paquete a la bolsa'}</button>
                <button class="btn btn-o btn-sm" data-pview="${pkg.id}">Ver ficha técnica</button>
              </div>
            </div>
          </div>
        ` : ''}

        <p style="font-size:12px;text-transform:uppercase;letter-spacing:.12em;color:var(--light);font-weight:700;margin-bottom:14px">O elige fórmulas individuales de esta línea</p>
        <div class="prod-grid">${indiv.map(prodCardHTML).join('')}</div>
      </div>

      <!-- 02. CURSO EN VIDEO + MATERIAL GRÁFICO Y ESCRITO -->
      <div class="sol-block">
        <div class="sec-head" style="margin-bottom:20px">
          <div>
            <span class="eyebrow">02 · El Curso en Video</span>
            <h3 style="font-size:30px">Aprende a aplicarlo paso a paso</h3>
          </div>
          <button class="link-u" data-nav="courses">Ver todos los cursos <span class="ms" style="font-size:16px">arrow_forward</span></button>
        </div>

        <div class="course-ed">
          <div class="course-ed-img" data-course="${crs.id}">
            <img src="https://i.ytimg.com/vi/${crs.ytId}/hqdefault.jpg" alt="${crs.title}">
            <div class="play-circle"><span class="ms" style="font-size:28px">play_arrow</span></div>
          </div>
          <div class="course-ed-body">
            <span class="pcard-cat">${crs.duration} · Nivel ${crs.level} · +${crs.pts} 🌱</span>
            <h4 style="font-size:26px;margin:6px 0 8px;cursor:pointer" data-course="${crs.id}">${crs.title}</h4>
            <p style="font-size:14px;color:var(--muted)">${crs.desc}</p>
            <div class="course-pillars">
              <div class="cpillar"><span class="ms">videocam</span><div><b>${crs.lessons.length} Módulos en Video</b><div style="color:var(--muted);font-size:12px">Tutoriales en español paso a paso.</div></div></div>
              <div class="cpillar"><span class="ms">auto_awesome_mosaic</span><div><b>Material Gráfico</b><div style="color:var(--muted);font-size:12px">Láminas visuales de diagnóstico.</div></div></div>
              <div class="cpillar"><span class="ms">description</span><div><b>Cuaderno Escrito</b><div style="color:var(--muted);font-size:12px">PDF descargable de 4 páginas.</div></div></div>
            </div>
            <button class="btn btn-d btn-sm" data-course="${crs.id}">Entrar al curso y materiales</button>
          </div>
        </div>
      </div>

      <!-- 03. BLOG (YOUTUBE + FOTOS) Y MINI EBOOK GRATUITO -->
      <div class="sol-block" style="padding-bottom:0">
        <div class="sec-head" style="margin-bottom:20px">
          <div>
            <span class="eyebrow">03 · Blog Multimedia &amp; Material Gratuito</span>
            <h3 style="font-size:30px">Videos, lectura ilustrada y Mini Ebook</h3>
          </div>
          <button class="link-u" data-nav="blog">Ver todo el blog <span class="ms" style="font-size:16px">arrow_forward</span></button>
        </div>

        <div class="blog-grid">${posts.map(postCardHTML).join('')}</div>
        ${ebook ? ebookCardHTML(ebook) : ''}
      </div>
    </div>
  </div>`;
}

/* ---------------- PÁGINA 1: PORTADA EDITORIAL (ESTILO FLOW + HIERBAS ORGÁNICAS) ---------------- */
function homeView(){
  const h = PROMOS[HERO_IDX];
  const featured = PRODUCTS.slice(5, 9);
  return `
  <div class="view">
    <!-- 1. HERO EDITORIAL DE GRAN FORMATO -->
    <section class="hero-flow">
      <div class="hero-grid">
        <div class="hero-media">
          <img src="${h.img}" alt="${h.title}">
        </div>
        <div class="hero-copy">
          <span class="eyebrow">${h.eyebrow}</span>
          <h1>${h.title}</h1>
          <p>${h.desc}</p>
          <div class="hero-actions">
            <button class="btn btn-p" data-hero="${h.cta1[1]}">${h.cta1[0]}</button>
            <button class="btn btn-o" data-hero="${h.cta2[1]}">${h.cta2[0]}</button>
          </div>
          <div class="hero-dots">
            ${PROMOS.map((_,i)=>`<button class="${i===HERO_IDX?'on':''}" data-hdot="${i}" aria-label="Cambiar portada ${i+1}"></button>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- VALORES LIMPIOS -->
    <div class="trust-strip">
      <div class="trust-in">
        <div class="trust-item"><span class="ms">eco</span><div><b>100% Orgánico</b>Seguro para hogar y mascotas</div></div>
        <div class="trust-item"><span class="ms">local_shipping</span><div><b>Envíos a todo México</b>Sin costo desde $699 MXN</div></div>
        <div class="trust-item"><span class="ms">lock_open</span><div><b>Compra sin registro</b>Opcional acumular Semillas</div></div>
        <div class="trust-item"><span class="ms">verified</span><div><b>4.96 ★ Verificado</b>+840 jardines documentados</div></div>
      </div>
    </div>

    <!-- 2. SOLUCIONES EN BASE A LAS NECESIDADES -->
    <section class="section container" id="needs-sec">
      <div class="sec-head">
        <div>
          <span class="eyebrow">Diagnóstico por Necesidad</span>
          <h2>¿Qué necesita hoy tu planta?</h2>
          <p>Elige tu situación para desplegar su paquete exacto, su curso en video y su guía gratuita.</p>
        </div>
      </div>

      <div class="snap-rail">
        ${PROBLEMS.map(p=>`
          <button class="need-card ${ACTIVE_PROB===p.id?'active':''}" data-pick-prob="${p.id}">
            <img src="${p.img}" alt="${p.short}" loading="lazy">
            <div class="need-info">
              <small>${p.label}</small>
              <h3>${p.short}</h3>
              <p>${p.cardDesc}</p>
              <span class="need-pill">${ACTIVE_PROB===p.id ? 'Viendo solución abajo' : 'Explorar 1 · 2 · 3'} <span class="ms" style="font-size:15px">south</span></span>
            </div>
          </button>
        `).join('')}
      </div>

      ${solutionStageHTML(ACTIVE_PROB)}
    </section>

    <!-- 3. PRUEBAS DE USO Y RESULTADOS COMPROBADOS -->
    <section class="section section-border" id="proof-sec" style="background:var(--bg-soft)">
      <div class="container">
        <div class="sec-head">
          <div>
            <span class="eyebrow">Pruebas Reales de Uso · 4.96 ★</span>
            <h2>Resultados observados semana a semana</h2>
            <p>Seguimientos documentados en hogares y balcones de México utilizando nuestros sistemas orgánicos.</p>
          </div>
          <button class="link-u" data-nav="offers">Ver paquetes evaluados <span class="ms" style="font-size:16px">arrow_forward</span></button>
        </div>

        <div class="proof-grid">
          ${PROOFS.map(pf=>`
            <article class="proof-card">
              <div class="proof-img">
                <img src="${pf.img}" alt="${pf.prodName}" loading="lazy">
                <span class="proof-timeline">${pf.timeline}</span>
              </div>
              <div class="proof-body">
                <div class="stars-row">★★★★★</div>
                <blockquote>${pf.quote}</blockquote>
                <p>${pf.detail}</p>
                <div class="proof-foot">
                  <div>
                    <b style="display:block;color:var(--ink)">${pf.author}</b>
                    <span style="color:var(--light)">${pf.city} · Compra verificada</span>
                  </div>
                  <button class="link-u" data-pview="${pf.prodId}" style="font-size:12px">Ver paquete</button>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 4. ESENCIALES INDIVIDUALES -->
    <section class="section container">
      <div class="sec-head">
        <div>
          <span class="eyebrow">Botica del Jardín</span>
          <h2>Fórmulas individuales esenciales</h2>
        </div>
        <button class="link-u" data-nav="shop">Ver los ${PRODUCTS.length} productos <span class="ms" style="font-size:16px">arrow_forward</span></button>
      </div>
      <div class="prod-grid">${featured.map(prodCardHTML).join('')}</div>
    </section>

    <!-- 5. RECOMPENSAS OPCIONALES (SIN MEMBRESÍAS FORZOSAS) -->
    <section class="section section-border container">
      <div class="card" style="background:var(--bg-soft);padding:36px 24px;display:grid;gap:24px;border-radius:var(--r-lg)">
        <div style="max-width:680px">
          <span class="eyebrow">Programa Semillas Raíz · Sin Suscripciones</span>
          <h2 style="font-size:clamp(28px,5vw,40px);margin-bottom:10px">Compra libremente como invitado, o acumula recompensas con tu cuenta gratuita.</h2>
          <p style="color:var(--muted);font-size:15px">Todos nuestros precios son públicos. Si decides iniciar sesión, cada $10 MXN de compra y cada curso completado suman Semillas canjeables por descuentos directos en tu bolsa.</p>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          ${ME ? `
            <button class="btn btn-p" data-acct="rewards">Consultar mis ${ME.points} Semillas 🌱</button>
            <button class="btn btn-o" data-acct="orders">Mi historial de pedidos</button>
          ` : `
            <button class="btn btn-p" id="home-join">Crear cuenta gratuita (+50 🌱)</button>
            <button class="btn btn-o" data-nav="shop">Comprar sin cuenta</button>
          `}
        </div>
      </div>
    </section>
  </div>`;
}

/* ---------------- PÁGINA 2: FICHA DE PRODUCTO EN PÁGINA (0 POP-UP!) ---------------- */
function pdpView(){
  const p = PRODUCTS.find(x=>x.id===CUR_PROD) || PRODUCTS[0];
  const rel = PRODUCTS.filter(x=>x.id!==p.id && x.prob.some(pr=>p.prob.includes(pr))).slice(0,4);
  const matchingProof = PROOFS.find(pf=>pf.prodId===p.id) || PROOFS[0];
  const added = JUST_ADDED === p.id;

  return `
  <div class="view container" style="padding-bottom:64px">
    <div class="back-bar">
      <button class="link-u" id="btn-back" style="border:none"><span class="ms" style="font-size:18px">west</span> Volver</button>
      <span style="font-size:12px;color:var(--light)">${p.cat}</span>
    </div>

    <div class="pdp-grid">
      <div class="pdp-gallery">
        <img src="${p.bgImg}" alt="">
        <span class="p-tag ${p.oldPrice?'sale':''}" style="top:16px;left:16px">${p.badge}</span>
        ${pkgSVG(p)}
      </div>

      <div>
        <span class="eyebrow">${p.cat} · ${p.size}</span>
        <h1 style="font-size:clamp(30px,6vw,44px);margin-bottom:10px">${p.name}</h1>
        <div style="display:flex;align-items:center;gap:12px;font-size:13px;color:var(--muted);margin-bottom:18px">
          <span style="color:var(--ochre)">★★★★★</span>
          <span>${p.rating.toFixed(1)} (${p.reviews} reseñas verificadas)</span>
          <span class="pill gold">+${seedsFor(p.price)} 🌱</span>
        </div>

        <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:18px">
          <b style="font-size:26px;font-weight:600">${money(p.price)}</b>
          ${p.oldPrice ? `<s style="color:var(--light);font-size:16px">${moneyShort(p.oldPrice)}</s>` : ''}
        </div>

        <p style="color:var(--muted);font-size:15px;margin-bottom:20px">${p.desc}</p>

        ${p.includes ? `
          <div style="margin-bottom:22px">
            <small style="font-size:11px;text-transform:uppercase;letter-spacing:.1em;font-weight:700;color:var(--muted);display:block;margin-bottom:8px">Incluye en este paquete:</small>
            <div class="pkg-chips" style="margin:0">${p.includes.map(i=>`<span>✓ ${i}</span>`).join('')}</div>
          </div>
        ` : ''}

        <div style="display:flex;gap:12px;align-items:center;margin-bottom:28px;flex-wrap:wrap">
          <div class="qty" style="height:46px;padding:0 6px;margin:0">
            <button id="pdp-minus" style="width:34px;height:44px">−</button>
            <span style="min-width:28px;font-size:14px">${PDP_QTY}</span>
            <button id="pdp-plus" style="width:34px;height:44px">+</button>
          </div>
          <button class="btn btn-p" id="pdp-add" style="flex:1">${added ? '✓ En tu bolsa' : `Agregar a la bolsa · ${moneyShort(p.price*PDP_QTY)}`}</button>
          <button class="btn btn-d" id="pdp-buy">Comprar ahora</button>
        </div>

        <div class="acc-item">
          <h4>Origen e Ingredientes</h4>
          <p style="font-size:14px;color:var(--muted)">${p.origin || 'Insumos botánicos y minerales 100% orgánicos libres de sintéticos.'}</p>
        </div>
        <div class="acc-item">
          <h4>Modo de Uso y Aplicación</h4>
          <p style="font-size:14px;color:var(--muted)">${p.howTo}</p>
        </div>
        <div class="acc-item">
          <h4>Prueba de Uso Documentada</h4>
          <p style="font-size:14px;color:var(--ink);font-style:italic;margin-bottom:4px">${matchingProof.quote}</p>
          <small style="color:var(--light)">${matchingProof.author} · ${matchingProof.city} (${matchingProof.timeline})</small>
        </div>
      </div>
    </div>

    <div class="section" style="padding-bottom:0">
      <h3 style="font-size:28px;margin-bottom:20px">Complementos recomendados</h3>
      <div class="prod-grid">${rel.map(prodCardHTML).join('')}</div>
    </div>

    <!-- Barra inferior fija en móvil para agregar con el pulgar -->
    <div class="mobile-buy-bar">
      <div>
        <b style="font-size:15px;display:block">${moneyShort(p.price * PDP_QTY)}</b>
        <small style="font-size:11px;color:var(--muted)">${p.size}</small>
      </div>
      <button class="btn btn-p btn-sm" id="pdp-mob-add" style="min-height:42px;padding:0 20px">${added ? '✓ Agregado' : 'Agregar a la bolsa'}</button>
    </div>
  </div>`;
}

/* ---------------- PÁGINA 3: CATÁLOGO Y PAQUETES ---------------- */
function shopView(onlyOffers=false){
  const cats = ['Todos', ...new Set(PRODUCTS.map(p=>p.cat))];
  let list = PRODUCTS.filter(p => {
    if(onlyOffers && !(p.isPkg || p.oldPrice)) return false;
    if(!onlyOffers && SHOP_CAT !== 'Todos' && p.cat !== SHOP_CAT) return false;
    if(SHOP_PROB !== 'all' && !p.prob.includes(SHOP_PROB)) return false;
    if(SEARCH_Q){
      const hay = (p.name + ' ' + p.cat + ' ' + p.desc).toLowerCase();
      if(!hay.includes(SEARCH_Q.toLowerCase())) return false;
    }
    return true;
  });
  if(SHOP_SORT === 'asc') list.sort((a,b)=>a.price-b.price);
  if(SHOP_SORT === 'desc') list.sort((a,b)=>b.price-a.price);

  return `
  <div class="view container section" style="padding-top:36px">
    <div class="sec-head">
      <div>
        <span class="eyebrow">${onlyOffers ? 'Sistemas Integrales' : 'Tienda Abierta'}</span>
        <h1>${onlyOffers ? 'Paquetes por necesidad y ofertas' : (SEARCH_Q ? `Búsqueda: “${SEARCH_Q}”` : 'Todos los productos')}</h1>
        <p>${list.length} fórmulas disponibles · Precios con IVA incluido.</p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <select id="shop-prob-sel" style="padding:10px 14px;border-radius:99px;border:1px solid var(--line-dark);background:#fff;font-size:13px">
          <option value="all" ${SHOP_PROB==='all'?'selected':''}>Todas las necesidades</option>
          ${PROBLEMS.map(p=>`<option value="${p.id}" ${SHOP_PROB===p.id?'selected':''}>${p.short}</option>`).join('')}
        </select>
        <select id="shop-sort-sel" style="padding:10px 14px;border-radius:99px;border:1px solid var(--line-dark);background:#fff;font-size:13px">
          <option value="feat" ${SHOP_SORT==='feat'?'selected':''}>Ordenar: Destacados</option>
          <option value="asc" ${SHOP_SORT==='asc'?'selected':''}>Menor precio</option>
          <option value="desc" ${SHOP_SORT==='desc'?'selected':''}>Mayor precio</option>
        </select>
      </div>
    </div>

    ${!onlyOffers ? `<div class="tabs">${cats.map(c=>`<button class="${SHOP_CAT===c?'on':''}" data-cat="${c}">${c}</button>`).join('')}</div>` : ''}

    ${list.length ? `<div class="prod-grid">${list.map(prodCardHTML).join('')}</div>` : `
      <div class="card" style="text-align:center;padding:56px 20px">
        <p style="color:var(--muted);margin-bottom:16px">No encontramos resultados con ese criterio.</p>
        <button class="btn btn-o btn-sm" id="reset-shop">Limpiar filtros</button>
      </div>
    `}
  </div>`;
}

/* ---------------- PÁGINA 4: LISTADO Y AULA DE CURSOS EN PÁGINA (0 POP-UP!) ---------------- */
function coursesListView(){
  return `
  <div class="view container section" style="padding-top:36px">
    <div class="sec-head">
      <div>
        <span class="eyebrow">Academia Raíz · En Español</span>
        <h1>Cursos en video con material gráfico y escrito</h1>
        <p>Cada curso integra tutoriales en video, láminas visuales de diagnóstico y un cuaderno PDF descargable de 4 páginas.</p>
      </div>
    </div>
    <div class="grid" style="gap:28px">
      ${COURSES.map(crs=>`
        <div class="course-ed">
          <div class="course-ed-img" data-course="${crs.id}">
            <img src="https://i.ytimg.com/vi/${crs.ytId}/hqdefault.jpg" alt="${crs.title}" loading="lazy">
            <div class="play-circle"><span class="ms" style="font-size:28px">play_arrow</span></div>
          </div>
          <div class="course-ed-body">
            <span class="pcard-cat">${crs.duration} · Nivel ${crs.level} · +${crs.pts} 🌱</span>
            <h3 style="font-size:28px;margin:6px 0 8px;cursor:pointer" data-course="${crs.id}">${crs.title}</h3>
            <p style="color:var(--muted);font-size:14.5px;margin-bottom:18px">${crs.desc}</p>
            <button class="btn btn-d btn-sm" data-course="${crs.id}">Abrir curso y materiales</button>
          </div>
        </div>
      `).join('')}
    </div>
  </div>`;
}

function courseClassroomView(){
  const c = COURSES.find(x=>x.id===CUR_COURSE) || COURSES[0];
  if(ME && !ME.enroll?.[c.id]){
    ME.enroll = ME.enroll || {};
    ME.enroll[c.id] = {done:[], quiz:false, date:dateAgo(0)};
    ME.points += 10; save();
  }
  const e = ME?.enroll?.[c.id] || {done:[], quiz:false};
  const l = c.lessons[CUR_LESSON] || c.lessons[0];
  const vidId = l[3] || c.ytId;
  const guidePdf = `ebooks/guia-${c.id}.pdf`;
  const pkg = PRODUCTS.find(p=>p.mainProb===c.prob);

  return `
  <div class="view container" style="padding-bottom:64px">
    <div class="back-bar">
      <button class="link-u" data-nav="courses" style="border:none"><span class="ms" style="font-size:18px">west</span> Todos los cursos</button>
      <span class="pill gold">+${c.pts} 🌱 al completar</span>
    </div>

    <span class="eyebrow">${c.duration} · Nivel ${c.level}</span>
    <h1 style="font-size:clamp(28px,5vw,42px);margin-bottom:20px">${c.title}</h1>

    <div class="tabs">
      <button class="${COURSE_TAB==='videos'?'on':''}" data-ctab="videos">1. Clases en Video (${c.lessons.length})</button>
      <button class="${COURSE_TAB==='graphic'?'on':''}" data-ctab="graphic">2. Material Gráfico</button>
      <button class="${COURSE_TAB==='written'?'on':''}" data-ctab="written">3. Guía Escrita PDF (4 págs.)</button>
      <button class="${COURSE_TAB==='quiz'?'on':''}" data-ctab="quiz">4. Evaluación</button>
    </div>

    ${COURSE_TAB === 'videos' ? `
      <div class="grid g21" style="align-items:start">
        <div>
          ${ytPlayerHTML(vidId, l[0])}
          <h3 style="font-size:24px;margin-bottom:6px">${l[0]}</h3>
          <p style="color:var(--muted);font-size:14.5px;margin-bottom:18px">${l[2]}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            ${ME ? `
              <button class="btn btn-p btn-sm" id="mark-lesson">${e.done.includes(CUR_LESSON) ? '✓ Módulo completado' : 'Marcar módulo visto (+20 🌱)'}</button>
            ` : `
              <button class="btn btn-o btn-sm" id="course-login-save">Inicia sesión si deseas guardar avance y sumar Semillas</button>
            `}
            <button class="btn btn-o btn-sm" data-ctab="graphic">Siguiente: Ver infografía →</button>
          </div>
        </div>
        <div class="card">
          <b style="font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);display:block;margin-bottom:12px">Temario en video</b>
          ${c.lessons.map((les,idx)=>`
            <button class="drw-link" data-pick-les="${idx}" style="font-weight:${idx===CUR_LESSON?'700':'500'};color:${idx===CUR_LESSON?'var(--forest)':'var(--ink)'}">
              <span>${e.done.includes(idx)?'✓ ':''}${les[0]}</span>
              <small style="color:var(--light)">${les[1]}</small>
            </button>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${COURSE_TAB === 'graphic' ? `
      <div class="card" style="background:var(--bg-soft)">
        <span class="eyebrow">Material Gráfico Oficial</span>
        <h3 style="font-size:28px;margin-bottom:18px">${c.graphic.title}</h3>
        <div class="grid g3">
          ${c.graphic.cells.map(cell=>`
            <div class="card">
              <h4 style="font-size:20px;margin-bottom:8px;color:var(--forest)">${cell[0]}</h4>
              <p style="font-size:14px;color:var(--muted)">${cell[1]}</p>
            </div>
          `).join('')}
        </div>
        <div style="margin-top:22px">
          <button class="btn btn-d btn-sm" data-ctab="written">Ir al Cuaderno Escrito PDF →</button>
        </div>
      </div>
    ` : ''}

    ${COURSE_TAB === 'written' ? `
      <div class="card">
        <span class="eyebrow">Cuaderno Escrito Verificado · 4 Páginas Reales</span>
        <h3 style="font-size:28px;margin-bottom:16px">${c.written.title}</h3>
        ${c.written.checklist.map((it,k)=>`
          <div style="padding:12px 0;border-bottom:1px solid var(--line);font-size:14.5px;display:flex;gap:10px">
            <b style="color:var(--forest)">0${k+1}.</b><span>${it}</span>
          </div>
        `).join('')}
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">
          <a class="btn btn-p" href="${guidePdf}" download><span class="ms">download</span>Descargar Cuaderno PDF (4 páginas)</a>
          <a class="btn btn-o" href="${guidePdf}" target="_blank" rel="noopener">Abrir PDF en pestaña ↗</a>
        </div>
      </div>
    ` : ''}

    ${COURSE_TAB === 'quiz' ? `
      <div class="card" style="max-width:680px">
        <span class="eyebrow">Autoevaluación Práctica</span>
        <h3 style="font-size:26px;margin-bottom:18px">${c.quiz.q}</h3>
        <div id="quiz-box">
          ${c.quiz.o.map((opt,i)=>`
            <button class="btn btn-o w100" data-qopt="${i}" style="justify-content:flex-start;margin-bottom:10px;border-radius:12px">${opt}</button>
          `).join('')}
        </div>
        <div id="quiz-msg" style="margin-top:12px;font-size:14px;font-weight:600"></div>
      </div>
    ` : ''}

    ${pkg ? `
      <div class="card mt" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;background:var(--bg-soft)">
        <div>
          <span class="pcard-cat">Paquete utilizado en este curso</span>
          <h4 style="font-size:22px">${pkg.name} · ${moneyShort(pkg.price)}</h4>
        </div>
        <button class="btn btn-p btn-sm" data-add="${pkg.id}">Agregar paquete a la bolsa</button>
      </div>
    ` : ''}
  </div>`;
}

/* ---------------- PÁGINA 5: BLOG Y VISTA DE ARTÍCULO / VIDEO EN PÁGINA ---------------- */
function blogListView(){
  const list = POSTS.filter(p => BLOG_TYPE==='all' || p.type===BLOG_TYPE);
  return `
  <div class="view container section" style="padding-top:36px">
    <div class="sec-head">
      <div>
        <span class="eyebrow"> Diario Botánico Huertos M&amp;M</span>
        <h1>Videos en español y guías ilustradas</h1>
      </div>
      <div class="tabs" style="margin:0">
        <button class="${BLOG_TYPE==='all'?'on':''}" data-btype="all">Todo (${POSTS.length})</button>
        <button class="${BLOG_TYPE==='video'?'on':''}" data-btype="video">Videos YouTube</button>
        <button class="${BLOG_TYPE==='article'?'on':''}" data-btype="article">Artículos con Fotos</button>
      </div>
    </div>
    <div class="blog-grid">${list.map(postCardHTML).join('')}</div>
  </div>`;
}

function postDetailView(){
  const p = POSTS.find(x=>x.id===CUR_POST) || POSTS[0];
  const isVid = p.type === 'video';
  const rel = (p.relProd||[]).map(id=>PRODUCTS.find(x=>x.id===id)).filter(Boolean);
  if(ME && !ME['r_'+p.id]){ ME['r_'+p.id]=1; ME.points+=5; save(); }

  return `
  <div class="view container" style="max-width:920px;padding-bottom:64px">
    <div class="back-bar">
      <button class="link-u" data-nav="blog" style="border:none"><span class="ms" style="font-size:18px">west</span> Volver al blog</button>
      <span style="font-size:12px;color:var(--light)">${p.cat}</span>
    </div>

    <span class="eyebrow">${p.cat} · ${p.read}</span>
    <h1 style="font-size:clamp(30px,6vw,46px);margin-bottom:16px">${p.title}</h1>
    <p style="font-size:16.5px;color:var(--muted);margin-bottom:26px">${p.ex}</p>

    ${isVid ? `
      ${ytPlayerHTML(p.ytId, p.title)}
      <div class="card" style="background:var(--bg-soft);margin-top:22px">
        <h4 style="font-size:21px;margin-bottom:10px">Puntos esenciales del tutorial</h4>
        <ul style="padding-left:18px;color:var(--muted);font-size:14.5px;line-height:1.8">
          ${(p.points||[]).map(pt=>`<li>${pt}</li>`).join('')}
        </ul>
      </div>
    ` : `
      <div style="border-radius:var(--r-lg);overflow:hidden;margin-bottom:26px;max-height:420px">
        <img src="${p.img}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover">
      </div>
      <div class="grid g2" style="margin-bottom:26px">
        ${(p.gallery||[]).map(g=>`
          <div class="card" style="padding:0;overflow:hidden">
            <img src="${g[0]}" alt="${g[1]}" style="height:210px;width:100%;object-fit:cover">
            <div style="padding:18px">
              <h4 style="font-size:20px;margin-bottom:6px">${g[1]}</h4>
              <p style="font-size:13.5px;color:var(--muted)">${g[2]}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `}

    ${rel.length ? `
      <div class="section" style="padding-bottom:0">
        <h3 style="font-size:26px;margin-bottom:18px">Fórmulas mencionadas en esta guía</h3>
        <div class="prod-grid">${rel.map(prodCardHTML).join('')}</div>
      </div>
    ` : ''}
  </div>`;
}

/* ---------------- PÁGINA 6: MINI EBOOKS Y LECTOR PAGINADO EN PÁGINA (0 POP-UP!) ---------------- */
function ebooksListView(){
  return `
  <div class="view container section" style="padding-top:36px">
    <div class="sec-head">
      <div>
        <span class="eyebrow">Biblioteca Abierta Huertos M&amp;M</span>
        <h1>Mini Ebooks gratuitos descargables</h1>
        <p>Manuales completos verificados página por página para leer en línea desde tu celular o guardar en PDF.</p>
      </div>
    </div>
    <div>${EBOOKS.map(ebookCardHTML).join('')}</div>
  </div>`;
}

function ebookReaderView(){
  const eb = EBOOKS.find(x=>x.id===CUR_EBOOK) || EBOOKS[0];
  const total = eb.pagesData.length;
  const pg = eb.pagesData[EBOOK_PAGE] || eb.pagesData[0];
  const pkg = PRODUCTS.find(p=>p.id===eb.pkgId);
  if(ME && !ME['eb_'+eb.id]){ ME['eb_'+eb.id]=1; ME.points+=10; save(); }

  return `
  <div class="view container" style="max-width:920px;padding-bottom:64px">
    <div class="back-bar">
      <button class="link-u" data-nav="ebooks" style="border:none"><span class="ms" style="font-size:18px">west</span> Todos los Mini Ebooks</button>
      <a class="btn btn-p btn-sm" href="${eb.file}" download><span class="ms" style="font-size:16px">download</span> Descargar PDF (${total} págs.)</a>
    </div>

    <span class="eyebrow">Mini Ebook Gratuito · ${total} Páginas Reales</span>
    <h1 style="font-size:clamp(26px,5vw,38px);margin-bottom:20px">${eb.title}</h1>

    <div class="eb-pager">
      <button class="btn btn-o btn-sm" id="eb-prev" ${EBOOK_PAGE===0?'disabled style="opacity:.35"':''}>← Anterior</button>
      <div class="eb-dots">
        ${eb.pagesData.map((_,i)=>`<button class="${i===EBOOK_PAGE?'on':''}" data-ebp="${i}">${i+1}</button>`).join('')}
      </div>
      <button class="btn btn-o btn-sm" id="eb-next" ${EBOOK_PAGE===total-1?'disabled style="opacity:.35"':''}>Siguiente →</button>
    </div>

    <div class="eb-sheet">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding-bottom:14px;border-bottom:2px solid var(--ink);margin-bottom:20px">
        <div>
          <small style="font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:var(--forest);font-weight:700">${eb.coverTitle} · Página ${EBOOK_PAGE+1} de ${total}</small>
          <h2 style="font-size:28px;margin-top:4px">${pg.t}</h2>
          <p style="font-size:13.5px;color:var(--muted)">${pg.s}</p>
        </div>
        <span class="pill">${EBOOK_PAGE+1} / ${total}</span>
      </div>

      ${pg.b.map(blk=>`
        <div style="padding:16px 18px;border-radius:12px;background:var(--bg-soft);border:1px solid var(--line);margin-bottom:14px">
          <h4 style="font-size:19px;margin-bottom:6px;color:var(--forest)">${blk[0]}</h4>
          <p style="font-size:14px;color:var(--ink);white-space:pre-line;line-height:1.7">${blk[1]}</p>
        </div>
      `).join('')}

      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:14px;border-top:1px solid var(--line);font-size:12px;color:var(--light);flex-wrap:wrap;gap:10px">
        <span>Huertos M&amp;M · Material Gratuito Verificado</span>
        <a href="${eb.file}" target="_blank" rel="noopener" class="link-u" style="font-size:12px">Abrir archivo PDF original (${total} págs.) ↗</a>
      </div>
    </div>

    ${pkg ? `
      <div class="card mt" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;background:var(--bg-soft)">
        <div>
          <span class="pcard-cat">Paquete recomendado en este Mini Ebook</span>
          <h4 style="font-size:22px">${pkg.name} · ${moneyShort(pkg.price)}</h4>
        </div>
        <button class="btn btn-p btn-sm" data-pview="${pkg.id}">Ver paquete</button>
      </div>
    ` : ''}
  </div>`;
}

/* ---------------- PÁGINA 7: ASESORÍAS, ACCESO, CHECKOUT Y CUENTA EN PÁGINA ---------------- */
function asesView(){
  return `
  <div class="view container section" style="max-width:860px;padding-top:36px">
    <span class="eyebrow">Acompañamiento Personalizado</span>
    <h1 style="font-size:clamp(30px,6vw,44px);margin-bottom:10px">Diagnóstico 1-a-1 con especialistas</h1>
    <p style="color:var(--muted);margin-bottom:28px">Revisamos tus plantas por videollamada o WhatsApp para darte una receta orgánica precisa.</p>

    <div class="card">
      <form id="ases-form">
        ${!ME ? `
          <div class="grid g2">
            <div class="field"><label>Tu nombre</label><input id="as-name" required placeholder="Nombre completo"></div>
            <div class="field"><label>WhatsApp o correo</label><input id="as-contact" required placeholder="10 dígitos o correo"></div>
          </div>
        ` : ''}
        <div class="grid g3">
          <div class="field"><label>Necesidad principal</label><select id="as-topic">${TOPICS.map(t=>`<option>${t}</option>`).join('')}</select></div>
          <div class="field"><label>Fecha preferida</label><input id="as-date" type="date" min="${dateAhead(1)}" value="${dateAhead(3)}" required></div>
          <div class="field"><label>Modalidad</label><select id="as-mode"><option>Videollamada</option><option>WhatsApp</option><option>Presencial Querétaro</option></select></div>
        </div>
        <div class="field"><label>¿Qué observas en tus hojas o sustrato?</label><textarea id="as-notes" rows="3" placeholder="Cuéntanos brevemente…"></textarea></div>
        <button class="btn btn-p" type="submit">Solicitar horario de asesoría</button>
        <span id="ases-ok" style="margin-left:14px;font-size:13.5px;color:var(--forest);font-weight:600"></span>
      </form>
    </div>
  </div>`;
}

function authView(){
  return `
  <div class="view container section" style="max-width:520px;padding-top:40px">
    <span class="eyebrow" style="text-align:center">Comunidad Raíz · Opcional y Gratuita</span>
    <h1 style="font-size:36px;text-align:center;margin-bottom:8px">${AUTH_MODE==='login' ? 'Bienvenido de vuelta' : 'Crea tu cuenta gratuita'}</h1>
    <p style="text-align:center;color:var(--muted);font-size:14px;margin-bottom:24px">Inicia sesión para acumular Semillas, guardar tus direcciones y consultar tu historial.</p>

    <div class="tabs" style="justify-content:center">
      <button class="${AUTH_MODE==='login'?'on':''}" id="tab-li">Iniciar sesión</button>
      <button class="${AUTH_MODE==='register'?'on':''}" id="tab-rg">Crear cuenta (+50 🌱)</button>
    </div>

    <div class="card">
      ${AUTH_MODE === 'login' ? `
        <form id="f-li">
          <div class="field"><label>Correo electrónico</label><input id="li-e" type="email" required placeholder="tu@correo.com"></div>
          <div class="field"><label>Contraseña</label><input id="li-p" type="password" required placeholder="••••"></div>
          <div id="li-err" style="color:#b3261e;font-size:13px;margin-bottom:10px"></div>
          <button class="btn btn-p w100" type="submit">Entrar a mi cuenta</button>
        </form>
        <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--line);font-size:12.5px;color:var(--muted)">
          <span style="display:block;margin-bottom:8px">Accesos rápidos de demostración:</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-o btn-sm" id="demo-maria">Cliente · María (340 🌱)</button>
            <button type="button" class="btn btn-o btn-sm" id="demo-admin">Administrador</button>
          </div>
        </div>
      ` : `
        <form id="f-rg">
          <div class="field"><label>Nombre completo</label><input id="rg-n" required placeholder="Nombre y apellido"></div>
          <div class="field"><label>Correo electrónico</label><input id="rg-e" type="email" required placeholder="correo@ejemplo.com"></div>
          <div class="field"><label>Ciudad</label><input id="rg-c" value="Querétaro" required></div>
          <div class="field"><label>Contraseña</label><input id="rg-p" type="password" required placeholder="Crea una contraseña"></div>
          <div id="rg-err" style="color:#b3261e;font-size:13px;margin-bottom:10px"></div>
          <button class="btn btn-p w100" type="submit">Activar cuenta y recibir +50 🌱</button>
        </form>
      `}
    </div>
  </div>`;
}

function checkoutView(){
  if(!CART.length) return shopView(false);
  const { subtotal, discount, couponLabel, shipping, total, seeds } = calcCartTotals();
  return `
  <div class="view container section" style="padding-top:32px">
    <div class="back-bar">
      <button class="link-u" data-nav="shop" style="border:none"><span class="ms" style="font-size:18px">west</span> Seguir comprando</button>
      <span style="font-size:12px;color:var(--muted)">Pago seguro encriptado</span>
    </div>

    <div class="grid g12" style="align-items:start">
      <div class="card" style="background:var(--bg-soft);order:1">
        <h3 style="font-size:24px;margin-bottom:14px">Resumen de tu bolsa</h3>
        ${CART.map(it=>{
          const p = PRODUCTS.find(x=>x.id===it.id);
          return p ? `<div style="display:flex;justify-content:space-between;font-size:13.5px;padding:8px 0;border-bottom:1px solid var(--line)"><span>${it.qty} × ${p.name}</span><b>${moneyShort(p.price*it.qty)}</b></div>` : '';
        }).join('')}
        <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-top:12px;color:var(--muted)"><span>Subtotal</span><span>${moneyShort(subtotal)}</span></div>
        ${discount>0 ? `<div style="display:flex;justify-content:space-between;font-size:13.5px;color:var(--forest)"><span>${couponLabel}</span><span>−${moneyShort(discount)}</span></div>` : ''}
        <div style="display:flex;justify-content:space-between;font-size:13.5px;color:var(--muted)"><span>Envío nacional</span><span>${shipping===0?'Sin costo':moneyShort(shipping)}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:19px;font-weight:600;margin-top:12px;padding-top:12px;border-top:1px solid var(--line)"><span>Total</span><span>${money(total)}</span></div>
      </div>

      <div class="card" style="order:2">
        ${!ME ? `
          <div style="padding:14px 16px;border-radius:12px;background:var(--ochre-bg);margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;font-size:13px">
            <span>Comprando libremente como <b>invitado</b>. ¿Deseas ganar <b>+${seeds} Semillas 🌱</b>?</span>
            <button type="button" class="btn btn-o btn-sm" id="chk-go-auth">Iniciar sesión</button>
          </div>
        ` : `
          <div style="padding:12px 16px;border-radius:12px;background:var(--sage);color:var(--forest);margin-bottom:20px;font-size:13px;font-weight:600">
            ✓ Sesión activa como ${ME.name} · Sumarás +${seeds} Semillas 🌱 en este pedido.
          </div>
        `}

        <h2 style="font-size:28px;margin-bottom:18px">Datos de envío</h2>
        <form id="chk-form">
          <div class="grid g2">
            <div class="field"><label>Nombre completo</label><input id="ck-name" value="${ME?.name||''}" required></div>
            <div class="field"><label>Correo electrónico</label><input id="ck-email" type="email" value="${ME?.email||''}" required></div>
          </div>
          <div class="grid g3">
            <div class="field"><label>Teléfono / WhatsApp</label><input id="ck-phone" value="${ME?.phone||''}" required></div>
            <div class="field"><label>Ciudad y Estado</label><input id="ck-city" value="${ME?.city||'Querétaro'}" required></div>
            <div class="field"><label>Código Postal</label><input id="ck-zip" value="${ME?.zip||''}" required></div>
          </div>
          <div class="field"><label>Calle, número y colonia</label><input id="ck-addr" value="${ME?.address||''}" required></div>
          <div class="field"><label>Método de pago</label>
            <select><option>Tarjeta de crédito o débito</option><option>Transferencia SPEI</option><option>PayPal / Mercado Pago</option></select>
          </div>
          <button class="btn btn-p w100" type="submit">Confirmar pedido · ${money(total)}</button>
        </form>
      </div>
    </div>
  </div>`;
}

function receiptView(){
  const o = LAST_ORDER || DB.orders[0];
  return `
  <div class="view container section" style="max-width:640px;text-align:center">
    <span class="eyebrow">Pedido Confirmado</span>
    <h1 style="font-size:42px;margin-bottom:10px">Gracias por tu compra.</h1>
    <p style="color:var(--muted);margin-bottom:24px">Tu orden <b>${o.folio}</b> por <b>${money(o.total)}</b> ha sido registrada y enviaremos la guía de rastreo a <b>${o.email}</b>.</p>
    ${o.seedsEarned > 0 ? `<p style="margin-bottom:24px"><span class="pill ok" style="padding:8px 16px;font-size:13px">🌱 Sumaste +${o.seedsEarned} Semillas en tu cuenta Raíz</span></p>` : ''}
    <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
      ${ME ? `<button class="btn btn-d" data-acct="orders">Ver mi historial de compras</button>` : ''}
      <button class="btn btn-o" data-nav="home">Volver al inicio</button>
    </div>
  </div>`;
}

function acctView(){
  if(!ME) return authView();
  const myOrders = DB.orders.filter(o=>o.userId===ME.id);
  const lv = level(ME.points), next = LEVELS[lv+1];

  return `
  <div class="view container section" style="padding-top:36px">
    <div class="sec-head">
      <div>
        <span class="eyebrow">Mi Espacio Personal · Nivel ${LEVELS[lv][0]}</span>
        <h1>Hola, ${ME.name.split(' ')[0]}</h1>
        <p>${ME.points} Semillas 🌱 disponibles ${next ? `· A ${next[1]-ME.points} de nivel ${next[0]}` : '· Nivel máximo'}</p>
      </div>
      <button class="btn btn-o btn-sm" id="acct-logout">Cerrar sesión</button>
    </div>

    <div class="tabs">
      <button class="${ACCT_TAB==='overview'?'on':''}" data-atab="overview">Resumen</button>
      <button class="${ACCT_TAB==='orders'?'on':''}" data-atab="orders">Mis Compras (${myOrders.length})</button>
      <button class="${ACCT_TAB==='rewards'?'on':''}" data-atab="rewards">Recompensas (${ME.points} 🌱)</button>
      <button class="${ACCT_TAB==='profile'?'on':''}" data-atab="profile">Mis Datos</button>
    </div>

    ${ACCT_TAB === 'overview' ? `
      <div class="grid g3">
        <div class="card"><span class="eyebrow">Saldo Actual</span><h3 style="font-size:36px">${ME.points} 🌱</h3><p style="font-size:13px;color:var(--muted)">Ganas +1 Semilla por cada $10 MXN de compra.</p></div>
        <div class="card"><span class="eyebrow">Pedidos Realizados</span><h3 style="font-size:36px">${myOrders.length}</h3><p style="font-size:13px;color:var(--muted)">Compras acumuladas en tienda.</p></div>
        <div class="card"><span class="eyebrow">Cursos Activos</span><h3 style="font-size:36px">${Object.keys(ME.enroll||{}).length}</h3><p style="font-size:13px;color:var(--muted)">Acceso ilimitado a tus guías.</p></div>
      </div>
    ` : ''}

    ${ACCT_TAB === 'orders' ? `
      <div>
        ${myOrders.length ? myOrders.map(o=>`
          <div class="card" style="margin-bottom:14px">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-bottom:12px;border-bottom:1px solid var(--line)">
              <div><b>Folio ${o.folio}</b> · <small style="color:var(--muted)">${fmt(o.date)}</small></div>
              <div style="display:flex;gap:10px;align-items:center">
                <span class="pill ok">${o.status}</span>
                <b>${money(o.total)}</b>
              </div>
            </div>
            <div style="padding:12px 0;font-size:13.5px;color:var(--muted)">
              ${o.items.map(it=>`<div>${it.qty} × ${it.name}</div>`).join('')}
            </div>
            <button class="btn btn-o btn-sm" data-reorder="${o.folio}">Volver a pedir</button>
          </div>
        `).join('') : `<p style="color:var(--muted)">Aún no tienes compras registradas.</p>`}
      </div>
    ` : ''}

    ${ACCT_TAB === 'rewards' ? `
      <div class="grid g3">
        ${REWARDS.map(r=>`
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between">
            <div>
              <span class="pill gold" style="margin-bottom:10px">${r.c} 🌱</span>
              <h4 style="font-size:22px;margin-bottom:6px">${r.t}</h4>
              <p style="font-size:13.5px;color:var(--muted);margin-bottom:18px">${r.desc}</p>
            </div>
            <button class="btn ${ME.points>=r.c?'btn-p':'btn-o'} btn-sm w100" data-redeem="${r.id}" ${ME.points<r.c?'disabled style="opacity:.4"':''}>
              ${ME.points>=r.c ? 'Canjear en mi bolsa' : `Faltan ${r.c - ME.points} 🌱`}
            </button>
          </div>
        `).join('')}
      </div>
    ` : ''}

    ${ACCT_TAB === 'profile' ? `
      <div class="card" style="max-width:640px">
        <form id="pf-form">
          <div class="grid g2">
            <div class="field"><label>Nombre</label><input id="pf-n" value="${ME.name}" required></div>
            <div class="field"><label>Correo</label><input id="pf-e" value="${ME.email}" required></div>
          </div>
          <div class="grid g2">
            <div class="field"><label>Teléfono</label><input id="pf-ph" value="${ME.phone||''}"></div>
            <div class="field"><label>Ciudad</label><input id="pf-c" value="${ME.city||''}"></div>
          </div>
          <div class="field"><label>Dirección predeterminada de envío</label><input id="pf-ad" value="${ME.address||''}"></div>
          <button class="btn btn-p btn-sm" type="submit">Guardar cambios</button>
          <span id="pf-saved" style="margin-left:12px;font-size:13px;color:var(--forest)"></span>
        </form>
      </div>
    ` : ''}
  </div>`;
}

function adminView(){
  if(!ME || ME.role!=='admin') return homeView();
  const revenue = DB.orders.reduce((s,o)=>s+o.total, 0);
  const cl = DB.users.filter(u=>u.role==='client');
  return `
  <div class="view container section" style="padding-top:36px">
    <div class="sec-head">
      <div><span class="eyebrow">Administración</span><h1>Control de Tienda y Clientes</h1></div>
      <div class="tabs" style="margin:0">
        <button class="${ADMIN_TAB==='dash'?'on':''}" data-admt="dash">Pedidos (${DB.orders.length})</button>
        <button class="${ADMIN_TAB==='clients'?'on':''}" data-admt="clients">Clientes (${cl.length})</button>
      </div>
    </div>
    <div class="grid g3" style="margin-bottom:24px">
      <div class="card"><span class="eyebrow">Ingresos</span><h3 style="font-size:32px">${money(revenue)}</h3></div>
      <div class="card"><span class="eyebrow">Órdenes Totales</span><h3 style="font-size:32px">${DB.orders.length}</h3></div>
      <div class="card"><span class="eyebrow">Compras de Invitados</span><h3 style="font-size:32px">${DB.orders.filter(o=>o.guest).length}</h3></div>
    </div>
    ${ADMIN_TAB === 'dash' ? `
      <div class="card" style="overflow-x:auto">
        <table class="tbl">
          <thead><tr><th>Folio</th><th>Cliente</th><th>Modalidad</th><th>Total</th><th>Estado</th><th>Acción</th></tr></thead>
          <tbody>
            ${DB.orders.map(o=>`
              <tr>
                <td><b>${o.folio}</b></td>
                <td>${o.customer}<br><small style="color:var(--muted)">${o.city}</small></td>
                <td><span class="pill">${o.guest?'Invitado':'Cuenta Raíz'}</span></td>
                <td><b>${moneyShort(o.total)}</b></td>
                <td><span class="pill ok">${o.status}</span></td>
                <td>${o.status!=='Entregado'?`<button class="btn btn-o btn-sm" data-adv="${o.folio}">Avanzar estado</button>`:'Completado'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : `
      <div class="card" style="overflow-x:auto">
        <table class="tbl">
          <thead><tr><th>Nombre</th><th>Correo</th><th>Ciudad</th><th>Semillas</th><th>Gastado</th></tr></thead>
          <tbody>
            ${cl.map(u=>`<tr><td><b>${u.name}</b></td><td>${u.email}</td><td>${u.city||'-'}</td><td>${u.points} 🌱</td><td>${moneyShort(u.spent||0)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    `}
  </div>`;
}

function footerHTML(){
  return `
  <footer class="site-footer">
    <div class="footer-in">
      <div>
        <span class="brand-name" style="font-size:24px;display:block;margin-bottom:10px">Huertos M&amp;M</span>
        <p style="font-size:13.5px;color:var(--muted);max-width:300px">Botánica orgánica para nutrir, proteger y cultivar vida en casa. Envíos a toda la República Mexicana.</p>
      </div>
      <div>
        <h4>Necesidades</h4>
        ${PROBLEMS.map(p=>`<button data-prob="${p.id}">${p.short}</button>`).join('')}
      </div>
      <div>
        <h4>Explorar</h4>
        <button data-nav="offers">Paquetes ahorrativos</button>
        <button data-nav="shop">Todos los productos</button>
        <button data-nav="courses">Cursos en video</button>
        <button data-nav="blog">Blog y videos</button>
        <button data-nav="ebooks">Mini Ebooks gratuitos</button>
      </div>
      <div>
        <h4>Atención y Cuenta</h4>
        <button id="ft-acct">${ME ? 'Mi cuenta y pedidos' : 'Iniciar sesión / Unirme'}</button>
        <button data-nav="ases">Agendar diagnóstico 1-a-1</button>
        <a href="${WA}" target="_blank" rel="noopener">WhatsApp: +52 442 496 9694</a>
      </div>
    </div>
    <div class="footer-bot">
      <span>© ${new Date().getFullYear()} Huertos M&amp;M · Todos los derechos reservados</span>
      <span>Precios públicos · Cero suscripciones forzosas</span>
    </div>
  </footer>
  <a class="wa-float" href="${WA}" target="_blank" rel="noopener" aria-label="Atención por WhatsApp">
    <span class="ms" style="font-size:20px">chat</span>
    <span>WhatsApp</span>
  </a>`;
}

/* ---------------- RENDER Y ENLACE DE EVENTOS ---------------- */
function render(){
  charts.forEach(c=>c.destroy()); charts=[];
  let body = '';
  if(PAGE === 'home') body = homeView();
  else if(PAGE === 'problem') body = `<div class="view container section" style="padding-top:24px">${solutionStageHTML(ACTIVE_PROB)}</div>`;
  else if(PAGE === 'shop') body = shopView(false);
  else if(PAGE === 'offers') body = shopView(true);
  else if(PAGE === 'pdp') body = pdpView();
  else if(PAGE === 'courses') body = coursesListView();
  else if(PAGE === 'course') body = courseClassroomView();
  else if(PAGE === 'blog') body = blogListView();
  else if(PAGE === 'post') body = postDetailView();
  else if(PAGE === 'ebooks') body = ebooksListView();
  else if(PAGE === 'ebook') body = ebookReaderView();
  else if(PAGE === 'ases') body = asesView();
  else if(PAGE === 'auth') body = authView();
  else if(PAGE === 'checkout') body = checkoutView();
  else if(PAGE === 'receipt') body = receiptView();
  else if(PAGE === 'acct') body = acctView();
  else if(PAGE === 'admin') body = adminView();

  $('#root').innerHTML = `${headerHTML()}<main>${body}</main>${footerHTML()}`;
  bindEvents();
}

function bindEvents(){
  $('#go-home').onclick = () => { SEARCH_Q=''; go('home'); };
  $('#btn-side').onclick = () => { SIDE_OPEN=true; BAG_OPEN=false; render(); };
  $('#btn-bag').onclick = () => { BAG_OPEN=true; SIDE_OPEN=false; render(); };
  $('#btn-search-tog').onclick = () => { SEARCH_OPEN=!SEARCH_OPEN; render(); };
  $('#btn-acct').onclick = () => ME ? go(ME.role==='admin'?'admin':'acct') : go('auth',{authMode:'login'});

  const admSw = $('#btn-adm-switch');
  if(admSw) admSw.onclick = () => go(PAGE==='admin'?'home':'admin');

  const sf = $('#search-form');
  if(sf) sf.onsubmit = e => { e.preventDefault(); SEARCH_Q=$('#q-inp').value.trim(); SEARCH_OPEN=false; SHOP_CAT='Todos'; SHOP_PROB='all'; go('shop'); };
  const qc = $('#q-clear');
  if(qc) qc.onclick = () => { SEARCH_Q=''; SEARCH_OPEN=false; go('shop'); };

  // Side drawer
  const sbg = $('#side-bg'), cs = $('#close-side');
  if(sbg) sbg.onclick = () => { SIDE_OPEN=false; render(); };
  if(cs) cs.onclick = () => { SIDE_OPEN=false; render(); };
  const sAuth = $('#side-go-auth'); if(sAuth) sAuth.onclick = () => go('auth',{authMode:'login'});
  const sAcct = $('#side-go-acct'); if(sAcct) sAcct.onclick = () => go(ME.role==='admin'?'admin':'acct');
  const sLo = $('#side-logout'); if(sLo) sLo.onclick = () => { sessionStorage.removeItem('huertos_user'); ME=null; SIDE_OPEN=false; go('home'); };

  // Bag drawer
  const bbg = $('#bag-bg'), cb = $('#close-bag');
  if(bbg) bbg.onclick = () => { BAG_OPEN=false; render(); };
  if(cb) cb.onclick = () => { BAG_OPEN=false; render(); };
  const bex = $('#bag-explore'); if(bex) bex.onclick = () => go('home');
  const bli = $('#bag-login'); if(bli) bli.onclick = () => { AUTH_NEXT='checkout'; go('auth',{authMode:'login'}); };
  const gck = $('#go-checkout'); if(gck) gck.onclick = () => go('checkout');

  $$('[data-qminus]').forEach(b => b.onclick = () => {
    const it = CART.find(x=>x.id===b.dataset.qminus);
    if(it){ it.qty--; if(it.qty<=0) CART=CART.filter(x=>x.id!==it.id); saveCart(); render(); }
  });
  $$('[data-qplus]').forEach(b => b.onclick = () => {
    const it = CART.find(x=>x.id===b.dataset.qplus);
    if(it){ it.qty++; saveCart(); render(); }
  });
  $$('[data-qdel]').forEach(b => b.onclick = () => {
    CART = CART.filter(x=>x.id!==b.dataset.qdel); saveCart(); render();
  });

  // Navegación global
  $$('[data-nav]').forEach(b => b.onclick = () => go(b.dataset.nav));
  $$('[data-prob]').forEach(b => b.onclick = () => go('problem',{prob:b.dataset.prob}));
  $$('[data-acct]').forEach(b => b.onclick = () => ME ? go('acct',{acctTab:b.dataset.acct}) : go('auth'));
  const fta = $('#ft-acct'); if(fta) fta.onclick = () => ME ? go('acct') : go('auth');
  const bk = $('#btn-back'); if(bk) bk.onclick = () => go(PREV_PAGE || 'home');

  // Home Hero & Soluciones
  $$('[data-hdot]').forEach(b => b.onclick = () => { HERO_IDX=+b.dataset.hdot; render(); });
  $$('[data-hero]').forEach(b => b.onclick = () => {
    const a = b.dataset.hero;
    if(a==='scroll-needs') $('#needs-sec')?.scrollIntoView({behavior:'smooth'});
    else if(a==='scroll-proof') $('#proof-sec')?.scrollIntoView({behavior:'smooth'});
    else if(a.startsWith('prob:')) go('problem',{prob:a.split(':')[1]});
    else go(a);
  });
  $$('[data-pick-prob]').forEach(b => b.onclick = () => {
    ACTIVE_PROB = b.dataset.pickProb;
    render();
    setTimeout(()=>$('#solution-stage')?.scrollIntoView({behavior:'smooth', block:'start'}), 40);
  });
  $$('[data-switch-prob]').forEach(b => b.onclick = () => { ACTIVE_PROB=b.dataset.switchProb; render(); });
  const hj = $('#home-join'); if(hj) hj.onclick = () => go('auth',{authMode:'register'});

  // Productos y PDP
  $$('[data-pview]').forEach(el => el.onclick = () => go('pdp',{prod:el.dataset.pview}));
  $$('[data-add]').forEach(b => b.onclick = () => addToCart(b.dataset.add, 1, false));
  const pm = $('#pdp-minus'); if(pm) pm.onclick = () => { if(PDP_QTY>1){ PDP_QTY--; render(); } };
  const pp = $('#pdp-plus'); if(pp) pp.onclick = () => { PDP_QTY++; render(); };
  const pa = $('#pdp-add'); if(pa) pa.onclick = () => addToCart(CUR_PROD, PDP_QTY, false);
  const pma = $('#pdp-mob-add'); if(pma) pma.onclick = () => addToCart(CUR_PROD, PDP_QTY, true);
  const pb = $('#pdp-buy'); if(pb) pb.onclick = () => { addToCart(CUR_PROD, PDP_QTY, false); go('checkout'); };

  // Filtros tienda
  $$('[data-cat]').forEach(b => b.onclick = () => { SHOP_CAT=b.dataset.cat; render(); });
  const sps = $('#shop-prob-sel'); if(sps) sps.onchange = () => { SHOP_PROB=sps.value; render(); };
  const sss = $('#shop-sort-sel'); if(sss) sss.onchange = () => { SHOP_SORT=sss.value; render(); };
  const rs = $('#reset-shop'); if(rs) rs.onclick = () => { SEARCH_Q=''; SHOP_CAT='Todos'; SHOP_PROB='all'; render(); };

  // Cursos en página
  $$('[data-course]').forEach(el => el.onclick = () => go('course',{course:el.dataset.course}));
  $$('[data-ctab]').forEach(b => b.onclick = () => { COURSE_TAB=b.dataset.ctab; render(); });
  $$('[data-pick-les]').forEach(b => b.onclick = () => { CUR_LESSON=+b.dataset.pickLes; render(); });
  const ml = $('#mark-lesson');
  if(ml && ME){
    ml.onclick = () => {
      const e = ME.enroll[CUR_COURSE];
      if(!e.done.includes(CUR_LESSON)){ e.done.push(CUR_LESSON); ME.points+=20; save(); }
      render();
    };
  }
  const cls = $('#course-login-save');
  if(cls) cls.onclick = () => { AUTH_NEXT='course'; go('auth',{authMode:'login'}); };
  $$('[data-qopt]').forEach(b => b.onclick = () => {
    const c = COURSES.find(x=>x.id===CUR_COURSE);
    const msg = $('#quiz-msg');
    if(+b.dataset.qopt === c.quiz.a){
      if(ME && !ME.enroll[c.id].quiz){ ME.enroll[c.id].quiz=true; ME.points+=c.pts; save(); }
      msg.style.color = 'var(--forest)';
      msg.textContent = `✓ Respuesta correcta${ME ? ' · Sumaste +'+c.pts+' Semillas 🌱' : ''}.`;
    } else {
      msg.style.color = '#b3261e';
      msg.textContent = 'Intenta con otra opción.';
    }
  });

  // Blog y Mini Ebooks en página
  $$('[data-btype]').forEach(b => b.onclick = () => { BLOG_TYPE=b.dataset.btype; render(); });
  $$('[data-post]').forEach(el => el.onclick = () => go('post',{post:el.dataset.post}));
  $$('[data-ebook]').forEach(el => el.onclick = () => go('ebook',{ebook:el.dataset.ebook}));
  const ep = $('#eb-prev'); if(ep && !ep.disabled) ep.onclick = () => { EBOOK_PAGE--; render(); window.scrollTo({top:120,behavior:'smooth'}); };
  const en = $('#eb-next'); if(en && !en.disabled) en.onclick = () => { EBOOK_PAGE++; render(); window.scrollTo({top:120,behavior:'smooth'}); };
  $$('[data-ebp]').forEach(b => b.onclick = () => { EBOOK_PAGE=+b.dataset.ebp; render(); });

  // Asesorías
  const af = $('#ases-form');
  if(af) af.onsubmit = e => {
    e.preventDefault();
    if(ME){ ME.ases = ME.ases||[]; ME.ases.push({id:uid(),topic:$('#as-topic').value,date:$('#as-date').value,mode:$('#as-mode').value,status:'Pendiente',advisor:ADVISORS[0]}); save(); }
    $('#ases-ok').textContent = '✓ Solicitud recibida. Te confirmaremos horario por WhatsApp.';
    af.reset();
  };

  // Auth en página
  const tli = $('#tab-li'); if(tli) tli.onclick = () => { AUTH_MODE='login'; render(); };
  const trg = $('#tab-rg'); if(trg) trg.onclick = () => { AUTH_MODE='register'; render(); };
  const dm = $('#demo-maria'); if(dm) dm.onclick = () => { $('#li-e').value='maria@huertos.com'; $('#li-p').value='1234'; $('#f-li').requestSubmit(); };
  const da = $('#demo-admin'); if(da) da.onclick = () => { $('#li-e').value='admin@huertosmm.com'; $('#li-p').value='admin'; $('#f-li').requestSubmit(); };
  const fli = $('#f-li');
  if(fli) fli.onsubmit = e => {
    e.preventDefault();
    const u = DB.users.find(x=>x.email.toLowerCase()===$('#li-e').value.trim().toLowerCase() && x.pass===$('#li-p').value);
    if(!u){ $('#li-err').textContent='Credenciales incorrectas.'; return; }
    ME = u; sessionStorage.setItem('huertos_user', u.id);
    const nxt = AUTH_NEXT || (u.role==='admin'?'admin':'home'); AUTH_NEXT=null;
    go(nxt);
  };
  const frg = $('#f-rg');
  if(frg) frg.onsubmit = e => {
    e.preventDefault();
    const em = $('#rg-e').value.trim().toLowerCase();
    if(DB.users.some(x=>x.email.toLowerCase()===em)){ $('#rg-err').textContent='Este correo ya está registrado.'; return; }
    const nu = { id:uid(), name:$('#rg-n').value.trim(), email:em, pass:$('#rg-p').value, role:'client', city:$('#rg-c').value.trim(), joined:dateAgo(0), points:50, spent:0, enroll:{}, ases:[], redeemed:[], activeCoupon:null };
    DB.users.push(nu); save();
    ME = nu; sessionStorage.setItem('huertos_user', nu.id);
    const nxt = AUTH_NEXT || 'home'; AUTH_NEXT=null;
    go(nxt);
  };

  // Checkout en página
  const cga = $('#chk-go-auth'); if(cga) cga.onclick = () => { AUTH_NEXT='checkout'; go('auth',{authMode:'login'}); };
  const ckf = $('#chk-form');
  if(ckf) ckf.onsubmit = e => {
    e.preventDefault();
    const { subtotal, discount, shipping, total, seeds } = calcCartTotals();
    const folio = 'MM-' + Math.floor(2100 + Math.random()*7800);
    const items = CART.map(it=>{ const p=PRODUCTS.find(x=>x.id===it.id); return {id:p.id,name:p.name,price:p.price,qty:it.qty}; });
    const ord = {
      folio, userId:ME?ME.id:null, guest:!ME,
      customer:$('#ck-name').value.trim() + (ME?'':' (Invitado)'),
      email:$('#ck-email').value.trim(), city:$('#ck-city').value.trim(), address:$('#ck-addr').value.trim(),
      date:dateAgo(0), status:'Confirmado', items, subtotal, shipping, discount, total, seedsEarned:ME?seeds:0
    };
    DB.orders.unshift(ord);
    if(ME){
      ME.points += seeds; ME.spent = (ME.spent||0) + total;
      ME.phone = $('#ck-phone').value.trim(); ME.city = ord.city; ME.address = ord.address; ME.zip = $('#ck-zip').value.trim();
      ME.activeCoupon = null;
    }
    LAST_ORDER = ord; CART = []; save(); saveCart();
    go('receipt');
  };

  // Mi Cuenta
  $$('[data-atab]').forEach(b => b.onclick = () => { ACCT_TAB=b.dataset.atab; render(); });
  const alo = $('#acct-logout'); if(alo) alo.onclick = () => { sessionStorage.removeItem('huertos_user'); ME=null; go('home'); };
  $$('[data-reorder]').forEach(b => b.onclick = () => {
    const o = DB.orders.find(x=>x.folio===b.dataset.reorder);
    if(o){ o.items.forEach(it=>{ if(PRODUCTS.some(p=>p.id===it.id)) addToCart(it.id,it.qty,false); }); BAG_OPEN=true; render(); }
  });
  $$('[data-redeem]').forEach(b => b.onclick = () => {
    const r = REWARDS.find(x=>x.id===b.dataset.redeem);
    if(!r || ME.points<r.c) return;
    ME.points -= r.c;
    if(r.type==='gift' && r.prodId){ save(); addToCart(r.prodId,1,true); }
    else { ME.activeCoupon = r.id; save(); BAG_OPEN=true; render(); }
  });
  const pff = $('#pf-form');
  if(pff) pff.onsubmit = e => {
    e.preventDefault();
    ME.name=$('#pf-n').value.trim(); ME.email=$('#pf-e').value.trim(); ME.phone=$('#pf-ph').value.trim(); ME.city=$('#pf-c').value.trim(); ME.address=$('#pf-ad').value.trim();
    save(); $('#pf-saved').textContent = '✓ Guardado';
  };

  // Admin
  $$('[data-admt]').forEach(b => b.onclick = () => { ADMIN_TAB=b.dataset.admt; render(); });
  $$('[data-adv]').forEach(b => b.onclick = () => {
    const o = DB.orders.find(x=>x.folio===b.dataset.adv);
    if(o){ o.status = o.status==='Confirmado'?'En camino':'Entregado'; save(); render(); }
  });
}

render();
