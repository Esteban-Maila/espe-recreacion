/* ==========================================================================
   ESPE HOME NUEVO — COMPLETE MULTI-PAGE INTERACTIVITY (100% LOCAL NAVIGATION)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const ROOT = document.body.dataset.root || "";
  const pageUrl = (rel) => `${ROOT}${rel}`;

  /* -------------------- 1. COMPLETE MEGA-MENU DATA TREE (100% LOCAL) -------------------- */
  const MEGA_MENUS = {
    universidad: [
      {
        tab: "Conócenos",
        heading: "Conócenos",
        links: [
          { label: "Historia de la ESPE", url: pageUrl("pages/historia.html") },
          { label: "Misión, Visión y Valores", url: pageUrl("pages/mision-vision-valores.html#mision") },
          { label: "Principios institucionales", url: pageUrl("pages/mision-vision-valores.html#principios") },
          { label: "Cultura organizacional", url: pageUrl("pages/mision-vision-valores.html#cultura") }
        ],
        card: {
          title: "Calidad que nos distingue",
          desc: "Conoce nuestros logros y acreditaciones internacionales.",
          cta: "Ver acreditaciones",
          url: pageUrl("pages/calidad-acreditaciones.html#internacional"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/PORTAL-EDUCACION-CONTINUA-300x200.webp"
        }
      },
      {
        tab: "Estructura",
        heading: "ESTRUCTURA",
        links: [
          { label: "Organigrama", url: pageUrl("pages/estructura-autoridades.html#organigrama") },
          { label: "Autoridades", url: pageUrl("pages/estructura-autoridades.html#autoridades") },
          { label: "Datos estadísticos", url: pageUrl("pages/estructura-autoridades.html#estadisticas") }
        ],
        card: {
          title: "Transparencia Institucional",
          desc: "Consulta nuestras resoluciones y la normativa legal que rige a la universidad.",
          cta: "Ir a Secretaría General",
          url: pageUrl("pages/transparencia.html#secretaria"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/MISION-VISION-Y-VALORES-300x200.webp"
        }
      },
      {
        tab: "Sedes",
        heading: "SEDES",
        links: [
          { label: "Matriz Sangolquí", url: pageUrl("pages/matriz-sangolqui.html") },
          { label: "Latacunga", url: pageUrl("pages/sede-latacunga.html") },
          { label: "Santo Domingo", url: pageUrl("pages/sede-santo-domingo.html") }
        ],
        card: {
          title: "Estudia cerca de ti",
          desc: "Explora toda nuestra oferta académica disponible en las diferentes sedes del país.",
          cta: "Ver oferta académica",
          url: pageUrl("pages/hub-carreras.html"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/04/Espe2-300x225.png"
        }
      },
      {
        tab: "Departamentos",
        heading: "Departamentos",
        links: [
          { label: "Ciencias Administrativas, Económicas y de Comercio", url: pageUrl("pages/departamentos.html#dcec") },
          { label: "Ciencias de la Computación", url: pageUrl("pages/departamentos.html#dcc") },
          { label: "Ciencias de la Energía y Mecánica", url: pageUrl("pages/departamentos.html#decem") },
          { label: "Ciencias de la Tierra y Construcción", url: pageUrl("pages/departamentos.html#dctc") },
          { label: "Ciencias de la Vida y de la Agricultura", url: pageUrl("pages/departamentos.html#dcva") },
          { label: "Eléctrica, Electrónica y Telecomunicaciones", url: pageUrl("pages/departamentos.html#deet") },
          { label: "Ciencias Humanas y Sociales", url: pageUrl("pages/departamentos.html#dchs") },
          { label: "Ciencias Médicas", url: pageUrl("pages/departamentos.html#dcm") },
          { label: "Seguridad y Defensa", url: pageUrl("pages/departamentos.html#dsd") },
          { label: "Ciencias Exactas", url: pageUrl("pages/departamentos.html#dce") }
        ],
        card: {
          title: "Impulsa tu investigación",
          desc: "Descubre las líneas de investigación y proyectos activos de nuestros departamentos.",
          cta: "Explorar proyectos",
          url: pageUrl("pages/grupos-proyectos.html#proyectos"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/DJI_20260224144746_0100_D-300x169.jpg.webp"
        }
      },
      {
        tab: "Gestión Estratégica",
        heading: "Gestión Estratégica",
        links: [
          { label: "Modelo Educativo", url: pageUrl("pages/gestion-estrategica.html#modelo") },
          { label: "Plan Estratégico Institucional", url: pageUrl("pages/gestion-estrategica.html#pei") },
          { label: "Internacionalización", url: pageUrl("pages/gestion-estrategica.html#internacionalizacion") },
          { label: "Sostenibilidad", url: pageUrl("pages/ods.html") }
        ],
        card: {
          title: "Sostenibilidad ESPE",
          desc: "Conoce nuestro compromiso con el desarrollo sostenible y la internacionalización.",
          cta: "Ver Plan Estratégico",
          url: pageUrl("pages/gestion-estrategica.html#pei"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/PORTAL-EDUCACION-CONTINUA-scaled-1-300x200.jpg"
        }
      },
      {
        tab: "Gestión de la Calidad",
        heading: "Gestión de la Calidad",
        links: [
          { label: "Acreditación Nacional", url: pageUrl("pages/calidad-acreditaciones.html#nacional") },
          { label: "Acreditación Internacional", url: pageUrl("pages/calidad-acreditaciones.html#internacional") },
          { label: "Ranking", url: pageUrl("pages/calidad-acreditaciones.html#rankings") }
        ],
        card: {
          title: "Prestigio en el Ranking",
          desc: "Revisa nuestra posición en los mejores rankings universitarios del mundo.",
          cta: "Ver Ranking",
          url: pageUrl("pages/calidad-acreditaciones.html#rankings"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/CALENDARIO-ACADEMICO--300x200.webp"
        }
      }
    ],
    oferta: [
      {
        tab: "Grado",
        heading: "Grado",
        links: [
          { label: "Administración de Empresas", url: pageUrl("pages/carrera-detalle.html?carrera=administracion") },
          { label: "Ingeniería de Software", url: pageUrl("pages/carrera-detalle.html?carrera=software") },
          { label: "Mecatrónica", url: pageUrl("pages/carrera-detalle.html?carrera=mecatronica") },
          { label: "Ingeniería Geoespacial", url: pageUrl("pages/carrera-detalle.html?carrera=geoespacial") },
          { label: "Biotecnología", url: pageUrl("pages/carrera-detalle.html?carrera=biotecnologia") },
          { label: "Medicina", url: pageUrl("pages/carrera-detalle.html?carrera=medicina") },
          { label: "Contabilidad y Auditoría", url: pageUrl("pages/carrera-detalle.html?carrera=contabilidad") },
          { label: "Explorar todas las carreras", url: pageUrl("pages/hub-carreras.html") }
        ],
        card: {
          title: "Más que una carrera: tu experiencia completa",
          desc: "Accede a servicios que acompañan tu formación académica y personal.",
          cta: "Explorar servicios universitarios",
          url: pageUrl("pages/vida-universitaria.html#servicios"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/DJI_20260225121424_0230_D-300x169.jpg.webp"
        }
      },
      {
        tab: "Posgrados",
        heading: "Posgrados",
        links: [
          { label: "Portal de Posgrados", url: pageUrl("pages/posgrados.html") },
          { label: "Requisitos de postulación", url: pageUrl("pages/posgrados.html#requisitos") },
          { label: "Proceso de matriculación", url: pageUrl("pages/posgrados.html#matriculacion") },
          { label: "Titulación", url: pageUrl("pages/posgrados.html#titulacion") },
          { label: "Explorar todos los programas", url: pageUrl("pages/posgrados.html#programas") }
        ],
        card: {
          title: "Financia tu futuro",
          desc: "Accede a programas de becas y ayudas económicas para tu formación de cuarto nivel.",
          cta: "Ver becas de posgrado",
          url: pageUrl("pages/vida-universitaria.html#becas"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/BECAS-CUARTO-NIVEL-300x169.webp"
        }
      },
      {
        tab: "Formación dual",
        heading: "Formación Militar",
        links: [
          { label: "Ciencias militares", url: pageUrl("pages/carrera-detalle.html?carrera=militares") },
          { label: "Ciencias navales", url: pageUrl("pages/carrera-detalle.html?carrera=navales") },
          { label: "Ciencias aeronáuticas", url: pageUrl("pages/carrera-detalle.html?carrera=aeronauticas") },
          { label: "Ciencias náuticas", url: pageUrl("pages/carrera-detalle.html?carrera=nauticas") }
        ],
        card: {
          title: "Liderazgo y Disciplina",
          desc: "Conoce los valores y la formación integral de nuestros cadetes y aspirantes.",
          cta: "Ver formación dual",
          url: pageUrl("pages/formacion-dual.html"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/Formacion-Militar-CTA-300x169.jpg"
        }
      },
      {
        tab: "Educación continua",
        heading: "Educación continua",
        links: [
          { label: "Portal Educación Continua", url: pageUrl("pages/educacion-continua.html") },
          { label: "Capacitación Corporativa", url: pageUrl("pages/educacion-continua.html#corporativa") },
          { label: "Oxford Test", url: pageUrl("pages/educacion-continua.html#oxford") },
          { label: "Explorar Oferta Académica", url: pageUrl("pages/educacion-continua.html#cursos") }
        ],
        card: {
          title: "Domina otros idiomas",
          desc: "Complementa tu formación profesional con nuestro programa de lenguas extranjeras.",
          cta: "Ver cursos de Idiomas",
          url: pageUrl("pages/educacion-continua.html#idiomas"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/idiomas-espe-300x150.jpg"
        }
      }
    ],
    investigacion: [
      {
        tab: "Gestión",
        heading: "Gestión",
        links: [
          { label: "Portal de Investigación e Innovación", url: pageUrl("pages/investigacion.html") },
          { label: "Comité de ética – CEISH", url: pageUrl("pages/investigacion.html#ceish") },
          { label: "Procesos Generales", url: pageUrl("pages/investigacion.html#procesos") }
        ],
        card: {
          title: "Comunidad Científica",
          desc: "Conoce nuestros grupos multidisciplinarios de investigación.",
          cta: "Ver Grupos de Investigación",
          url: pageUrl("pages/grupos-proyectos.html#grupos"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-13-at-10.04.44-AM-4-1024x768-1-300x225.jpeg.webp"
        }
      },
      {
        tab: "Centros",
        heading: "Centros de Investigación",
        links: [
          { label: "Políticas y dominios", url: pageUrl("pages/centros-investigacion.html#dominios") },
          { label: "CENCINAT", url: pageUrl("pages/centros-investigacion.html#cencinat") },
          { label: "CIAM", url: pageUrl("pages/centros-investigacion.html#ciam") },
          { label: "CIMSE", url: pageUrl("pages/centros-investigacion.html#cimse") },
          { label: "CESPE", url: pageUrl("pages/centros-investigacion.html#cespe") }
        ],
        card: {
          title: "Conocimiento abierto",
          desc: "Explora nuestras publicaciones y revistas científicas indexadas.",
          cta: "Ver Producción Científica",
          url: pageUrl("pages/produccion-cientifica.html"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/Estudiantes-con-revistas-300x225.png"
        }
      },
      {
        tab: "Grupos",
        heading: "Grupos y Redes",
        links: [
          { label: "Líneas de Investigación", url: pageUrl("pages/grupos-proyectos.html#lineas") },
          { label: "Redes de Investigación", url: pageUrl("pages/grupos-proyectos.html#redes") },
          { label: "Grupos de Investigación", url: pageUrl("pages/grupos-proyectos.html#grupos") }
        ],
        card: {
          title: "Únete a la investigación",
          desc: "Participa en las convocatorias de proyectos internos y externos.",
          cta: "Ver Convocatorias",
          url: pageUrl("pages/grupos-proyectos.html#convocatorias"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/DJI_20260224083120_0001_D-300x169.jpg.webp"
        }
      },
      {
        tab: "Proyectos",
        heading: "Proyectos",
        links: [
          { label: "Proyectos por Departamentos", url: pageUrl("pages/grupos-proyectos.html#proyectos") },
          { label: "Proyectos Externos", url: pageUrl("pages/grupos-proyectos.html#externos") },
          { label: "Convocatorias Externas y Resultados", url: pageUrl("pages/grupos-proyectos.html#convocatorias") }
        ],
        card: {
          title: "Impacto en la sociedad",
          desc: "Soluciones reales que articulan investigación y vinculación social.",
          cta: "Ver Vinculación",
          url: pageUrl("pages/vinculacion.html"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/Proyectos-Vinculacion-Sociedad-300x200.png"
        }
      },
      {
        tab: "Producción científica",
        heading: "Producción científica",
        links: [
          { label: "Revistas", url: pageUrl("pages/produccion-cientifica.html#revistas") },
          { label: "Libros", url: pageUrl("pages/produccion-cientifica.html#libros") },
          { label: "Estadísticas | Producción indexada SCOPUS", url: pageUrl("pages/produccion-cientifica.html#scopus") },
          { label: "Eventos", url: pageUrl("pages/hub-eventos.html") },
          { label: "Procesos / Templates / Manuales de citación", url: pageUrl("pages/produccion-cientifica.html#manuales") }
        ],
        card: {
          title: "Recursos Digitales",
          desc: "Accede a bases de datos científicas y repositorios académicos.",
          cta: "Ir a Biblioteca",
          url: pageUrl("pages/bibliotecas.html"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/BIBLIOTECAS-ESPE-300x200.webp"
        }
      }
    ],
    vinculacion: [
      {
        tab: "Transformamos territorios",
        heading: "Transformamos territorios",
        links: [
          { label: "Conócenos", url: pageUrl("pages/vinculacion.html") },
          { label: "Programas, proyectos e impacto", url: pageUrl("pages/vinculacion.html#programas") },
          { label: "Convocatorias", url: pageUrl("pages/vinculacion.html#convocatorias") }
        ],
        card: {
          title: "Emprende con nosotros",
          desc: "Desarrolla ideas innovadoras con acompañamiento especializado.",
          cta: "Cultura Emprendedora",
          url: pageUrl("pages/vinculacion.html#emprendimiento"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/04/Mecatronica-Latacunga-2-300x225.jpeg"
        }
      },
      {
        tab: "Emprendimiento e innovación",
        heading: "Impulsamos el emprendimiento y la innovación",
        links: [
          { label: "Ecosistema de emprendimiento", url: pageUrl("pages/vinculacion.html#emprendimiento") }
        ],
        card: {
          title: "Tu bienestar nos importa",
          desc: "Atención médica integral para la comunidad universitaria.",
          cta: "Centro Médico Universitario",
          url: pageUrl("pages/vida-universitaria.html#salud"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/CENTRO-MEDICO-300x200.webp"
        }
      },
      {
        tab: "Transferencia tecnológica",
        heading: "Transferencia tecnológica",
        links: [
          { label: "Ecosistema de transferencia", url: pageUrl("pages/vinculacion.html#transferencia") }
        ],
        card: {
          title: "Tecnología que evoluciona",
          desc: "Conectamos capacidades científicas con el sector productivo.",
          cta: "Transferencia de Tecnología",
          url: pageUrl("pages/vinculacion.html#transferencia"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/DJI_20260227142550_0893_D-1-300x169.jpg.webp"
        }
      }
    ],
    vida: [
      {
        tab: "Apoyo Financiero",
        heading: "Apoyo Financiero",
        links: [
          { label: "Becas Tercer Nivel", url: pageUrl("pages/vida-universitaria.html#becas") },
          { label: "Becas Movilidad Académica Estudiantil", url: pageUrl("pages/vida-universitaria.html#becas") },
          { label: "Becas Cuarto Nivel", url: pageUrl("pages/vida-universitaria.html#becas") }
        ],
        card: {
          title: "Calendario Académico",
          desc: "Revisa las fechas clave del período académico vigente.",
          cta: "Ver Calendarios",
          url: pageUrl("pages/vida-universitaria.html#calendarios"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/Calendario-Academico-300x197.jpg"
        }
      },
      {
        tab: "Salud y Bienestar",
        heading: "Salud y Bienestar",
        links: [
          { label: "Centro Médico", url: pageUrl("pages/vida-universitaria.html#salud") },
          { label: "Psicología", url: pageUrl("pages/vida-universitaria.html#salud") },
          { label: "Trabajo Social", url: pageUrl("pages/vida-universitaria.html#salud") },
          { label: "Seguro Estudiantil", url: pageUrl("pages/vida-universitaria.html#salud") },
          { label: "Estratificación Socioeconómica (Quintiles)", url: pageUrl("pages/vida-universitaria.html#becas") }
        ],
        card: {
          title: "Seguro Estudiantil",
          desc: "Conoce la cobertura y requisitos del seguro para estudiantes.",
          cta: "Ver normativa de salud",
          url: pageUrl("pages/vida-universitaria.html#salud"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/Estudiantes-300x200.jpg"
        }
      },
      {
        tab: "Recursos Académicos",
        heading: "Recursos Académicos",
        links: [
          { label: "Calendarios Académicos", url: pageUrl("pages/vida-universitaria.html#calendarios") },
          { label: "Normativas para Estudiantes", url: pageUrl("pages/vida-universitaria.html#tramites") },
          { label: "Trámites Estudiantiles", url: pageUrl("pages/vida-universitaria.html#tramites") }
        ],
        card: {
          title: "Trámites en línea",
          desc: "Gestiona solicitudes y certificados de manera ágil.",
          cta: "Ir a Trámites",
          url: pageUrl("pages/vida-universitaria.html#tramites"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/Tramites-Estudiantiles-300x200.jpg"
        }
      },
      {
        tab: "Vida y Comunidad",
        heading: "Vida y Comunidad",
        links: [
          { label: "Clubes", url: pageUrl("pages/vida-universitaria.html#clubes") },
          { label: "Servicios Universitarios", url: pageUrl("pages/vida-universitaria.html#servicios") },
          { label: "Talento Humano", url: pageUrl("pages/vida-universitaria.html#servicios") }
        ],
        card: {
          title: "Descubre tus talentos",
          desc: "Intégrate a clubes científicos, culturales y deportivos.",
          cta: "Explorar Clubes",
          url: pageUrl("pages/vida-universitaria.html#clubes"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/CLUBES-ESTUDIANTILES-300x169.webp"
        }
      },
      {
        tab: "Prácticas preprofesionales",
        heading: "Prácticas preprofesionales",
        links: [
          { label: "Prácticas preprofesionales", url: pageUrl("pages/vida-universitaria.html#practicas") },
          { label: "Pasantías", url: pageUrl("pages/vida-universitaria.html#practicas") },
          { label: "Convenios de prácticas", url: pageUrl("pages/vida-universitaria.html#practicas") },
          { label: "Bolsa de empleo", url: pageUrl("pages/vida-universitaria.html#practicas") }
        ],
        card: {
          title: "Prepárate para el empleo",
          desc: "Conecta con empresas aliadas e instituciones públicas.",
          cta: "Ver convenios",
          url: pageUrl("pages/vida-universitaria.html#practicas"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/04/personal-uafa1-300x200.png"
        }
      }
    ],
    transparencia: [
      {
        tab: "Transparencia Institucional",
        heading: "Transparencia Institucional",
        links: [
          { label: "Año 2026", url: pageUrl("pages/transparencia.html#lotaip-2026") },
          { label: "Año 2025", url: pageUrl("pages/transparencia.html#lotaip-2025") },
          { label: "Años anteriores", url: pageUrl("pages/transparencia.html#anteriores") }
        ],
        card: {
          title: "Directorio Institucional",
          desc: "Encuentra extensiones telefónicas y contactos por unidad.",
          cta: "Ver Directorio",
          url: pageUrl("pages/contactos-soporte.html#directorio"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/PORTAL-EDUCACION-CONTINUA-scaled-1-300x200.jpg"
        }
      },
      {
        tab: "Rendición de Cuentas",
        heading: "Rendición de Cuentas",
        links: [
          { label: "Año 2025", url: pageUrl("pages/transparencia.html#rendicion") },
          { label: "Años anteriores", url: pageUrl("pages/transparencia.html#rendicion") }
        ],
        card: {
          title: "Gestión Transparente",
          desc: "Accede a los informes e indicadores de gestión institucional LOTAIP.",
          cta: "Ver Transparencia",
          url: pageUrl("pages/transparencia.html"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/DJI_20260224083120_0001_D-300x169.jpg.webp"
        }
      },
      {
        tab: "Secretaría General",
        heading: "Secretaría General",
        links: [
          { label: "Documental", url: pageUrl("pages/transparencia.html#secretaria") }
        ],
        card: {
          title: "Preguntas Frecuentes",
          desc: "Resuelve tus inquietudes sobre procesos administrativos.",
          cta: "Ir a FAQ",
          url: pageUrl("pages/contactos-soporte.html#faq"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/658418355_1380538877444293_9074456641459515283_n-300x169.jpg"
        }
      },
      {
        tab: "Contratación pública",
        heading: "Contratación pública",
        links: [
          { label: "Montos de contratación", url: pageUrl("pages/transparencia.html#contratacion") },
          { label: "Plan anual de contratación", url: pageUrl("pages/transparencia.html#contratacion") },
          { label: "Procesos de contratación", url: pageUrl("pages/transparencia.html#contratacion") },
          { label: "Resoluciones de terminación unilateral", url: pageUrl("pages/transparencia.html#contratacion") }
        ],
        card: {
          title: "Compras Públicas",
          desc: "Información actualizada sobre contratación institucional.",
          cta: "Ver Documentación",
          url: pageUrl("pages/transparencia.html#contratacion"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/MISION-VISION-Y-VALORES-300x200.webp"
        }
      }
    ],
    contactos: [
      {
        tab: "Directorio",
        heading: "Directorio",
        links: [
          { label: "Guía Telefónica", url: pageUrl("pages/contactos-soporte.html#directorio") }
        ],
        card: {
          title: "Soporte Técnico",
          desc: "Asistencia tecnológica para estudiantes, docentes y personal.",
          cta: "Ir a Soporte",
          url: pageUrl("pages/contactos-soporte.html#soporte"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/09/utic-300x193.jpg"
        }
      },
      {
        tab: "Soporte técnico",
        heading: "Soporte técnico",
        links: [
          { label: "Plataforma soporte", url: pageUrl("pages/contactos-soporte.html#soporte") },
          { label: "Centro de ayuda", url: pageUrl("pages/contactos-soporte.html#ayuda") }
        ],
        card: {
          title: "Acceso Mi ESPE",
          desc: "Ingresa al portal académico y administrativo institucional.",
          cta: "Ir a Mi ESPE",
          url: pageUrl("pages/miespe.html"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/04/Espe-300x225.png"
        }
      },
      {
        tab: "Preguntas frecuentes",
        heading: "Preguntas frecuentes",
        links: [
          { label: "Portal de preguntas frecuentes", url: pageUrl("pages/contactos-soporte.html#faq") }
        ],
        card: {
          title: "Guía de Matrículas",
          desc: "Consulta pasos, requisitos y fechas de matriculación.",
          cta: "Ver Preguntas Frecuentes",
          url: pageUrl("pages/contactos-soporte.html#faq"),
          img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/PROCESO-DE-MATRICULACION-300x200.webp"
        }
      }
    ]
  };

  /* -------------------- 2. MEGA-MENU RENDERING & EVENTS -------------------- */
  const mainHeader = document.getElementById("mainHeader");
  const megaDropdown = document.getElementById("megaDropdown");
  const megaTabs = document.getElementById("megaTabs");
  const megaLinksCol = document.getElementById("megaLinksCol");
  const megaCardCol = document.getElementById("megaCardCol");
  const navItems = document.querySelectorAll(".nav-item.has-mega");
  const navList = document.getElementById("navList");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");

  let activeMenuKey = null;
  let closeTimer = null;

  function renderMegaTabContent(menuKey, tabIndex) {
    const sections = MEGA_MENUS[menuKey];
    if (!sections || !sections[tabIndex]) return;
    const item = sections[tabIndex];

    megaTabs.querySelectorAll(".mega-tab-btn").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === tabIndex);
    });

    megaLinksCol.innerHTML = `
      <h4>${item.heading}</h4>
      <ul class="mega-links-list">
        ${item.links
          .map((lnk) => `<li><a href="${lnk.url}">${lnk.label}</a></li>`)
          .join("")}
      </ul>
    `;

    if (item.card) {
      megaCardCol.innerHTML = `
        <div class="mega-featured-card">
          <img src="${item.card.img}" alt="${item.card.title}" loading="lazy" />
          <div class="mega-featured-body">
            <h5>${item.card.title}</h5>
            <p>${item.card.desc}</p>
            <a href="${item.card.url}" class="mega-featured-cta">${item.card.cta}</a>
          </div>
        </div>
      `;
    } else {
      megaCardCol.innerHTML = "";
    }
  }

  function openMegaMenu(menuKey, navEl) {
    if (!megaDropdown) return;
    clearTimeout(closeTimer);
    activeMenuKey = menuKey;
    const sections = MEGA_MENUS[menuKey];
    if (!sections) return;

    navItems.forEach((el) => el.classList.toggle("is-active", el === navEl));

    megaTabs.innerHTML = sections
      .map(
        (sec, idx) => `
        <button type="button" class="mega-tab-btn ${idx === 0 ? "active" : ""}" data-tab-idx="${idx}">
          <span>${sec.tab}</span>
          <i class="fa-solid fa-chevron-right" style="font-size:11px"></i>
        </button>
      `
      )
      .join("");

    megaTabs.querySelectorAll(".mega-tab-btn").forEach((btn) => {
      const idx = Number(btn.dataset.tabIdx);
      btn.addEventListener("mouseenter", () => renderMegaTabContent(menuKey, idx));
      btn.addEventListener("click", () => renderMegaTabContent(menuKey, idx));
    });

    renderMegaTabContent(menuKey, 0);
    megaDropdown.classList.add("open");
    megaDropdown.setAttribute("aria-hidden", "false");
  }

  function scheduleCloseMegaMenu() {
    if (!megaDropdown) return;
    closeTimer = setTimeout(() => {
      megaDropdown.classList.remove("open");
      megaDropdown.setAttribute("aria-hidden", "true");
      navItems.forEach((el) => el.classList.remove("is-active"));
      activeMenuKey = null;
    }, 180);
  }

  navItems.forEach((navEl) => {
    const key = navEl.dataset.menu;
    navEl.addEventListener("mouseenter", () => openMegaMenu(key, navEl));
    const trigger = navEl.querySelector(".nav-trigger");
    if (trigger) {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        if (activeMenuKey === key && megaDropdown.classList.contains("open")) {
          scheduleCloseMegaMenu();
        } else {
          openMegaMenu(key, navEl);
        }
      });
    }
  });

  if (mainHeader) mainHeader.addEventListener("mouseleave", scheduleCloseMegaMenu);
  if (megaDropdown) megaDropdown.addEventListener("mouseenter", () => clearTimeout(closeTimer));
  if (mobileMenuBtn && navList) {
    mobileMenuBtn.addEventListener("click", () => navList.classList.toggle("mobile-open"));
  }

  /* -------------------- 3. VERTICAL HERO VIDEO CAROUSEL (HOME) -------------------- */
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");
  const heroProgressFill = document.getElementById("heroProgressFill");
  const heroCarousel = document.getElementById("heroCarousel");

  if (slides.length && heroPrev && heroNext && heroProgressFill && heroCarousel) {
    let currentSlide = 0;
    let heroInterval = null;

    function goToSlide(nextIdx) {
      const total = slides.length;
      const target = (nextIdx + total) % total;
      if (target === currentSlide) return;

      const prevSlideEl = slides[currentSlide];
      const nextSlideEl = slides[target];

      slides.forEach((s) => s.classList.remove("prev-exit"));
      prevSlideEl.classList.remove("active");
      prevSlideEl.classList.add("prev-exit");

      nextSlideEl.classList.add("active");
      const vid = nextSlideEl.querySelector("video");
      if (vid) vid.play().catch(() => {});

      currentSlide = target;
      heroProgressFill.style.height = `${((currentSlide + 1) / total) * 100}%`;
    }

    function startHeroAutoplay() {
      if (heroInterval) clearInterval(heroInterval);
      heroInterval = setInterval(() => goToSlide(currentSlide + 1), 6000);
    }

    heroPrev.addEventListener("click", () => {
      goToSlide(currentSlide - 1);
      startHeroAutoplay();
    });
    heroNext.addEventListener("click", () => {
      goToSlide(currentSlide + 1);
      startHeroAutoplay();
    });
    heroCarousel.addEventListener("mouseenter", () => clearInterval(heroInterval));
    heroCarousel.addEventListener("mouseleave", startHeroAutoplay);
    startHeroAutoplay();
  }

  /* -------------------- 4. SCROLL BEHAVIORS (HEADER & SUGERENCIAS) -------------------- */
  const sugerenciasPill = document.getElementById("sugerenciasPill");
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (mainHeader) mainHeader.classList.toggle("is-scrolled", y > 40);
    if (sugerenciasPill) sugerenciasPill.classList.toggle("visible", y > 180);
  });

  /* -------------------- 5. COMPLETE LOCAL CAREERS CATALOG -------------------- */
  const CAREERS_CATALOG = [
    { slug: "software", name: "Ingeniería de Software", tipo: "ingenieria", mod: "presencial", sede: "campus-matriz-sangolqui", sedeLabel: "Matriz Sangolquí", duracion: "9 semestres", titulo: "Ingeniero/a de Software" },
    { slug: "software", name: "Ingeniería de Software", tipo: "ingenieria", mod: "presencial", sede: "campus-latacunga", sedeLabel: "Campus Latacunga", duracion: "9 semestres", titulo: "Ingeniero/a de Software" },
    { slug: "ti", name: "Ingeniería en Tecnologías de la Información", tipo: "ingenieria", mod: "en-linea", sede: "campus-matriz-sangolqui", sedeLabel: "En Línea / Matriz", duracion: "8 semestres", titulo: "Ingeniero/a en TI" },
    { slug: "ti", name: "Ingeniería en Tecnologías de la Información", tipo: "ingenieria", mod: "presencial", sede: "campus-santo-domingo", sedeLabel: "Campus Santo Domingo", duracion: "8 semestres", titulo: "Ingeniero/a en TI" },
    { slug: "mecatronica", name: "Mecatrónica", tipo: "ingenieria", mod: "presencial", sede: "campus-matriz-sangolqui", sedeLabel: "Matriz Sangolquí", duracion: "9 semestres", titulo: "Ingeniero/a en Mecatrónica" },
    { slug: "mecatronica", name: "Mecatrónica", tipo: "ingenieria", mod: "presencial", sede: "campus-latacunga", sedeLabel: "Campus Latacunga", duracion: "9 semestres", titulo: "Ingeniero/a en Mecatrónica" },
    { slug: "biotecnologia", name: "Biotecnología", tipo: "ingenieria", mod: "presencial", sede: "campus-matriz-sangolqui", sedeLabel: "Matriz Sangolquí", duracion: "9 semestres", titulo: "Ingeniero/a en Biotecnología" },
    { slug: "biotecnologia", name: "Biotecnología", tipo: "ingenieria", mod: "presencial", sede: "campus-santo-domingo", sedeLabel: "Campus Santo Domingo", duracion: "9 semestres", titulo: "Ingeniero/a en Biotecnología" },
    { slug: "geoespacial", name: "Ingeniería Geoespacial", tipo: "ingenieria", mod: "presencial", sede: "campus-matriz-sangolqui", sedeLabel: "Matriz Sangolquí", duracion: "9 semestres", titulo: "Ingeniero/a Geoespacial" },
    { slug: "civil", name: "Ingeniería Civil", tipo: "ingenieria", mod: "presencial", sede: "campus-matriz-sangolqui", sedeLabel: "Matriz Sangolquí", duracion: "9 semestres", titulo: "Ingeniero/a Civil" },
    { slug: "mecanica", name: "Ingeniería Mecánica", tipo: "ingenieria", mod: "presencial", sede: "campus-matriz-sangolqui", sedeLabel: "Matriz Sangolquí", duracion: "9 semestres", titulo: "Ingeniero/a Mecánico/a" },
    { slug: "electronica", name: "Electrónica y Automatización", tipo: "ingenieria", mod: "presencial", sede: "campus-matriz-sangolqui", sedeLabel: "Matriz Sangolquí / Latacunga", duracion: "9 semestres", titulo: "Ingeniero/a en Electrónica y Automatización" },
    { slug: "telecomunicaciones", name: "Telecomunicaciones", tipo: "ingenieria", mod: "presencial", sede: "campus-matriz-sangolqui", sedeLabel: "Matriz Sangolquí", duracion: "9 semestres", titulo: "Ingeniero/a en Telecomunicaciones" },
    { slug: "agropecuaria", name: "Ingeniería Agropecuaria", tipo: "ingenieria", mod: "presencial", sede: "iasa-i", sedeLabel: "IASA I / Santo Domingo", duracion: "9 semestres", titulo: "Ingeniero/a Agropecuario/a" },
    { slug: "medicina", name: "Medicina", tipo: "medico-a", mod: "presencial", sede: "campus-matriz-sangolqui", sedeLabel: "Matriz Sangolquí", duracion: "12 semestres", titulo: "Médico/a General" },
    { slug: "administracion", name: "Administración de Empresas", tipo: "licenciatura", mod: "presencial", sede: "campus-matriz-sangolqui", sedeLabel: "Matriz Sangolquí", duracion: "8 semestres", titulo: "Licenciado/a en Administración" },
    { slug: "contabilidad", name: "Contabilidad y Auditoría", tipo: "licenciatura", mod: "presencial", sede: "campus-matriz-sangolqui", sedeLabel: "Matriz Sangolquí", duracion: "8 semestres", titulo: "Licenciado/a en Contabilidad y Auditoría" },
    { slug: "economia", name: "Economía", tipo: "licenciatura", mod: "en-linea", sede: "campus-matriz-sangolqui", sedeLabel: "En Línea / Matriz", duracion: "8 semestres", titulo: "Economista" },
    { slug: "turismo", name: "Turismo", tipo: "licenciatura", mod: "en-linea", sede: "campus-matriz-sangolqui", sedeLabel: "En Línea / Matriz", duracion: "8 semestres", titulo: "Licenciado/a en Turismo" },
    { slug: "educacion-inicial", name: "Educación Inicial", tipo: "licenciatura", mod: "en-linea", sede: "campus-matriz-sangolqui", sedeLabel: "En Línea / Matriz", duracion: "8 semestres", titulo: "Licenciado/a en Educación Inicial" },
    { slug: "militares", name: "Ciencias Militares", tipo: "licenciatura", mod: "dual", sede: "esmil", sedeLabel: "ESMIL", duracion: "8 semestres", titulo: "Licenciado/a en Ciencias Militares" },
    { slug: "aeronauticas", name: "Ciencias Aeronáuticas", tipo: "licenciatura", mod: "dual", sede: "esma", sedeLabel: "ESMA", duracion: "8 semestres", titulo: "Licenciado/a en Ciencias Aeronáuticas" },
    { slug: "navales", name: "Ciencias Navales", tipo: "licenciatura", mod: "dual", sede: "essuna", sedeLabel: "ESSUNA", duracion: "8 semestres", titulo: "Licenciado/a en Ciencias Navales" },
    { slug: "nauticas", name: "Ciencias Náuticas", tipo: "licenciatura", mod: "dual", sede: "esmena", sedeLabel: "ESMENA", duracion: "8 semestres", titulo: "Licenciado/a en Ciencias Náuticas" },
    { slug: "tec-redes", name: "Tecnología Superior en Redes y Telecomunicaciones", tipo: "tecnologia", mod: "dual", sede: "etfa", sedeLabel: "ETFA", duracion: "5 semestres", titulo: "Tecnólogo/a Superior" },
    { slug: "tec-mecanica-aero", name: "Tecnología Superior en Mecánica Aeronáutica", tipo: "tecnologia", mod: "dual", sede: "etfa", sedeLabel: "ETFA", duracion: "5 semestres", titulo: "Tecnólogo/a Superior" }
  ];

  // Home Career Search Preview
  const careerForm = document.getElementById("careerSearchForm");
  const careerPreview = document.getElementById("careerResultsPreview");
  const careerGrid = document.getElementById("careerResultsGrid");
  const careerCount = document.getElementById("careerResultsCount");
  const closeCareerPreview = document.getElementById("closeCareerPreview");

  if (careerForm && careerPreview && careerGrid) {
    careerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const tipo = document.getElementById("filterTipo").value;
      const mod = document.getElementById("filterModalidad").value;
      const sede = document.getElementById("filterCampus").value;

      const matches = CAREERS_CATALOG.filter((c) => {
        if (tipo && c.tipo !== tipo) return false;
        if (mod && c.mod !== mod) return false;
        if (sede && c.sede !== sede) return false;
        return true;
      });

      careerCount.textContent = `${matches.length} carrera(s) encontrada(s)`;
      careerGrid.innerHTML = matches.length
        ? matches
            .slice(0, 9)
            .map(
              (c) => `
            <a href="${pageUrl(`pages/carrera-detalle.html?carrera=${c.slug}`)}" class="career-mini-card">
              <h5>${c.name}</h5>
              <span>${c.sedeLabel}</span>
              <span>${c.mod.toUpperCase()}</span>
            </a>
          `
            )
            .join("")
        : `<p style="font-size:14px;color:#4B5563;">No hay coincidencias con esos filtros. <a href="${pageUrl("pages/hub-carreras.html")}" style="color:#00723D;font-weight:700;">Ver todas las carreras en el Hub</a>.</p>`;

      careerPreview.hidden = false;
    });

    if (closeCareerPreview) {
      closeCareerPreview.addEventListener("click", () => {
        careerPreview.hidden = true;
      });
    }
  }

  // Full Hub de Carreras Page Filter (`pages/hub-carreras.html`)
  const hubCatalogGrid = document.getElementById("hubCatalogGrid");
  if (hubCatalogGrid) {
    const qInput = document.getElementById("hubSearchText");
    const tSelect = document.getElementById("hubTipo");
    const mSelect = document.getElementById("hubModalidad");
    const sSelect = document.getElementById("hubSede");
    const params = new URLSearchParams(window.location.search);
    if (params.get("ucarr_tipo_programa") && tSelect) tSelect.value = params.get("ucarr_tipo_programa");
    if (params.get("ucarr_modalidad") && mSelect) mSelect.value = params.get("ucarr_modalidad");
    if (params.get("ucarr_sede") && sSelect) sSelect.value = params.get("ucarr_sede");

    function renderHubCatalog() {
      const q = (qInput ? qInput.value : "").toLowerCase().trim();
      const t = tSelect ? tSelect.value : "";
      const m = mSelect ? mSelect.value : "";
      const s = sSelect ? sSelect.value : "";

      const list = CAREERS_CATALOG.filter((c) => {
        if (q && !c.name.toLowerCase().includes(q) && !c.sedeLabel.toLowerCase().includes(q)) return false;
        if (t && c.tipo !== t) return false;
        if (m && c.mod !== m) return false;
        if (s && c.sede !== s) return false;
        return true;
      });

      hubCatalogGrid.innerHTML = list.length
        ? list
            .map(
              (c) => `
            <article class="info-card">
              <div class="tag-row">
                <span class="espe-tag">${c.mod.toUpperCase()}</span>
                <span class="espe-tag gold">${c.duracion}</span>
              </div>
              <h3>${c.name}</h3>
              <p><strong>Título:</strong> ${c.titulo}<br /><strong>Campus/Sede:</strong> ${c.sedeLabel}</p>
              <a href="carrera-detalle.html?carrera=${c.slug}" class="btn-espe">Ver malla y ficha académica <i class="fa-solid fa-arrow-right"></i></a>
            </article>
          `
            )
            .join("")
        : `<div class="info-card" style="grid-column:1/-1;text-align:center;"><p>No se encontraron carreras con esos filtros.</p></div>`;
    }

    [qInput, tSelect, mSelect, sSelect].forEach((el) => {
      if (el) {
        el.addEventListener("input", renderHubCatalog);
        el.addEventListener("change", renderHubCatalog);
      }
    });
    renderHubCatalog();
  }

  // Career Detail Dynamic Loader (`pages/carrera-detalle.html`)
  const careerDetailBox = document.getElementById("careerDetailDynamic");
  if (careerDetailBox) {
    const CAREER_DETAILS = {
      software: {
        title: "Ingeniería de Software",
        depto: "Departamento de Ciencias de la Computación",
        duracion: "9 Niveles (Semestres)",
        modalidad: "Presencial",
        sedes: "Campus Matriz Sangolquí · Campus Latacunga",
        grado: "Ingeniero/a de Software",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/04/espe2.jpg",
        perfil: "Forma profesionales capaces de arquitectar, diseñar, desarrollar, verificar y gestionar sistemas de software complejos, seguros, distribuidos e inteligentes bajo estándares internacionales de calidad (ISO/IEC, IEEE, DevSecOps e IA).",
        ejes: ["Arquitectura de Software, Microservicios y Computación en la Nube", "Ingeniería de Requisitos, Calidad, Testing y Ciberseguridad", "Inteligencia Artificial, Ciencia de Datos y Aprendizaje Automático", "Desarrollo Web, Móvil y Sistemas Distribuidos de Misión Crítica"]
      },
      mecatronica: {
        title: "Ingeniería en Mecatrónica",
        depto: "Departamento de Ciencias de la Energía y Mecánica",
        duracion: "9 Niveles (Semestres)",
        modalidad: "Presencial",
        sedes: "Campus Matriz Sangolquí · Campus Latacunga",
        grado: "Ingeniero/a en Mecatrónica",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/08/lab-mec-sid9.jpg",
        perfil: "Integra sinérgicamente ingeniería mecánica de precisión, electrónica avanzada, control automático y sistemas computacionales para diseñar robots, líneas automatizadas e industria 4.0.",
        ejes: ["Robótica Industrial, Móvil y Colaborativa", "Sistemas Embebidos, PLC y Control Inteligente", "Diseño CAD/CAE/CAM y Manufactura Avanzada", "Visión Artificial e Internet Industrial de las Cosas (IIoT)"]
      },
      geoespacial: {
        title: "Ingeniería Geoespacial",
        depto: "Departamento de Ciencias de la Tierra y la Construcción",
        duracion: "9 Niveles (Semestres)",
        modalidad: "Presencial",
        sedes: "Campus Matriz Sangolquí",
        grado: "Ingeniero/a Geoespacial",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/DJI_20260227120546_0818_D-1-scaled.jpg.webp",
        perfil: "Pionera en el Ecuador en captura, procesamiento y modelamiento de información espacial mediante sensores remotos, fotogrametría con drones, geodesia satelital y Sistemas de Información Geográfica (SIG).",
        ejes: ["Teledetección Espacial y Procesamiento Digital de Imágenes Satelitales", "Geodesia, Cartografía Digital y Fotogrametría UAV", "Infraestructura de Datos Espaciales y Geo-IA", "Gestión de Riesgos Naturales, Catastro y Ordenamiento Territorial"]
      },
      biotecnologia: {
        title: "Ingeniería en Biotecnología",
        depto: "Departamento de Ciencias de la Vida y de la Agricultura",
        duracion: "9 Niveles (Semestres)",
        modalidad: "Presencial",
        sedes: "Campus Matriz Sangolquí · Campus Santo Domingo",
        grado: "Ingeniero/a en Biotecnología",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/DJI_20260224143125_0062_D-scaled.jpg.webp",
        perfil: "Investiga y desarrolla bioprocesos aplicados a la salud, agricultura sostenible, industria alimentaria, bioinformática y biorremediación ambiental en laboratorios de biología molecular de vanguardia.",
        ejes: ["Biología Molecular, Ingeniería Genética y Genómica", "Bioinformática y Biología Computacional", "Bioprocesos Industriales y Biotecnología Vegetal", "Biotecnología Ambiental y Farmacéutica"]
      },
      medicina: {
        title: "Medicina",
        depto: "Departamento de Ciencias Médicas",
        duracion: "12 Niveles (incluye Internado Rotativo)",
        modalidad: "Presencial",
        sedes: "Campus Matriz Sangolquí · Red Hospitalaria FF.AA. y Pública",
        grado: "Médico/a",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/CENTRO-MEDICO-300x200.webp",
        perfil: "Formación médica humanista, ética y científica con simulación clínica de alta fidelidad, investigación biomédica y práctica hospitalaria en el Hospital de Especialidades Fuerzas Armadas N.º 1 y unidades aliadas.",
        ejes: ["Ciencias Básicas Biomédicas y Morfofunción", "Clínica Médica, Quirúrgica, Pediatría y Gineco-Obstetricia", "Simulación Médica Avanzada y Salud Pública", "Internado Rotativo y Medicina Basada en Evidencia"]
      },
      administracion: {
        title: "Licenciatura en Administración de Empresas",
        depto: "Departamento de Ciencias Económicas, Administrativas y de Comercio",
        duracion: "8 Niveles (Semestres)",
        modalidad: "Presencial y En Línea",
        sedes: "Campus Matriz Sangolquí",
        grado: "Licenciado/a en Administración de Empresas",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/BANNER-AUTORIDADES.jpg",
        perfil: "Carrera con acreditación internacional ACBSP que prepara líderes estratégicos en dirección empresarial, finanzas corporativas, innovación, transformación digital y negocios globales.",
        ejes: ["Dirección Estratégica y Gobierno Corporativo", "Finanzas, Proyectos de Inversión y Analítica de Negocios", "Marketing Estratégico y Comercio Internacional", "Emprendimiento, Innovación y Sostenibilidad Empresarial"]
      },
      contabilidad: {
        title: "Contabilidad y Auditoría",
        depto: "Departamento de Ciencias Económicas, Administrativas y de Comercio",
        duracion: "8 Niveles (Semestres)",
        modalidad: "Presencial y En Línea",
        sedes: "Campus Matriz Sangolquí",
        grado: "Licenciado/a en Contabilidad y Auditoría",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/BIBLIOTECAS-ESPE-300x200.webp",
        perfil: "Forma expertos en Normas Internacionales de Información Financiera (NIIF), auditoría forense y financiera, tributación, control interno y gestión de costos estratégicos.",
        ejes: ["Contabilidad Financiera Internacional (NIIF/NIC)", "Auditoría Financiera, de Gestión y Sistemas", "Gestión Tributaria, Fiscal y NAF", "Costos, Presupuestos y Control Interno"]
      },
      militares: {
        title: "Licenciatura en Ciencias Militares",
        depto: "Departamento de Seguridad y Defensa (ESMIL)",
        duracion: "8 Niveles (Formación Dual)",
        modalidad: "Dual Militar",
        sedes: "Escuela Superior Militar Eloy Alfaro (ESMIL)",
        grado: "Licenciado/a en Ciencias Militares",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/05/Ciencias-militares-4-scaled.webp",
        perfil: "Formación integral académica y militar para oficiales del Ejército Ecuatoriano en liderazgo táctico, estrategia, defensa terrestre, gestión de recursos de defensa y derechos humanos.",
        ejes: ["Estrategia, Táctica y Operaciones Terrestres", "Liderazgo Militar, Geopolítica y Seguridad Nacional", "Administración y Logística de Defensa", "Derecho Internacional Humanitario y Gestión de Riesgos"]
      }
    };

    const fallbackMap = {
      navales: "militares",
      aeronauticas: "militares",
      nauticas: "militares",
      ti: "software",
      electronica: "mecatronica",
      telecomunicaciones: "mecatronica",
      civil: "geoespacial",
      mecanica: "mecatronica",
      agropecuaria: "biotecnologia",
      economia: "administracion",
      turismo: "administracion",
      "educacion-inicial": "administracion",
      "tec-redes": "software",
      "tec-mecanica-aero": "mecatronica"
    };

    function showCareerSlug(rawSlug) {
      const key = CAREER_DETAILS[rawSlug] ? rawSlug : fallbackMap[rawSlug] || "software";
      const d = CAREER_DETAILS[key];
      document.querySelectorAll("[data-career-tab]").forEach((b) => {
        b.classList.toggle("active", b.dataset.careerTab === key);
      });
      careerDetailBox.innerHTML = `
        <div class="cards-grid-2" style="align-items:center;">
          <div>
            <div class="tag-row" style="margin-bottom:12px;">
              <span class="espe-tag">${d.modalidad}</span>
              <span class="espe-tag gold">${d.duracion}</span>
            </div>
            <h2 style="font-size:32px;color:#070707;margin-bottom:10px;">${d.title}</h2>
            <p style="color:#00723D;font-weight:700;margin-bottom:12px;">${d.depto}</p>
            <p style="margin-bottom:16px;font-size:15.5px;">${d.perfil}</p>
            <p style="font-size:14.5px;margin-bottom:6px;"><strong>Título que otorga:</strong> ${d.grado}</p>
            <p style="font-size:14.5px;margin-bottom:18px;"><strong>Sedes disponibles:</strong> ${d.sedes}</p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <a href="postula-ahora.html" class="btn-espe">Postular a esta carrera</a>
              <a href="hub-carreras.html" class="btn-espe outline">Volver al Hub de Carreras</a>
            </div>
          </div>
          <div class="info-card no-pad">
            <img src="${d.img}" alt="${d.title}" style="width:100%;height:280px;object-fit:cover;" />
            <div class="info-card-inner">
              <h3>Ejes Formativos de la Malla Curricular</h3>
              <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;margin-top:6px;">
                ${d.ejes.map((eje) => `<li style="font-size:14px;"><i class="fa-solid fa-circle-check" style="color:#00723D;margin-right:8px;"></i>${eje}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      `;
    }

    const qSlug = new URLSearchParams(window.location.search).get("carrera") || "software";
    showCareerSlug(qSlug);
    document.querySelectorAll("[data-career-tab]").forEach((btn) => {
      btn.addEventListener("click", () => showCareerSlug(btn.dataset.careerTab));
    });
  }

  /* -------------------- 6. INTERACTIVE UI TABS & LOCAL FORMS -------------------- */
  document.querySelectorAll(".ui-tabs-nav").forEach((nav) => {
    const triggers = nav.querySelectorAll(".ui-tab-trigger");
    triggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.tabTarget;
        const scope = nav.parentElement;
        triggers.forEach((t) => t.classList.toggle("active", t === btn));
        scope.querySelectorAll(".ui-tab-panel").forEach((panel) => {
          panel.classList.toggle("active", panel.id === targetId);
        });
      });
    });
  });

  document.querySelectorAll(".espe-local-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let msgBox = form.querySelector(".form-alert-success");
      if (!msgBox) {
        msgBox = document.createElement("div");
        msgBox.className = "form-alert-success";
        form.appendChild(msgBox);
      }
      const customMsg = form.dataset.successMsg || "Solicitud registrada exitosamente en el sistema local de la Universidad de las Fuerzas Armadas ESPE.";
      msgBox.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${customMsg}`;
      form.reset();
    });
  });

  // Tour 360 Interactive Switcher (`pages/tour-360.html`)
  const tourStage = document.getElementById("tour360Stage");
  if (tourStage) {
    const TOUR_SCENES = {
      sangolqui: {
        label: "Campus Matriz Sangolquí — Vista Panorámica 360º",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/10/Matriz-Banner-movil.webp",
        desc: "Explora el Edificio Administrativo, Biblioteca Alejandro Segovia, Centro de Investigaciones y laboratorios."
      },
      latacunga: {
        label: "Sede Latacunga — Campus Belisario Quevedo & Centro 360º",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/10/Espe-Latacunga-Banner-movil.webp",
        desc: "Recorre los laboratorios de Mecatrónica, Automotriz, Electrónica, Petroquímica y Software."
      },
      "santo-domingo": {
        label: "Sede Santo Domingo — Hacienda Zoila Luz 360º",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/10/Santo-domingo-movil.webp",
        desc: "Conoce los laboratorios de Biotecnología, Agropecuaria y Tecnologías de la Información."
      },
      investigacion: {
        label: "Centro de Nanociencia y Laboratorios ESPE 360º",
        img: "https://www.espe.edu.ec/wp-content/uploads/2026/11/ESPE-EdificionInvestigacion.jpg",
        desc: "Equipamiento científico de vanguardia para investigación aplicada e innovación."
      }
    };

    let panX = 50;
    function setScene(key) {
      const sc = TOUR_SCENES[key] || TOUR_SCENES.sangolqui;
      tourStage.style.backgroundImage = `url('${sc.img}')`;
      const lbl = document.getElementById("tour360Label");
      const dsc = document.getElementById("tour360Desc");
      if (lbl) lbl.textContent = sc.label;
      if (dsc) dsc.textContent = sc.desc;
      document.querySelectorAll("[data-tour-scene]").forEach((b) => {
        b.classList.toggle("active", b.dataset.tourScene === key);
      });
    }

    document.querySelectorAll("[data-tour-scene]").forEach((btn) => {
      btn.addEventListener("click", () => setScene(btn.dataset.tourScene));
    });

    const panLeft = document.getElementById("tourPanLeft");
    const panRight = document.getElementById("tourPanRight");
    if (panLeft) {
      panLeft.addEventListener("click", () => {
        panX = Math.max(0, panX - 18);
        tourStage.style.backgroundPosition = `${panX}% 50%`;
      });
    }
    if (panRight) {
      panRight.addEventListener("click", () => {
        panX = Math.min(100, panX + 18);
        tourStage.style.backgroundPosition = `${panX}% 50%`;
      });
    }

    const hashKey = window.location.hash.replace("#", "");
    setScene(TOUR_SCENES[hashKey] ? hashKey : "sangolqui");
  }

  // Global Site Search (`pages/resultados.html`)
  const searchResultsBox = document.getElementById("globalSearchResults");
  if (searchResultsBox) {
    const SITE_INDEX = [
      { title: "Admisión ESPE 2026", url: "admision.html", desc: "Fases de registro nacional, evaluación, postulación y aceptación de cupo." },
      { title: "Postula Ahora — Registro de Aspirantes", url: "postula-ahora.html", desc: "Formulario en línea de inscripción y simulación de postulación ESPE." },
      { title: "Hub de Carreras de Grado (47 Carreras)", url: "hub-carreras.html", desc: "Explorador completo de ingenierías, licenciaturas, medicina y tecnologías." },
      { title: "Ingeniería de Software, Mecatrónica, Medicina y más", url: "carrera-detalle.html", desc: "Fichas curriculares, duración, sedes y perfil profesional." },
      { title: "Portal de Posgrados y Doctorados", url: "posgrados.html", desc: "Maestrías académicas y profesionales, requisitos, becas y titulación." },
      { title: "Formación Dual y Ciencias Militares", url: "formacion-dual.html", desc: "ESMIL, ESMA, ESSUNA, ESMENA y ETFA." },
      { title: "Educación Continua y Portal de Idiomas", url: "educacion-continua.html", desc: "Cursos de actualización, capacitación corporativa, inglés y Oxford Test." },
      { title: "Historia de la ESPE (1922 - 2026)", url: "historia.html", desc: "Más de 100 años de trayectoria académica y científica al servicio del país." },
      { title: "Misión, Visión, Valores y Principios", url: "mision-vision-valores.html", desc: "Identidad institucional y cultura organizacional ESPE." },
      { title: "Autoridades, Organigrama y Estadísticas", url: "estructura-autoridades.html", desc: "Gobierno universitario y cifras académicas oficiales." },
      { title: "Campus Matriz Sangolquí", url: "matriz-sangolqui.html", desc: "Infraestructura, departamentos, biblioteca y servicios en el Valle de los Chillos." },
      { title: "Sede Latacunga", url: "sede-latacunga.html", desc: "Campus Centro y Campus Belisario Quevedo en Cotopaxi." },
      { title: "Sede Santo Domingo", url: "sede-santo-domingo.html", desc: "Biotecnología, Agropecuaria y Tecnologías de la Información." },
      { title: "Departamentos Académicos ESPE", url: "departamentos.html", desc: "Los 10 departamentos científicos y académicos de la universidad." },
      { title: "Portal de Investigación e Innovación", url: "investigacion.html", desc: "Gestión científica, Comité de Ética CEISH y convocatorias." },
      { title: "Centros de Investigación (CENCINAT, CIAM, CIMSE, CESPE)", url: "centros-investigacion.html", desc: "Nanociencia, aplicaciones militares, simulación y pensamiento estratégico." },
      { title: "Producción Científica, Revistas OJS y SCOPUS", url: "produccion-cientifica.html", desc: "Publicaciones indexadas, libros y manuales de citación." },
      { title: "Vinculación con la Sociedad y Emprendimiento", url: "vinculacion.html", desc: "Proyectos comunitarios, incubación y transferencia tecnológica." },
      { title: "Vida Universitaria, Becas, Salud y Clubes", url: "vida-universitaria.html", desc: "Bienestar estudiantil, Centro Médico, calendarios, trámites y bolsa de empleo." },
      { title: "Sistema de Bibliotecas ESPE", url: "bibliotecas.html", desc: "Catálogo bibliográfico, repositorio institucional y bases científicas." },
      { title: "Portal Mi ESPE", url: "miespe.html", desc: "Acceso estudiantil, docente y administrativo a servicios académicos." },
      { title: "Transparencia LOTAIP, Secretaría General y Contratación", url: "transparencia.html", desc: "Rendición de cuentas, normativa y compras públicas." },
      { title: "Contactos, Directorio, Soporte UTIC y FAQ", url: "contactos-soporte.html", desc: "Guía telefónica, mesa de ayuda tecnológica y preguntas frecuentes." }
    ];

    const inputEl = document.getElementById("resultsQueryInput");
    const initialQ = new URLSearchParams(window.location.search).get("s") || "";
    if (inputEl) inputEl.value = initialQ;

    function runLocalSearch(term) {
      const q = term.toLowerCase().trim();
      const hits = q
        ? SITE_INDEX.filter((item) => item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q))
        : SITE_INDEX;
      searchResultsBox.innerHTML = hits.length
        ? hits
            .map(
              (h) => `
            <article class="info-card">
              <h3><a href="${h.url}" style="color:#00723D;">${h.title}</a></h3>
              <p>${h.desc}</p>
              <a href="${h.url}" class="btn-espe outline">Abrir página</a>
            </article>
          `
            )
            .join("")
        : `<div class="info-card" style="grid-column:1/-1;"><p>No se encontraron páginas con "<strong>${term}</strong>". Intenta con palabras como <em>carreras, admisión, becas, software, sedes</em>.</p></div>`;
    }

    runLocalSearch(initialQ);
    if (inputEl) inputEl.addEventListener("input", () => runLocalSearch(inputEl.value));
  }

  /* -------------------- 7. PARTICLE CANVAS & PERSPECTIVE GRID -------------------- */
  const pCanvas = document.getElementById("particlesCanvas");
  if (pCanvas) {
    const ctx = pCanvas.getContext("2d");
    let pts = [];

    function resizeParticles() {
      pCanvas.width = pCanvas.parentElement.offsetWidth;
      pCanvas.height = pCanvas.parentElement.offsetHeight;
      const count = Math.min(45, Math.floor((pCanvas.width * pCanvas.height) / 26000));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * pCanvas.width,
        y: Math.random() * pCanvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 1
      }));
    }

    function drawParticles() {
      ctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > pCanvas.width) a.vx *= -1;
        if (a.y < 0 || a.y > pCanvas.height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 114, 61, 0.16)";
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0, 114, 61, ${(1 - dist / 130) * 0.1})`;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawParticles);
    }

    resizeParticles();
    window.addEventListener("resize", resizeParticles);
    drawParticles();
  }

  const gCanvas = document.getElementById("perspectiveGridCanvas");
  if (gCanvas) {
    const gCtx = gCanvas.getContext("2d");
    let offset = 0;

    function resizeGrid() {
      gCanvas.width = gCanvas.parentElement.offsetWidth;
      gCanvas.height = gCanvas.parentElement.offsetHeight;
    }

    function drawGrid() {
      const w = gCanvas.width;
      const h = gCanvas.height;
      gCtx.clearRect(0, 0, w, h);

      const horizon = h * 0.52;
      const glow = gCtx.createRadialGradient(w * 0.5, horizon, 5, w * 0.5, horizon, w * 0.45);
      glow.addColorStop(0, "rgba(255, 255, 255, 0.14)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      gCtx.fillStyle = glow;
      gCtx.fillRect(0, 0, w, h);

      gCtx.strokeStyle = "rgba(255, 255, 255, 0.09)";
      gCtx.lineWidth = 1;

      const cols = 18;
      for (let i = -cols; i <= cols; i++) {
        gCtx.beginPath();
        gCtx.moveTo(w / 2 + i * 22, horizon);
        gCtx.lineTo(w / 2 + i * 115, h);
        gCtx.stroke();
      }

      offset = (offset + 0.3) % 16;
      for (let y = horizon; y < h; y += 16) {
        const py = y + offset * ((y - horizon) / (h - horizon + 1));
        gCtx.beginPath();
        gCtx.moveTo(0, py);
        gCtx.lineTo(w, py);
        gCtx.stroke();
      }

      requestAnimationFrame(drawGrid);
    }

    resizeGrid();
    window.addEventListener("resize", resizeGrid);
    drawGrid();
  }

  const countersSection = document.getElementById("countersSection");
  if (countersSection) {
    let countersAnimated = false;
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !countersAnimated) {
            countersAnimated = true;
            document.querySelectorAll(".counter-number").forEach((el) => {
              const target = Number(el.dataset.target);
              const prefix = el.dataset.prefix || "";
              const suffix = el.dataset.suffix || "";
              const duration = 1500;
              const start = performance.now();

              function tick(now) {
                const progress = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - progress, 3);
                const val = Math.round(eased * target);
                el.textContent = `${prefix}${val}${suffix}`;
                if (progress < 1) requestAnimationFrame(tick);
              }
              requestAnimationFrame(tick);
            });
          }
        });
      },
      { threshold: 0.35 }
    );
    counterObserver.observe(countersSection);
  }

  /* -------------------- 8. FLOATING WIDGETS & MODALS -------------------- */
  const a11yBtn = document.getElementById("a11yBtn");
  const a11yPanel = document.getElementById("a11yPanel");
  const closeA11yBtn = document.getElementById("closeA11yBtn");
  let fontScale = 100;

  if (a11yBtn && a11yPanel) {
    a11yBtn.addEventListener("click", () => {
      a11yPanel.hidden = !a11yPanel.hidden;
    });
    if (closeA11yBtn) closeA11yBtn.addEventListener("click", () => (a11yPanel.hidden = true));

    a11yPanel.querySelectorAll("button[data-a11y]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.a11y;
        if (action === "font-up" && fontScale < 125) {
          fontScale += 5;
          document.documentElement.style.fontSize = `${(16 * fontScale) / 100}px`;
        } else if (action === "font-down" && fontScale > 85) {
          fontScale -= 5;
          document.documentElement.style.fontSize = `${(16 * fontScale) / 100}px`;
        } else if (action === "contrast") {
          document.body.classList.remove("a11y-grayscale");
          document.body.classList.toggle("a11y-high-contrast");
        } else if (action === "grayscale") {
          document.body.classList.remove("a11y-high-contrast");
          document.body.classList.toggle("a11y-grayscale");
        } else if (action === "links") {
          document.body.classList.toggle("a11y-highlight-links");
        } else if (action === "reset") {
          fontScale = 100;
          document.documentElement.style.fontSize = "16px";
          document.body.classList.remove("a11y-high-contrast", "a11y-grayscale", "a11y-highlight-links");
        }
      });
    });
  }

  // CAE Chat Assistant
  const caeLauncher = document.getElementById("caeLauncher");
  const caeWindow = document.getElementById("caeWindow");
  const closeCaeBtn = document.getElementById("closeCaeBtn");
  const caeForm = document.getElementById("caeForm");
  const caeInput = document.getElementById("caeInput");
  const caeMessages = document.getElementById("caeMessages");

  if (caeLauncher && caeWindow) {
    caeLauncher.addEventListener("click", () => {
      caeWindow.hidden = !caeWindow.hidden;
    });
    if (closeCaeBtn) closeCaeBtn.addEventListener("click", () => (caeWindow.hidden = true));

    function sendCaeQuestion(text) {
      if (!text.trim()) return;
      const userDiv = document.createElement("div");
      userDiv.className = "cae-msg user";
      userDiv.textContent = text;
      caeMessages.appendChild(userDiv);

      const lower = text.toLowerCase();
      let reply = "Puedes navegar por todas nuestras secciones internas usando el menú superior o el buscador del sitio.";
      if (lower.includes("admisi")) {
        reply = "Visita nuestra página de Admisión o haz clic en 'Postula Ahora' en la barra superior para llenar tu registro.";
      } else if (lower.includes("carrera") || lower.includes("oferta")) {
        reply = "Contamos con 47 carreras de grado en Matriz Sangolquí, Latacunga, Santo Domingo, En Línea y Formación Dual en el Hub de Carreras.";
      } else if (lower.includes("mi espe") || lower.includes("soporte")) {
        reply = "Accede al Portal Mi ESPE desde la barra superior o visita Contactos -> Plataforma Soporte UTIC.";
      }

      setTimeout(() => {
        const botDiv = document.createElement("div");
        botDiv.className = "cae-msg bot";
        botDiv.textContent = reply;
        caeMessages.appendChild(botDiv);
        caeMessages.scrollTop = caeMessages.scrollHeight;
      }, 280);
      caeMessages.scrollTop = caeMessages.scrollHeight;
    }

    if (caeForm) {
      caeForm.addEventListener("submit", (e) => {
        e.preventDefault();
        sendCaeQuestion(caeInput.value);
        caeInput.value = "";
      });
    }
    document.querySelectorAll(".cae-chip").forEach((chip) => {
      chip.addEventListener("click", () => sendCaeQuestion(chip.dataset.q));
    });
  }

  // Search Modal
  const openSearchBtn = document.getElementById("openSearchBtn");
  const searchModal = document.getElementById("searchModal");
  const closeSearchModal = document.getElementById("closeSearchModal");

  if (openSearchBtn && searchModal) {
    openSearchBtn.addEventListener("click", () => {
      searchModal.hidden = false;
      const inp = searchModal.querySelector("input");
      if (inp) inp.focus();
    });
    if (closeSearchModal) closeSearchModal.addEventListener("click", () => (searchModal.hidden = true));
    searchModal.addEventListener("click", (e) => {
      if (e.target === searchModal) searchModal.hidden = true;
    });
  }

  // Video Modal (uses local HTML5 campus video so even video modal has zero external redirect!)
  const youtubeModal = document.getElementById("youtubeModal");
  const closeYoutubeModal = document.getElementById("closeYoutubeModal");
  const ytIframeWrap = document.getElementById("ytIframeWrap");

  if (youtubeModal && ytIframeWrap) {
    function openCampusVideo() {
      ytIframeWrap.innerHTML = `<video src="https://www.espe.edu.ec/wp-content/uploads/2026/06/Matriz-Banner.mp4" controls autoplay style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;"></video>`;
      youtubeModal.hidden = false;
    }
    function closeCampusVideo() {
      youtubeModal.hidden = true;
      ytIframeWrap.innerHTML = "";
    }
    document.querySelectorAll(".video-tile").forEach((tile) => {
      tile.addEventListener("click", openCampusVideo);
    });
    if (closeYoutubeModal) closeYoutubeModal.addEventListener("click", closeCampusVideo);
    youtubeModal.addEventListener("click", (e) => {
      if (e.target === youtubeModal) closeCampusVideo();
    });
  }

  const cookieTab = document.getElementById("cookieTab");
  if (cookieTab) {
    cookieTab.addEventListener("click", () => {
      window.location.href = pageUrl("pages/mapa-politicas.html#cookies");
    });
  }
});
