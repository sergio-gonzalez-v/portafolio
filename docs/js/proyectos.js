/*
 * Datos de los 10 casos.
 * Fuente de verdad: 00-fuentes/portafolio_detallado_de_proyectos_sergio_gonz_lez_valenzuela_v2.md
 * Regla: primera persona, sin montos monetarios ni volúmenes internos que no estén en la fuente.
 *
 * impacto.tipo: "medido" | "proyeccion" | "validacion" | "diagnostico" | "piloto" | "aprendizaje" | "entregable"
 * Los campos de texto aceptan HTML simple (párrafos, listas, tablas): son contenido propio, no input de usuario.
 */
window.PROYECTOS = [
  {
    id: "boleta-ia",
    titulo: "Boleta IA",
    subtitulo: "Ecosistema de agentes de IA resolutivos para facturación",
    empresa: "Entel Chile",
    canal: "App & Web Clientes",
    periodo: "Ene. – Nov. 2026",
    categoria: "entel",
    destacado: true,
    resumen: "Agentes de IA que explican la boleta y resuelven cobros inesperados sin salir de la App.",
    impacto: {
      tipo: "proyeccion",
      etiqueta: "Proyección · metas a validar en producción",
      kpis: [
        { valor: "33,4%", texto: "de los ingresos a la App pasan por el viaje de boleta" },
        { valor: "−1,5 pp", texto: "meta de deflexión de llamadas" },
        { valor: "≥ 85%", texto: "meta de comprensión en test Think-Aloud" }
      ]
    },
    contexto: `
      <p>El viaje de consulta y pago de boleta concentra el 33,4% de los ingresos totales a la App Entel. Sin embargo, los clientes enfrentaban alta fricción ante cobros inesperados, lo que derivaba en un volumen importante de contactos hacia canales asistidos.</p>
      <p>En el levantamiento cuantitativo identifiqué cuatro puntos críticos de dolor:</p>
      <ul>
        <li>El 80% de las llamadas correspondía a explicación de cargos y servicios VAS/OTT.</li>
        <li>Los clientes con alzas en su cuenta aumentaban su contacto por WhatsApp (+1,72 pp) al no poder actuar dentro de la App.</li>
        <li>El 38% de las dudas durante el primer mes se originaba por prorrateos.</li>
        <li>En clientes con un monto inesperado, las dudas escalaban del 15,5% al 54,4%.</li>
      </ul>`,
    metodologia: `
      <p>Estructuré la iniciativa bajo Product Discovery continuo y entrega evolutiva Dual-Track Agile, en sprints incrementales de dos semanas (del MVP 1.1 al MVP 2.0 To-Be).</p>
      <p>Definí la validación de comprensión y usabilidad con pruebas Think-Aloud (meta ≥ 85%) y seguimiento de CES, NPS, Error Rate y FCR.</p>`,
    rol: `
      <p>Como Senior Product Designer diseñé el ecosistema integral de experiencia para agentes de IA resolutivos integrados al viaje core. Definí interacciones predictivas, microcopy adaptado al perfil "Agobiada Digital" (sin jerga financiera) y una arquitectura modular en cuatro etapas:</p>
      <ol>
        <li><strong>MVP 1.1 — Explicador causal + gestión VAS/OTT.</strong> Alerta contextual de alza con Pill de 1 toque y Rich Card con desglose causal y botón para impugnar. El agente detecta el servicio que originó el alza, explica su origen y ejecuta la baja o impugnación con autorización del usuario, sin salir de la App.</li>
        <li><strong>MVP 1.2 — Ciclos, prorrateos y PDF.</strong> Línea de tiempo visual del ciclo de consumo y desglose sin descargar el PDF. El agente explica los días proporcionales y traduce glosas técnicas a lenguaje cotidiano.</li>
        <li><strong>MVP 1.3 — Conciliación y pagos externos.</strong> Capacidad para resolver desincronizaciones y dudas sobre pagos hechos por canales externos.</li>
        <li><strong>MVP 2.0 — Resolutivo full y retención (To-Be).</strong> Flujo resolutivo completo con capacidades comerciales y de retención automatizada.</li>
      </ol>`,
    resultados: `
      <p>El caso de negocio modeló escenarios de eficiencia (pesimista 30%, moderado 50% y optimista 70%) según el peso de cada etapa sobre el costo operativo de atención:</p>
      <div class="table-wrap">
        <table>
          <caption class="visually-hidden">Escenarios modelados por etapa</caption>
          <thead><tr><th scope="col">Etapa</th><th scope="col">Peso en costo operativo</th><th scope="col">Escenarios de reducción</th></tr></thead>
          <tbody>
            <tr><th scope="row">MVP 1.1 · Explicador causal + VAS/OTT</th><td>7,0%</td><td>30% / 50% / 70%</td></tr>
            <tr><th scope="row">MVP 1.2 · Ciclos, prorrateos y PDF</th><td>6,0%</td><td>30% / 50% / 70%</td></tr>
            <tr><th scope="row">MVP 1.3 · Conciliación y pagos externos</th><td>3,0%</td><td>30% / 50% / 70%</td></tr>
            <tr><th scope="row">MVP 2.0 · Resolutivo full y retención</th><td>35,8%</td><td>30% / 50% / 70%</td></tr>
          </tbody>
        </table>
      </div>
      <p>Como metas de éxito (proyecciones a validar en producción) definí: deflexión de llamadas de −1,5 pp, menor traspaso a WhatsApp en alzas, CES ≤ 2,5/7, comprensión ≥ 85% en Think-Aloud y reducción de tickets en Siebel por prorrateo.</p>`,
    herramientas: ["Figma", "FigJam", "Gemini / LLMs", "Userberry (Think-Aloud)", "Análisis de registros Siebel"]
  },
  {
    id: "beegol",
    titulo: "Beegol · WiFi Hogar",
    subtitulo: "Home Networking y centro de comando WiFi Hogar",
    empresa: "Entel Chile",
    canal: "App y Web Clientes",
    periodo: "Ene. – Nov. 2026",
    categoria: "entel",
    destacado: true,
    resumen: "Centro de comando WiFi Hogar que traduce datos técnicos en estado, diagnóstico y acción de 1 toque.",
    impacto: {
      tipo: "validacion",
      etiqueta: "Validado con usuarios (encuesta N=100)",
      kpis: [
        { valor: "50,7%", texto: "de los llamados técnicos en Siebel, atacados por el diseño" },
        { valor: "72,9%", texto: "de utilidad percibida en el banner proactivo zonal" },
        { valor: "3", texto: "etapas progresivas: MVP, MLP y FULL" }
      ]
    },
    contexto: `
      <p>Los clientes Hogar sufrían una "ceguera" total respecto al estado de su servicio y su red WiFi, lo que generaba frustración y ansiedad cuando fallaba la conexión.</p>
      <p>Por esa falta de visibilidad, el 50,7% de los llamados técnicos registrados en Siebel respondía a problemas que el usuario intentaba resolver a ciegas. Además, el 42,9% buscaba un diagnóstico y el 15,7% intentaba reiniciar su router sin información previa.</p>`,
    metodologia: `
      <p>Apliqué un proceso completo de Discovery y co-creación: análisis de derivaciones a canales asistidos, encuesta a clientes (N=100), evaluación técnica de Beegol frente a la solución previa, benchmark de industria (Xfinity, Telstra, MEO, Dell y Orange) y un workshop de co-diseño para definir el roadmap MVP, MLP y FULL.</p>
      <p>En el taller trabajamos con clusters de necesidades, bocetaje individual, presentaciones de 4 minutos por grupo y votación estructurada (10 votos por persona más un súper voto por representante).</p>`,
    rol: `
      <p>Como Senior Product Designer, líder de Discovery y facilitación, conduje la investigación, facilité el taller y articulé la arquitectura de información en tres etapas para "humanizar" datos técnicos (sin exponer IPs, dBm ni bandas 2.4/5 GHz al usuario final):</p>
      <ol>
        <li><strong>MVP — Contención y estado de crisis.</strong> Diseñé el Diagnóstico Proactivo de Zona (Banner de Certeza), que avisa ante fallas masivas o clima severo con tiempo estimado de reparación y mapa de afectación. También definí el Botón de Acción Única ("Optimizar señal" / "Re-sincronizar servicio"), que ejecuta un barrido autónomo de 28 segundos o un reinicio guiado, con interfaz semafórica clara.</li>
        <li><strong>MLP — Optimización.</strong> Optimización dinámica de canales por dispositivo y visibilidad de red con Device Fingerprint, para evitar visitas técnicas innecesarias.</li>
        <li><strong>FULL — Control avanzado y fidelización.</strong> Mapa de dispositivos por perfiles familiares con avatares, controles rápidos (pausar WiFi, Modo Noche, Red de Invitados), alertas de seguridad y ajustes avanzados.</li>
      </ol>`,
    resultados: `
      <p>El diseño validado atacó directamente el 50,7% de los llamados técnicos en Siebel y alcanzó un 72,9% de utilidad percibida en la encuesta respecto al banner proactivo zonal para evitar llamadas al Call Center.</p>
      <p>Dejé definidos como KPIs de seguimiento la tasa de digitalización (App vs. Call Center), la deflexión de tickets y la disponibilidad de la API (SLA de Beegol).</p>`,
    herramientas: ["Figma", "FigJam", "Miro", "Encuesta N=100", "Userberry", "Análisis de registros Siebel"]
  },
  {
    id: "amida",
    titulo: "Producto Amida",
    subtitulo: "Sistema digital de picking, completitud y estandarización (App & Web)",
    empresa: "Walmart Chile (Lider.cl)",
    canal: "App & Web operativas",
    periodo: "Oct. 2011 – Sep. 2020",
    categoria: "retail",
    destacado: true,
    resumen: "Sistema digital de picking co-creado en terreno con 120 colaboradores de tienda.",
    impacto: {
      tipo: "medido",
      etiqueta: "Resultado medido en operación",
      kpis: [
        { valor: "85%", texto: "de adopción del sistema digital de picking" },
        { valor: "−30%", texto: "de fricción percibida por el cliente" },
        { valor: "−25%", texto: "de reclamos al Contact Center" }
      ]
    },
    contexto: `
      <p>La preparación de pedidos de supermercado en tienda se hacía de forma manual o con fricciones severas entre la sala de venta y la entrega.</p>
      <p>Las encuestas revelaron las causas de los reclamos por "productos cobrados no entregados": desconcentración al armar bultos, falta de espacio en staging, olvido de refrigerados o congelados, omisión de sustitutos y poca información en etiquetas y listados.</p>
      <p>Además, en Amida Web los encargados de turno necesitaban volver un pedido en preparación a su estado inicial sin ensuciar el indicador de completitud ni generar bloqueos en el OMS.</p>`,
    metodologia: `
      <p>Co-creamos un marco ágil propio bajo enfoque Dual-Track, con dos carriles continuos:</p>
      <ul>
        <li><strong>Entender / Idear:</strong> análisis de datos, entrevistas a stakeholders y usuarios, hipótesis, ideación, prototipo y validación.</li>
        <li><strong>Diseñar / Probar:</strong> visión de producto, estandarización UI, navegación, tono de voz, historias de usuario, test de usuario (efectividad, errores, cumplimiento y precisión de 1 a 5), entrega y prueba post-producción.</li>
      </ul>
      <p>En terreno apliqué investigación etnográfica in-situ (120 usuarios), encuestas a locales y talleres participativos con pickers y encargados de turno.</p>`,
    rol: `
      <p>Como UX/UI Designer lideré la creación, investigación etnográfica y evolución continua de Amida App y Amida Web:</p>
      <ul>
        <li><strong>Mapeo etnográfico y co-creación in-situ:</strong> fui a tiendas con 120 colaboradores para mapear el flujo manual y co-crear el flujo digital paso a paso (autenticación, navegación por sala, recolección, alternativas y sustitución asistida).</li>
        <li><strong>Completitud y cobrados no entregados:</strong> diseñé trazabilidad de bultos, separación de fríos y congelados en puertas ABC, alertas preventivas antes de cerrar el pedido y estandarización de la UI de Amida Web.</li>
        <li><strong>Reinicio de pedido (Amida Web):</strong> levanté la historia de usuario para encargados de turno y diseñé el flujo en el dashboard. El test de tarea dio 0 errores, 100% de cumplimiento y precisión 5/5.</li>
        <li><strong>Confirmación multicanal:</strong> optimicé la sustitución asistida, las alarmas de llegada de cliente, la reportería unificada y el reagendamiento automático.</li>
      </ul>`,
    resultados: `
      <ul class="result-list">
        <li><strong>85%</strong> de adopción del sistema digital de picking en operación.</li>
        <li><strong>−30%</strong> en la fricción percibida por el cliente.</li>
        <li><strong>−25%</strong> en reclamos al Contact Center.</li>
        <li>Reducción de costos operativos derivada de la digitalización del flujo.</li>
      </ul>`,
    herramientas: ["Etnografía in-situ", "Encuestas a locales", "Pizarras y notas adhesivas", "Prototipos navegables", "Guías de estandarización UI", "Pruebas de usabilidad por tarea", "Métricas OMS / completitud"]
  },
  {
    id: "discovery-ayuda",
    titulo: "Discovery Ayuda",
    subtitulo: "Fricción y contactabilidad: App Entel vs. canal asistido",
    empresa: "Entel Chile",
    canal: "App & Web",
    periodo: "Mar. 2026",
    categoria: "entel",
    destacado: false,
    resumen: "Auditoría de 602 registros Siebel para encontrar dónde y por qué la autogestión se fuga al teléfono.",
    impacto: {
      tipo: "diagnostico",
      etiqueta: "Diagnóstico y hoja de ruta",
      kpis: [
        { valor: "602", texto: "registros Siebel cruzados y analizados" },
        { valor: "5", texto: "fugas de autogestión identificadas" },
        { valor: "50,7%", texto: "de los casos explicados por fallas técnicas y de lógica de negocio" }
      ]
    },
    contexto: `
      <p>Los clientes intentaban resolver sus requerimientos en la App Entel, pero fallaban en la autogestión y terminaban derivando a canales asistidos.</p>
      <p>No se sabía en qué puntos exactos del viaje se producían las "fugas" hacia el teléfono ni qué tan precisas eran las tipificaciones internas de los ejecutivos.</p>`,
    metodologia: `
      <p>Ejecuté una auditoría cuantitativa y cualitativa sobre una muestra de 602 registros de Siebel (febrero de 2026), triangulando el relato literal del cliente contra las etiquetas registradas en el sistema.</p>
      <p>Estructuré la síntesis en un Funnel de Fricción, una Matriz de Veracidad, Insights Sistémicos, un Roadmap Recomendado y una matriz de Quick Wins.</p>`,
    rol: `
      <p>Como autor del estudio e investigador en App&amp;Web, procesé y crucé los 602 registros e identifiqué cinco grandes fugas de autogestión.</p>
      <p>La Fase 1 (Error Técnico y Lógica de Negocio) explicaba el 50,7% de los casos: la App era ciega ante fallas de infraestructura local ("No navega", "Problemas 5G", "Cobertura en sector específico") y obligaba a un troubleshooting manual por teléfono.</p>
      <p>Construí la Matriz de Veracidad, que expuso que cerca de un cuarto de las interacciones estaban mal clasificadas u ocultas, y diseñé el roadmap de contención (dashboards de red, flujos de retención automatizados y Quick Wins).</p>`,
    resultados: `
      <p>Entregué un diagnóstico cuantificado del embudo de fricción y una hoja de ruta priorizada de Quick Wins y soluciones estructurales para reducir desvíos innecesarios al Call Center.</p>
      <p>Este estudio fundamentó directamente el diseño de las iniciativas Beegol Home Networking y Boleta IA.</p>`,
    herramientas: ["Siebel (602 registros)", "Triangulación de datos", "Presentación estratégica App&Web"]
  },
  {
    id: "home-entel",
    titulo: "Personalización y rediseño Home Entel",
    subtitulo: "Estudio de personalización y rediseño de canales B2C convergentes",
    empresa: "Entel Chile",
    canal: "COE Digital Experience · App y Web",
    periodo: "Mar. 2022 – Dic. 2025",
    categoria: "entel",
    destacado: false,
    resumen: "Personalización y rediseño del Home Entel y de los viajes convergentes Móvil + Hogar.",
    impacto: {
      tipo: "medido",
      etiqueta: "Resultado medido",
      kpis: [
        { valor: "+20%", texto: "de retención en canales privados B2C" },
        { valor: "−35%", texto: "de errores de interfaz" },
        { valor: "3,8 → 4,5", texto: "en experiencia del cliente (escala de 5) en 6 meses" }
      ]
    },
    contexto: `
      <p>El Home de Entel.cl y los canales digitales tenían saturación de contenido, exceso de scroll, poco foco en el primer pantallazo, un buscador deficiente, escasa visibilidad de la App y ninguna oferta convergente clara (Móvil + Hogar).</p>
      <p>La encuesta a 854 usuarios mostró que valoraban consultar servicios y pagar la boleta, pero pedían personalizar el orden del menú (31%), alertas personalizadas (25%), apariencia visual (24%), independencia en cuentas multilínea y mejor acceso a Club Entel.</p>`,
    metodologia: `
      <p>Implementé un modelo de gobernanza de diseño con 12 sesiones mensuales de pruebas de usabilidad, complementado con:</p>
      <ul>
        <li>Encuesta a 854 usuarios de la App Convergente y la App Legado.</li>
        <li>Benchmark estratégico de la proporción Venta vs. Care (Verizon, Yoigo, Movistar y Amazon).</li>
        <li>Workshops de co-creación en 3 grupos con agenda cronometrada (Crazy 8's, solución grupal y votación).</li>
      </ul>`,
    rol: `
      <p>Como Lead UX / Product Designer lideré la visión de diseño de los canales privados B2C (App y Web Clientes), con un equipo de 5 diseñadores.</p>
      <p>Conduje el benchmark, facilité los talleres de co-creación y personalización, implementé la gobernanza con testing mensual y dirigí el rediseño del Home y de los viajes convergentes: buscador unificado, geolocalización de contenidos, widgets de saldo y Club Entel personalizados, repetición de última bolsa y medio de pago, y un banner conectado con audiencias de Firebase en tiempo real.</p>`,
    resultados: `
      <ul class="result-list">
        <li><strong>+20%</strong> en retención de usuarios en canales privados B2C.</li>
        <li><strong>−35%</strong> en errores de interfaz gracias a la gobernanza y el testing continuo.</li>
        <li>Experiencia del cliente de <strong>3,8 a 4,5</strong> (escala de 5) en 6 meses.</li>
      </ul>`,
    herramientas: ["Figma", "FigJam", "Miro", "Firebase (audiencias)", "Google Analytics 4", "UsabilityHub", "Usabilidad moderada (12/mes)"]
  },
  {
    id: "flujos-app-entel",
    titulo: "Flujos críticos App Entel",
    subtitulo: "Rediseño end-to-end de flujos transaccionales",
    empresa: "Multiplica Talent · Entel Chile",
    canal: "App Entel",
    periodo: "Mar. 2021 – Feb. 2022",
    categoria: "entel",
    destacado: false,
    resumen: "Rediseño de 4 flujos críticos de la App Entel: saldo, recargas, pago de boletas y Club Entel.",
    impacto: {
      tipo: "medido",
      etiqueta: "Resultado medido",
      kpis: [
        { valor: "−40%", texto: "de errores de interacción" },
        { valor: "+18%", texto: "de conversión de pagos" },
        { valor: "+15 pts", texto: "de NPS" }
      ]
    },
    contexto: `
      <p>La App Entel necesitaba mejorar la usabilidad, la claridad y la tasa de éxito de sus flujos transaccionales principales para una base de 200.000 usuarios activos, reduciendo la fricción móvil y acelerando la entrega a desarrollo.</p>`,
    metodologia: `
      <p>Trabajé con metodologías ágiles y Design Thinking, en 12 sprints de diseño y validación continua con usuarios reales (30 participantes en pruebas de usabilidad).</p>`,
    rol: `
      <p>Como Diseñador UX/UI Senior diseñé la interfaz end-to-end de cuatro flujos críticos: consulta de saldo, recargas, pago de boletas y Club Entel.</p>
      <p>Ejecuté los 12 sprints de diseño iterativo y lideré las sesiones de validación para depurar errores de interacción antes de pasar a desarrollo.</p>`,
    resultados: `
      <ul class="result-list">
        <li><strong>−25%</strong> en tiempo de desarrollo gracias a entregas validadas.</li>
        <li><strong>−40%</strong> en errores de interacción.</li>
        <li><strong>+18%</strong> en conversión de pagos.</li>
        <li><strong>+15 puntos</strong> en NPS.</li>
      </ul>`,
    herramientas: ["Figma", "UsabilityHub", "Pruebas de usabilidad moderadas"]
  },
  {
    id: "fazil",
    titulo: "Fazil Home y checkout multitienda",
    subtitulo: "Viaje e-commerce mobile on-demand",
    empresa: "Fazil (Tottus / Grupo Falabella)",
    canal: "App on-demand",
    periodo: "Oct. 2020 – Ene. 2021",
    categoria: "retail",
    destacado: false,
    resumen: "Viaje on-demand mobile con checkout multitienda Tottus + Sodimac y cobertura en 1.200 zonas.",
    impacto: {
      tipo: "medido",
      etiqueta: "Resultado medido",
      kpis: [
        { valor: "−15%", texto: "de tiempo de checkout" },
        { valor: "+12%", texto: "de tasa de conversión" },
        { valor: "+18%", texto: "de precisión de entrega" }
      ]
    },
    contexto: `
      <p>La operación on-demand de Fazil debía escalar a más de 3.000 pedidos diarios integrando inventarios de Tottus y Sodimac, múltiples pasarelas de pago y una matriz de cobertura geográfica compleja que afectaba la conversión y la exactitud de los despachos.</p>`,
    metodologia: `
      <p>Apliqué diseño de experiencia orientado a conversión rápida, arquitectura transaccional móvil e iteración basada en métricas de checkout y precisión logística.</p>`,
    rol: `
      <p>Como Diseñador UX Senior diseñé el viaje e-commerce mobile on-demand completo (Fazil Home): integré 2 plataformas de pago, diseñé el checkout multitienda (Tottus y Sodimac) y estructuré la asignación dinámica de direcciones y cobertura en 1.200 zonas.</p>`,
    resultados: `
      <ul class="result-list">
        <li><strong>−15%</strong> en tiempo de checkout.</li>
        <li><strong>+12%</strong> en tasa de conversión.</li>
        <li><strong>+18%</strong> en precisión de entrega, sobre más de 3.000 pedidos diarios.</li>
      </ul>`,
    herramientas: ["Figma", "UsabilityHub", "Google Analytics 4"]
  },
  {
    id: "supermercado-on-demand",
    titulo: "Supermercado On Demand",
    subtitulo: "Catálogo extendido y on-demand · escenario post-Cornershop",
    empresa: "Walmart Chile (Lider.cl)",
    canal: "Tribu On Demand",
    periodo: "2019 – 2020",
    categoria: "retail",
    destacado: false,
    resumen: "Modelo operativo y piloto de supermercado on-demand con promesa de 60 y 90 minutos.",
    impacto: {
      tipo: "piloto",
      etiqueta: "Modelo operativo y piloto",
      kpis: [
        { valor: "60 min", texto: "promesa de entrega en Pickup" },
        { valor: "90 min", texto: "promesa de despacho a domicilio" },
        { valor: "4", texto: "tribus articuladas con sus squads técnicos" }
      ]
    },
    contexto: `
      <p>Tras la compra fallida de Cornershop, Walmart Chile necesitaba construir un supermercado on-demand competitivo solo con talento y recursos internos.</p>
      <p>El desafío era coordinar Comercial, Marketing, Operaciones e-commerce, Logística, Tecnología y UX para cumplir una promesa exigente: 60 minutos en Pickup y 90 minutos en despacho a domicilio.</p>`,
    metodologia: `
      <p>La iniciativa operó con una estructura ágil escalada de Tribus (Clientes, Operación, Comercial y Digital) y Squads multidisciplinarios, acompañados por Agile Coach.</p>
      <p>En descubrimiento facilité workshops con Business Model Canvas, Service Blueprint, hipótesis, Propuesta de Valor y bocetaje remoto. Para validar la operación diseñamos un piloto en dos locales con flujo adelantado y sin buffers.</p>`,
    rol: `
      <p>Como UX/UI Designer &amp; Product Manager Digital en el equipo UX / CX de la Tribu On Demand, co-creé el Business Model Canvas, elaboré el Service Blueprint y facilité sesiones remotas de ideación en Miro para mapear el journey completo (Research, Shop, Receive, Care y Last Mile, conectado con Amida Picking y el OMS).</p>
      <p>También participé en definir los criterios de aprendizaje del piloto: curva de aprendizaje de los partners de picking, tiempos por etapa y materiales de fulfillment.</p>`,
    resultados: `
      <ul class="result-list">
        <li>Articulación del modelo operativo y de experiencia entre las cuatro tribus y los squads técnicos para habilitar la oferta de 60 minutos Pickup y 90 minutos a domicilio.</li>
        <li>Definición y puesta en marcha del piloto en dos locales, con métricas base de tiempos por etapa (variable vs. fijo), curva de aprendizaje y estándares de calidad alimentaria.</li>
      </ul>`,
    herramientas: ["Miro", "Business Model Canvas", "Service Blueprint", "Customer Journey", "Marco Tribu / Squad"]
  },
  {
    id: "encaja",
    titulo: "Encaja",
    subtitulo: "Recomendador de domótica para Chile · proyecto de método con IA",
    empresa: "Proyecto propio",
    canal: "Laboratorio de método IA-First",
    periodo: "Dic. 2026",
    categoria: "ia",
    destacado: false,
    resumen: "Recomendador de domótica construido dirigiendo agentes de IA: un laboratorio honesto de qué falló.",
    impacto: {
      tipo: "aprendizaje",
      etiqueta: "Aprendizaje de método",
      kpis: [
        { valor: "12", texto: "historias de usuario en Gherkin como brief" },
        { valor: "12", texto: "brechas detectadas entre discovery y código" },
        { valor: "48", texto: "pantallas generadas antes de validar con usuarios" }
      ]
    },
    contexto: `
      <p>En Chile, armar un hogar inteligente implica fricción técnica: compatibilidad entre ecosistemas (Zigbee, Wi-Fi, Tuya/Smart Life, Alexa, Google Home, Xiaomi Home, Ozom, Philips Hue) y requisitos de instalación como el cable neutro.</p>
      <p>Quise explorar una solución que simplificara esa decisión y, en paralelo, probar un método para dirigir agentes de IA desde el brief hasta el código publicado.</p>`,
    metodologia: `
      <p>Apliqué un flujo exploratorio y de prototipado asistido por IA: definición de problema, etapas y principios de producto, Business Model Canvas de 9 bloques, brief con 12 historias en Gherkin, identidad de marca y decisiones registradas con fecha.</p>
      <p>Para probar el rigor del proceso, encargué una auditoría de mi propio discovery comparándolo contra el código generado.</p>`,
    rol: `
      <p>Actué como Product Designer y director del proceso frente a los agentes de IA:</p>
      <ul>
        <li><strong>Qué hice yo:</strong> definí el problema, el Business Model Canvas, los 12 requisitos en Gherkin, los criterios de marca y las decisiones clave, y aprobé cada etapa.</li>
        <li><strong>Qué hizo la IA:</strong> síntesis de discovery, variables, componentes y pantallas en Figma, código y pruebas bajo mi dirección. No escribí el código ni armé los frames a mano.</li>
        <li><strong>Evaluación de negocio:</strong> analicé viabilidad y fricciones (comisiones bajas de afiliados, rotación de catálogo, duda en el pago) y decidí descartarlo como negocio real, quedándome con el aprendizaje de método.</li>
      </ul>`,
    resultados: `
      <div class="learn">
        <div class="learn__col">
          <h4>Qué falló</h4>
          <ul>
            <li>La lógica de negocio quedó sin gobernar: la auditoría detectó 12 brechas entre el discovery y el código.</li>
            <li>Algunas decisiones abiertas se resolvieron en silencio dentro del diseño o del código.</li>
            <li>El alcance creció sin control hasta 48 pantallas antes de validar nada con usuarios.</li>
          </ul>
        </div>
        <div class="learn__col">
          <h4>Qué cambié en mi método</h4>
          <ul>
            <li>Gobernar también las reglas de negocio, no solo los píxeles.</li>
            <li>Bloquear el avance mientras existan decisiones abiertas.</li>
            <li>Verificar del código hacia atrás contra las historias de usuario.</li>
            <li>Separar claramente el prototipo de producción.</li>
          </ul>
        </div>
      </div>`,
    herramientas: ["Claude", "Claude Code", "NotebookLM", "Gemini", "Figma", "Business Model Canvas", "Gherkin", "GitHub Pages"],
    enlaces: [
      { texto: "Ver el prototipo publicado", url: "https://sergio-gonzalez-v.github.io/encaja/#/" },
      { texto: "Ver el repositorio", url: "https://github.com/sergio-gonzalez-v/encaja" }
    ]
  },
  {
    id: "academia-ai-first",
    titulo: "Academia AI-First Product Design",
    subtitulo: "Programa de especialización senior · curso y Kit IA",
    empresa: "Proyecto propio",
    canal: "Formación y comunidad UX",
    periodo: "Dic. 2026",
    categoria: "ia",
    destacado: false,
    resumen: "Programa de 28 lecciones para diseñar productos dirigiendo IA en cada fase.",
    impacto: {
      tipo: "entregable",
      etiqueta: "Entregable publicado",
      kpis: [
        { valor: "28", texto: "lecciones con laboratorio práctico" },
        { valor: "6", texto: "fases de flujo de trabajo con IA" },
        { valor: "1", texto: "caso transversal (Capstone) de principio a fin" }
      ]
    },
    contexto: `
      <p>Como Senior Product Designer y líder de capítulo detecté la necesidad de un programa en español aterrizado a impacto de negocio y a flujos reales de IA-First Product Design, lejos de los tutoriales aislados de herramientas y enfocado en cómo dirigir IA en cada fase del diseño de producto.</p>`,
    metodologia: `
      <p>Diseñé una arquitectura curricular práctica en 6 fases de trabajo con IA, con ejemplos sintéticos realistas, laboratorios por lección, glosarios al cierre de cada módulo y un caso transversal de principio a fin.</p>
      <p>Apliqué una regla explícita de pausa para definir el design system antes de pasar al diseño móvil y la implementación.</p>`,
    rol: `
      <p>Definí el orden del trabajo, escribí los briefs con reglas, tomé las decisiones de accesibilidad y estructuré la experiencia completa junto a agentes de IA:</p>
      <ul>
        <li><strong>Arquitectura curricular:</strong> 28 lecciones en 6 fases, playlists en español por lección, glosarios, laboratorios y un caso transversal (Asistente Resolutivo de Facturación y Autoatención).</li>
        <li><strong>Kit IA interactivo:</strong> herramientas de diseño IA por fase, diccionario de términos y modales de detalle por tarjeta.</li>
        <li><strong>Experiencia web:</strong> navegación responsive con menú móvil, botones para copiar enlaces y exportación en Markdown del progreso y las notas.</li>
      </ul>`,
    resultados: `
      <p><strong>Entregable completado:</strong> programa publicado como recurso educativo interactivo, junto con un documento maestro de contexto de 7 secciones para iterar el proyecto con agentes de IA.</p>
      <div class="learn">
        <div class="learn__col">
          <h4>Qué falló</h4>
          <ul>
            <li>Una Pull Request de accesibilidad quedó sin fusionar mientras se publicaba otra encima: avanzar en paralelo sin puntos de control claros tiene costo.</li>
          </ul>
        </div>
        <div class="learn__col">
          <h4>Qué cambié en mi método</h4>
          <ul>
            <li>Pausar explícitamente para consolidar el design system y las decisiones de accesibilidad antes de escalar vistas.</li>
            <li>Mantener un control estricto de versiones al trabajar con agentes de IA.</li>
          </ul>
        </div>
      </div>`,
    herramientas: ["NotebookLM", "Claude", "Gemini", "Figma MCP", "Google Sites", "GitHub MCP / Pull Requests", "Markdown"],
    enlaces: [
      { texto: "Ver la academia publicada", url: "https://sergio-gonzalez-v.github.io/aifirst-productdesignacademy/#/inicio" }
    ]
  }
];

/* Orden de navegación Anterior / Siguiente: 3 estrella y luego la grilla. */
window.ORDEN_CASOS = [
  "boleta-ia", "beegol", "amida",
  "discovery-ayuda", "home-entel", "flujos-app-entel",
  "fazil", "supermercado-on-demand",
  "encaja", "academia-ai-first"
];

window.CATEGORIAS = {
  entel: "Entel",
  retail: "Retail",
  ia: "IA propio"
};
