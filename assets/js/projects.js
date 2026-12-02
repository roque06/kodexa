(function () {
  const projects = [
    {
      id: "lca-auto-sale", number: "01", category: { en: "WEB APPLICATION", es: "APLICACIÓN WEB" },
      title: { en: "Bilingual Car Dealership Website & Admin Dashboard", es: "Sitio Bilingüe de Concesionario y Panel Administrativo" },
      card: { en: "A bilingual vehicle catalog and administrative experience for a car dealership.", es: "Catálogo de vehículos bilingüe y experiencia administrativa para un concesionario." },
      summary: { en: "A bilingual dealership application that brings vehicle discovery, inventory administration, and customer inquiries together.", es: "Una aplicación bilingüe que reúne la búsqueda de vehículos, la administración del inventario y las consultas de clientes." },
      overview: { en: "LCA Auto Sale is a bilingual dealership website built around a public vehicle catalog and an administrative inventory workflow.", es: "LCA Auto Sale es un sitio bilingüe para concesionarios, construido alrededor de un catálogo público y un flujo administrativo de inventario." },
      role: { en: "Designed, built, and deployed the bilingual Next.js application, including the public catalog, administrative workflows, and automated browser checks.", es: "Diseñé, desarrollé y publiqué la aplicación bilingüe con Next.js, incluido el catálogo público, los flujos administrativos y las pruebas automatizadas de navegador." },
      architecture: { en: "Next.js and React deliver the public catalog and protected administrative experience. Supabase and PostgreSQL support inventory data, with role-based access and database policies.", es: "Next.js y React ofrecen el catálogo público y la experiencia administrativa protegida. Supabase y PostgreSQL gestionan el inventario, con acceso por roles y políticas de base de datos." },
      problem: { en: "Dealership information needs to be easy to browse in two languages while inventory and vehicle photos remain manageable for the business.", es: "La información del concesionario debe ser fácil de consultar en dos idiomas y permitir que el negocio gestione vehículos y fotografías." },
      solution: { en: "The application pairs searchable vehicle listings and detail pages with authenticated inventory tools, image management, and a customer inquiry path.", es: "La aplicación combina listados de vehículos con búsqueda y páginas de detalle, herramientas de inventario con autenticación, gestión de imágenes y un canal de consultas." },
      capabilities: {
        en: ["English and Spanish vehicle catalog", "Vehicle detail pages and inquiry workflow", "Inventory administration and photo management", "Administrative authentication and roles", "Database access policies", "Playwright test coverage"],
        es: ["Catálogo de vehículos en inglés y español", "Páginas de detalle y flujo de consultas", "Administración del inventario y gestión de fotografías", "Autenticación y roles administrativos", "Políticas de acceso a la base de datos", "Pruebas con Playwright"]
      },
      value: { en: "A single application supports customer discovery in both languages while giving administrators a controlled way to maintain vehicle listings and photos.", es: "Una sola aplicación facilita la búsqueda para clientes en ambos idiomas y ofrece a los administradores una forma controlada de mantener vehículos y fotografías." },
      context: { en: "Public demonstration data is labeled as sample inventory and does not represent real offers.", es: "Los datos de demostración públicos se identifican como inventario de muestra y no representan ofertas reales." },
      demoNotice: { en: "Demo data: vehicle listings and prices are samples, not real inventory or offers.", es: "Datos de demostración: los vehículos y precios son ejemplos; no representan inventario ni ofertas reales." },
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Playwright", "Vercel"],
      links: [{ label: "demo", href: "https://lca-auto-sale.vercel.app/en" }],
      gallery: [{
        src: "../assets/images/projects/lca-auto-sale/lca-auto-sale-home.jpg",
        alt: { en: "LCA Auto Sale bilingual public homepage with vehicle search. The page identifies vehicle listings as sample data.", es: "Página pública bilingüe de LCA Auto Sale con búsqueda de vehículos. El sitio identifica los listados como datos de muestra." },
        caption: { en: "Public demonstration. Vehicle listings are explicitly labeled as sample data.", es: "Demostración pública. Los listados de vehículos se identifican como datos de muestra." }
      }],
      evidence: { en: "Original screenshot captured from the public demonstration. Vehicle listings are labeled as sample data.", es: "Captura original de la demostración pública. Los listados de vehículos se identifican como datos de muestra." }
    },
    {
      id: "qa-lab", number: "02", category: { en: "QUALITY ENGINEERING", es: "INGENIERÍA DE CALIDAD" },
      title: { en: "AI-Powered Web & Mobile Test Automation Platform", es: "Plataforma de Automatización de Pruebas Web y Móviles con IA" },
      card: { en: "A multiproject QA platform for preparing, running, and promoting automated tests.", es: "Plataforma QA multiproyecto para preparar, ejecutar y promover pruebas automatizadas." },
      summary: { en: "A multiproject QA environment connecting scenario preparation, browser and mobile execution, and structured evidence.", es: "Entorno QA multiproyecto que conecta preparación de escenarios, ejecución web y móvil y evidencia estructurada." },
      overview: { en: "QA Lab is a multiproject test automation platform for organizing scenarios and coordinating web and mobile test execution.", es: "QA Lab es una plataforma multiproyecto de automatización de pruebas para organizar escenarios y coordinar ejecuciones web y móviles." },
      role: { en: "Contributed to scenario preparation, record and replay workflows, automated execution, and test evidence across web and mobile projects.", es: "Contribuí a la preparación de escenarios, los flujos de grabación y repetición, la ejecución automatizada y la evidencia de pruebas en proyectos web y móviles." },
      architecture: { en: "A TypeScript and Node.js platform organizes projects and scenarios, then coordinates Playwright and Appium runs with integrations for Jira and TestRail.", es: "Una plataforma con TypeScript y Node.js organiza proyectos y escenarios, y coordina ejecuciones con Playwright y Appium e integraciones con Jira y TestRail." },
      problem: { en: "Test work can become fragmented across capture, scenario preparation, execution, and evidence. Teams need a more traceable path from observed behavior to repeatable checks.", es: "El trabajo de pruebas puede dispersarse entre captura, preparación de escenarios, ejecución y evidencia. Los equipos necesitan un camino trazable desde el comportamiento observado hasta las validaciones repetibles." },
      solution: { en: "QA Lab connects recording and capture, scenario preparation, discovery and replay, specification generation, execution, and QA integrations in one workflow.", es: "QA Lab conecta grabación y captura, preparación de escenarios, descubrimiento y repetición, generación de especificaciones, ejecución e integraciones QA en un solo flujo." },
      capabilities: {
        en: ["Multiproject test organization", "Recording and Capture V2", "Scenario preparation and management", "Discovery and Replay workflows", "Deterministic specification generation", "Playwright and Appium execution", "Structured evidence and QA integrations"],
        es: ["Organización de pruebas multiproyecto", "Grabación y Capture V2", "Preparación y gestión de escenarios", "Flujos de descubrimiento y repetición", "Generación determinista de especificaciones", "Ejecución con Playwright y Appium", "Evidencia estructurada e integraciones QA"]
      },
      value: { en: "The workflow supports repeatable execution and makes test activity and evidence easier to review across projects.", es: "El flujo permite repetir ejecuciones y facilita revisar la actividad de pruebas y su evidencia entre proyectos." },
      context: { en: "QA Lab is the broader platform. MCP Automation Runner is a distinct execution and orchestration component within that platform.", es: "QA Lab es la plataforma general. MCP Automation Runner es un componente diferenciado de ejecución y orquestación dentro de ella." },
      stack: ["Playwright", "Appium", "TypeScript", "Node.js", "MCP", "Jira", "TestRail"], links: [], evidence: false
    },
    {
      id: "cierre-bancario", number: "03", category: { en: "PROCESS AUTOMATION", es: "AUTOMATIZACIÓN DE PROCESOS" },
      title: { en: "Enterprise Business Process Automation & Monitoring System", es: "Sistema Empresarial de Automatización y Monitoreo de Procesos" },
      card: { en: "Configurable workflow execution with operational monitoring and status visibility.", es: "Ejecución configurable de flujos con monitoreo operativo y visibilidad de estados." },
      summary: { en: "A confidential enterprise automation system focused on configurable execution, monitoring, and database integration.", es: "Sistema empresarial confidencial enfocado en ejecución configurable, monitoreo e integración con bases de datos." },
      overview: { en: "An enterprise automation system developed for a Confidential Financial Institution, described here at a high level to protect internal information.", es: "Sistema empresarial de automatización desarrollado para una Institución Financiera Confidencial, descrito aquí a alto nivel para proteger información interna." },
      role: { en: "Developed high-level workflow automation and execution monitoring for a Confidential Financial Institution. Internal process details are intentionally withheld.", es: "Desarrollé automatización de flujos y monitoreo de ejecución para una Institución Financiera Confidencial. Los detalles internos del proceso se omiten intencionalmente." },
      architecture: { en: "A Node.js and Express orchestration layer coordinates browser automation and SQL-backed execution status. Internal endpoints, schemas, and operating rules are not disclosed.", es: "Una capa de orquestación con Node.js y Express coordina la automatización del navegador y los estados respaldados por SQL. No se divulgan direcciones internas, esquemas ni reglas operativas." },
      problem: { en: "Operational workflows benefit from consistent execution and clear visibility into current status and activity.", es: "Los flujos operativos se benefician de ejecuciones consistentes y visibilidad clara de su estado y actividad." },
      solution: { en: "A Node.js and Express application coordinates configurable workflows, browser automation, execution monitoring, logging, status tracking, and database integration.", es: "Una aplicación con Node.js y Express coordina flujos configurables, automatización de navegador, monitoreo de ejecuciones, registros, seguimiento de estados e integración con bases de datos." },
      capabilities: {
        en: ["Configurable process execution", "Automated workflow orchestration", "Execution monitoring and status tracking", "Real-time logging", "Oracle database integration"],
        es: ["Ejecución configurable de procesos", "Orquestación de flujos automatizados", "Monitoreo y seguimiento de estados", "Registros en tiempo real", "Integración con Oracle"]
      },
      value: { en: "Provides a structured way to coordinate work and observe execution state. Internal processes, database details, and business rules are not shown.", es: "Ofrece una forma estructurada de coordinar el trabajo y observar el estado de ejecución. No se muestran procesos internos, detalles de bases de datos ni reglas de negocio." },
      context: { en: "Client context: Confidential Financial Institution. Internal banking details are intentionally omitted.", es: "Contexto del cliente: Institución Financiera Confidencial. Los detalles bancarios internos se omiten intencionalmente." },
      stack: ["Node.js", "Express", "Playwright", "SQL", "Oracle"], links: [], evidence: false
    },
    {
      id: "mcp-automation-runner", number: "04", category: { en: "QA LAB COMPONENT", es: "COMPONENTE DE QA LAB" },
      title: { en: "Intelligent Test Automation Engine with AI & MCP", es: "Motor Inteligente de Automatización con IA y MCP" },
      card: { en: "An orchestration and execution component within the broader QA Lab platform.", es: "Componente de orquestación y ejecución dentro de la plataforma QA Lab." },
      summary: { en: "An execution engine that coordinates discovery, specification generation, Playwright runs, and test evidence.", es: "Motor de ejecución que coordina descubrimiento, generación de especificaciones, pruebas con Playwright y evidencia." },
      overview: { en: "MCP Automation Runner is an execution and orchestration component of the broader QA Lab platform, with a focused responsibility for automation jobs and their evidence.", es: "MCP Automation Runner es un componente de ejecución y orquestación de la plataforma QA Lab, enfocado en trabajos de automatización y su evidencia." },
      role: { en: "Worked on QA Lab’s orchestration component, connecting discovery, generated specifications, Playwright jobs, logs, and reviewable evidence.", es: "Trabajé en el componente de orquestación de QA Lab, que conecta descubrimiento, especificaciones generadas, trabajos de Playwright, registros y evidencia revisable." },
      architecture: { en: "MCP exposes and coordinates automation tasks for the broader QA Lab workflow. The runner owns job tracking and execution evidence; it is not a separate standalone platform.", es: "MCP expone y coordina tareas de automatización del flujo general de QA Lab. El motor gestiona trabajos y evidencia de ejecución; no es una plataforma independiente." },
      problem: { en: "Automation workflows need a consistent bridge between discovered behavior, generated specifications, execution jobs, and reviewable results.", es: "Los flujos de automatización necesitan conectar de forma consistente el comportamiento descubierto, las especificaciones generadas, los trabajos de ejecución y los resultados revisables." },
      solution: { en: "The runner coordinates discovery workflows, specification generation, Playwright execution, job tracking, logs, and evidence within the QA Lab ecosystem.", es: "El motor coordina flujos de descubrimiento, generación de especificaciones, ejecución de Playwright, seguimiento de trabajos, registros y evidencia dentro del ecosistema QA Lab." },
      capabilities: {
        en: ["Automation orchestration", "Discovery workflows", "Specification generation", "Playwright execution", "Job tracking and execution logging", "Automation evidence"],
        es: ["Orquestación de automatización", "Flujos de descubrimiento", "Generación de especificaciones", "Ejecución de Playwright", "Seguimiento de trabajos y registros", "Evidencia de automatización"]
      },
      value: { en: "Separating orchestration and execution responsibilities makes automation runs easier to track and connect to the wider QA workflow.", es: "Separar las responsabilidades de orquestación y ejecución facilita el seguimiento de las pruebas y su conexión con el flujo QA general." },
      context: { en: "This is a distinct component within QA Lab, not a separate standalone platform.", es: "Es un componente diferenciado de QA Lab, no una plataforma independiente." },
      stack: ["TypeScript", "Node.js", "Playwright", "MCP", "AI integrations"], links: [], evidence: false
    },
    {
      id: "inventory-management", number: "05", category: { en: "DESKTOP APPLICATION", es: "APLICACIÓN DE ESCRITORIO" },
      title: { en: "Desktop Inventory Management Application", es: "Aplicación de Escritorio para Gestión de Inventario" },
      card: { en: "A Java desktop application for recording toner receipts, deliveries, and stock quantities.", es: "Aplicación de escritorio Java para registrar recepciones, entregas y cantidades de tóner." },
      summary: { en: "A Java Swing desktop tool for tracking toner models, inventory receipts, and deliveries in tabular records.", es: "Herramienta de escritorio Java Swing para registrar modelos de tóner, recepciones y entregas en tablas." },
      overview: { en: "A Java Swing desktop application for recording toner inventory movements and maintaining a clear view of available quantities.", es: "Aplicación de escritorio Java Swing para registrar movimientos de inventario de tóner y mantener una vista clara de las cantidades disponibles." },
      role: { en: "Built desktop workflows for toner receipts and deliveries, model selection, and a clear record of stock quantities.", es: "Desarrollé flujos de escritorio para recibir y entregar tóner, seleccionar modelos y mantener un registro claro de existencias." },
      architecture: { en: "A Java Swing desktop interface connects the toner receipt, delivery, and stock records to a MySQL data store.", es: "Una interfaz de escritorio Java Swing conecta los registros de recepción, entrega y existencias de tóner con una base de datos MySQL." },
      problem: { en: "Toner supplies require a straightforward record of received stock, deliveries, models, and current quantities.", es: "Los suministros de tóner requieren un registro sencillo de existencias recibidas, entregas, modelos y cantidades actuales." },
      solution: { en: "The desktop application provides receipt and delivery workflows, toner model selection, quantity tracking, and tabular records backed by MySQL.", es: "La aplicación de escritorio ofrece flujos de recepción y entrega, selección de modelos de tóner, seguimiento de cantidades y registros tabulares con MySQL." },
      capabilities: {
        en: ["Toner receipt workflows", "Toner delivery workflows", "Inventory quantity tracking", "Toner model selection", "Tabular stock records"],
        es: ["Flujos de recepción de tóner", "Flujos de entrega de tóner", "Seguimiento de cantidades", "Selección de modelos de tóner", "Registros tabulares de existencias"]
      },
      value: { en: "Keeps toner stock movements and quantities organized in a purpose-built desktop workflow.", es: "Organiza los movimientos y cantidades de tóner en un flujo de escritorio diseñado para esa tarea." },
      context: { en: "This is a toner inventory application and is separate from the vehicle inventory in LCA Auto Sale.", es: "Esta aplicación gestiona tóner y es independiente del inventario de vehículos de LCA Auto Sale." },
      stack: ["Java", "Java Swing", "MySQL"],
      links: [], evidence: false
    },
    {
      id: "carwash-management", number: "06", category: { en: "OPERATIONS & POINT OF SALE", es: "OPERACIONES Y PUNTO DE VENTA" },
      title: { en: "Car Wash Operations & Point of Sale System", es: "Sistema de Operaciones y Punto de Venta para Car Wash" },
      card: { en: "A car wash workflow for service orders, wash assignments, status tracking, and checkout.", es: "Flujo de car wash para órdenes de servicio, asignación de lavadores, seguimiento y cobro." },
      summary: { en: "A car wash operations system connecting service orders and their progress with an integrated point of sale for services and add-on products.", es: "Sistema de operaciones para car wash que conecta las órdenes y su progreso con un punto de venta integrado para servicios y productos adicionales." },
      overview: { en: "A web application for tracking a vehicle wash from intake through assignment, service progress, readiness, and customer checkout.", es: "Aplicación web para seguir el lavado de un vehículo desde su recepción hasta la asignación, el progreso del servicio, su preparación y el cobro al cliente." },
      role: { en: "Built the operational workflows for vehicle intake, service orders, washer assignments, state transitions, point-of-sale checkout, and payment records.", es: "Desarrollé los flujos operativos de recepción de vehículos, órdenes de servicio, asignación de lavadores, transiciones de estado, cobro en punto de venta y registro de pagos." },
      architecture: { en: "A React and Vite interface connects to an Express API that enforces order states, service price snapshots, and assignment history.", es: "Una interfaz con React y Vite se conecta a una API Express que aplica los estados de las órdenes, conserva los precios del servicio y mantiene el historial de asignaciones." },
      problem: { en: "Car wash teams need to know which vehicles are waiting, in service, ready, or delivered, while keeping the checkout amount and add-on sales connected to the order.", es: "El equipo necesita saber qué vehículos esperan, están en servicio, listos o entregados, y mantener el cobro y los productos adicionales vinculados a la orden." },
      solution: { en: "The system tracks a defined order lifecycle, assigns washers, and brings ready-to-charge service orders into a POS screen where staff can add products and record payments.", es: "El sistema sigue un ciclo de vida definido, asigna lavadores y presenta en caja las órdenes listas para cobrar, donde se pueden agregar productos y registrar pagos." },
      capabilities: {
        en: ["Vehicle and service order intake", "Washer assignment and history", "Order lifecycle tracking", "Ready-order checkout", "Add-on product sales", "Payment and ticket workflow"],
        es: ["Recepción de vehículos y órdenes de servicio", "Asignación e historial de lavadores", "Seguimiento del ciclo de vida de la orden", "Cobro de órdenes listas", "Venta de productos adicionales", "Flujo de pagos y tickets"]
      },
      value: { en: "Connects the service floor and checkout through one operational order, helping staff track work and charge for completed services consistently.", es: "Conecta el área de servicio y la caja mediante una sola orden operativa, facilitando el seguimiento del trabajo y el cobro consistente de los servicios completados." },
      context: { en: "The screenshot shows a user-provided application view with a sample opening cash amount. Customer and vehicle identifiers are not shown.", es: "La captura muestra una vista de la aplicación compartida por el usuario con un monto de apertura de caja de muestra. No aparecen datos de clientes ni placas." },
      stack: ["React", "Vite", "Express", "Node.js"], links: [],
      gallery: [{
        src: "../assets/images/projects/carwash-management/carwash-pos.png",
        width: 1311, height: 704,
        alt: { en: "Car wash point-of-sale screen with order search, optional products, payment entry, and an opening cash balance.", es: "Pantalla de punto de venta para car wash con búsqueda de órdenes, productos opcionales, registro de pagos y monto de apertura de caja." },
        caption: { en: "Car wash checkout: find a service order, add products, and record payment. The opening amount is sample data.", es: "Caja del car wash: buscar una orden de servicio, agregar productos y registrar el pago. El monto de apertura es un dato de muestra." }
      }],
      evidence: { en: "Original application screenshot supplied in the project conversation. The opening amount is identified as sample data.", es: "Captura original de la aplicación compartida en la conversación del proyecto. El monto de apertura se identifica como dato de muestra." }
    },
    {
      id: "punto-venta-rd", number: "07", category: { en: "RETAIL & POINT OF SALE", es: "VENTAS Y PUNTO DE VENTA" },
      title: { en: "POS RD — Point of Sale & Business Management", es: "POS RD — Punto de Venta y Gestión Comercial" },
      card: { en: "A Dominican Republic retail POS with product sales, inventory, cash management, and tax-document workflows.", es: "Punto de venta para comercios en República Dominicana con ventas, inventario, caja y flujos de documentos fiscales." },
      summary: { en: "A retail point of sale and business management application with product checkout, inventory, customers, cash operations, reporting, and DGII-oriented invoicing workflows.", es: "Aplicación de punto de venta y gestión comercial con cobro de productos, inventario, clientes, operaciones de caja, reportes y flujos de facturación orientados a la DGII." },
      overview: { en: "POS RD is a web-based sales and operations system designed around retail checkout and the day-to-day workflows of a Dominican business.", es: "POS RD es un sistema web de ventas y operaciones diseñado alrededor del cobro minorista y los flujos cotidianos de un comercio dominicano." },
      role: { en: "Built the retail checkout and supporting business workflows for products, customers, invoices, inventory, cash sessions, and operational reporting.", es: "Desarrollé el cobro minorista y los flujos comerciales asociados a productos, clientes, facturas, inventario, turnos de caja e informes operativos." },
      architecture: { en: "A React and TypeScript frontend connects to a NestJS API and PostgreSQL database, with JWT authentication and modular business services.", es: "Un frontend con React y TypeScript se conecta a una API NestJS y una base de datos PostgreSQL, con autenticación JWT y servicios comerciales modulares." },
      problem: { en: "Retail operations need one place to build a sale, manage stock and customer records, issue invoices, and review cash and business activity.", es: "Las operaciones minoristas necesitan un solo lugar para registrar ventas, administrar existencias y clientes, emitir facturas y revisar la caja y la actividad comercial." },
      solution: { en: "The application combines product search and cart checkout with inventory, customer, invoice, cash-session, reporting, and fiscal document workflows.", es: "La aplicación combina búsqueda de productos y cobro de carritos con flujos de inventario, clientes, facturas, turnos de caja, reportes y documentos fiscales." },
      capabilities: {
        en: ["Product search and retail checkout", "Inventory and stock movement management", "Customer and invoice workflows", "Cash register and shift management", "Sales and financial reporting", "DGII-oriented tax document workflows"],
        es: ["Búsqueda de productos y cobro minorista", "Gestión de inventario y movimientos de existencias", "Flujos de clientes y facturación", "Gestión de caja y turnos", "Reportes de ventas y finanzas", "Flujos de documentos fiscales orientados a la DGII"]
      },
      value: { en: "Brings the retail sale and its supporting stock, customer, cash, and reporting workflows into one application built for Dominican business operations.", es: "Reúne la venta minorista y sus flujos de inventario, clientes, caja y reportes en una aplicación pensada para las operaciones comerciales dominicanas." },
      context: { en: "The gallery uses product-checkout screenshots with sample products and a generic consumer account. Business finance figures and personal customer data are excluded.", es: "La galería usa capturas de cobro con productos de muestra y una cuenta genérica de consumidor. Se excluyen cifras financieras del negocio y datos personales de clientes." },
      stack: ["React", "TypeScript", "Vite", "NestJS", "PostgreSQL", "TypeORM"], links: [],
      gallery: [{
        src: "../assets/images/projects/punto-venta-rd/pos-checkout.png",
        width: 2554, height: 1306,
        alt: { en: "POS RD checkout with a sample product catalog, a consumer-final cart, and an order total.", es: "Pantalla de cobro de POS RD con catálogo de productos de muestra, carrito de consumidor final y total de la orden." },
        caption: { en: "Retail checkout with sample products and a generic consumer account.", es: "Cobro minorista con productos de muestra y una cuenta genérica de consumidor." }
      }],
      evidence: { en: "Original point-of-sale screenshot. Product data is from a demonstration catalog; financial dashboard figures are not included.", es: "Captura original del punto de venta. Los productos pertenecen a un catálogo de demostración; no se incluyen cifras del panel financiero." }
    }
  ];

  const names = {"lca-auto-sale":"LCA Auto Sale", "qa-lab":"QA Lab", "cierre-bancario":"Cierre Bancario QA", "mcp-automation-runner":"MCP Automation Runner", "inventory-management":"Inventory Management System", "carwash-management":"Car Wash Management", "punto-venta-rd":"POS RD"};
  const diagrams = {"qa-lab":["Projects / scenarios", "TypeScript · Node.js", "Playwright · Appium", "Jira · TestRail"],"cierre-bancario":["Node.js · Express", "Orchestration", "Browser automation", "SQL · execution status"],"mcp-automation-runner":["QA Lab platform", "MCP tasks", "Automation runner", "Jobs · evidence"],"inventory-management":["Java Swing", "Receipts · deliveries", "Stock records", "MySQL"]};
  projects.forEach(p => {p.title = {en:names[p.id],es:names[p.id]};if(!p.gallery?.length){p.gallery=[{src:`../assets/images/projects/${p.id}-architecture.svg`,width:1200,height:700,alt:{en:`${names[p.id]} architecture diagram`,es:`Diagrama de arquitectura de ${names[p.id]}`},caption:{en:"Architecture diagram · based on the documented implementation",es:"Diagrama de arquitectura · basado en la implementación documentada"}}];}});
  projects.find(p => p.id === "qa-lab").gallery = [{"src": "../assets/images/projects/qa-lab/01.png", "width": 1440, "height": 900, "alt": {"en": "QA Lab demo: Overview", "es": "QA Lab demostración: Panorama"}, "caption": {"en": "Demonstration environment · Overview. Sample projects and users.", "es": "Entorno de demostración · Panorama. Proyectos y usuarios de muestra."}}, {"src": "../assets/images/projects/qa-lab/02.png", "width": 1440, "height": 900, "alt": {"en": "QA Lab demo: Launch tests", "es": "QA Lab demostración: Lanzar pruebas"}, "caption": {"en": "Demonstration environment · Launch tests. Sample projects and users.", "es": "Entorno de demostración · Lanzar pruebas. Proyectos y usuarios de muestra."}}, {"src": "../assets/images/projects/qa-lab/03.png", "width": 1440, "height": 900, "alt": {"en": "QA Lab demo: Record workflows", "es": "QA Lab demostración: Grabación de recorridos"}, "caption": {"en": "Demonstration environment · Record workflows. Sample projects and users.", "es": "Entorno de demostración · Grabación de recorridos. Proyectos y usuarios de muestra."}}, {"src": "../assets/images/projects/qa-lab/04.png", "width": 1440, "height": 900, "alt": {"en": "QA Lab demo: Test design", "es": "QA Lab demostración: Diseño de pruebas"}, "caption": {"en": "Demonstration environment · Test design. Sample projects and users.", "es": "Entorno de demostración · Diseño de pruebas. Proyectos y usuarios de muestra."}}, {"src": "../assets/images/projects/qa-lab/05.png", "width": 1440, "height": 900, "alt": {"en": "QA Lab demo: Test planning", "es": "QA Lab demostración: Planificación de pruebas"}, "caption": {"en": "Demonstration environment · Test planning. Sample projects and users.", "es": "Entorno de demostración · Planificación de pruebas. Proyectos y usuarios de muestra."}}, {"src": "../assets/images/projects/qa-lab/06.png", "width": 1440, "height": 900, "alt": {"en": "QA Lab demo: Executions", "es": "QA Lab demostración: Ejecuciones"}, "caption": {"en": "Demonstration environment · Executions. Sample projects and users.", "es": "Entorno de demostración · Ejecuciones. Proyectos y usuarios de muestra."}}, {"src": "../assets/images/projects/qa-lab/07.png", "width": 1440, "height": 900, "alt": {"en": "QA Lab demo: Project configuration", "es": "QA Lab demostración: Configuración de proyectos"}, "caption": {"en": "Demonstration environment · Project configuration. Sample projects and users.", "es": "Entorno de demostración · Configuración de proyectos. Proyectos y usuarios de muestra."}}, {"src": "../assets/images/projects/qa-lab/08.png", "width": 1440, "height": 900, "alt": {"en": "QA Lab demo: Service catalog", "es": "QA Lab demostración: Catálogo de servicios"}, "caption": {"en": "Demonstration environment · Service catalog. Sample projects and users.", "es": "Entorno de demostración · Catálogo de servicios. Proyectos y usuarios de muestra."}}, {"src": "../assets/images/projects/qa-lab/09.png", "width": 1440, "height": 900, "alt": {"en": "QA Lab demo: Users and roles", "es": "QA Lab demostración: Usuarios y roles"}, "caption": {"en": "Demonstration environment · Users and roles. Sample projects and users.", "es": "Entorno de demostración · Usuarios y roles. Proyectos y usuarios de muestra."}}];
  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  function language() { return document.documentElement.lang === "es" ? "es" : "en"; }

  function renderCards() {
    document.querySelectorAll("[data-project-list]").forEach(list => {
    if (!list) return;
    const lang = language();
    const directory = list.classList.contains("directory-grid");
    list.replaceChildren();
    [...projects].filter(p => !list.dataset.projectGroup || (list.dataset.projectGroup === "automation" ? ["qa-lab","mcp-automation-runner","cierre-bancario"].includes(p.id) : !["qa-lab","mcp-automation-runner","cierre-bancario"].includes(p.id))).sort((a,b) => ["qa-lab","mcp-automation-runner","cierre-bancario","lca-auto-sale","punto-venta-rd","carwash-management","inventory-management"].indexOf(a.id)-["qa-lab","mcp-automation-runner","cierre-bancario","lca-auto-sale","punto-venta-rd","carwash-management","inventory-management"].indexOf(b.id)).forEach((project, index) => {
      const link = node("a", "project-card");
      link.href = directory ? `${project.id}.html` : `projects/${project.id}.html`;
      link.setAttribute("aria-label", `${project.title[lang]} — ${project.card[lang]}`);
      const top = node("div", "project-card-top");
      top.append(node("span", "project-kind", project.category[lang]));
      const title = node("h3", "", project.title[lang]);
      const description = node("p", "", project.card[lang]);
      const stack = node("div", "project-stack");
      project.stack.slice(0, 4).forEach((item) => stack.append(node("span", "", item)));
      if (project.gallery?.[0]) {
        const thumbnail = document.createElement("img");
        thumbnail.className = "project-card-image";
        thumbnail.src = directory ? project.gallery[0].src : project.gallery[0].src.replace(/^\.\.\//, "");
        thumbnail.alt = project.gallery[0].alt[lang];
        thumbnail.loading = "lazy";
        thumbnail.decoding = "async";
        link.append(thumbnail);
      }
      link.append(top, title, description, stack, node("span", "case-link", lang === "es" ? "Ver caso de estudio ↗" : "View case study ↗"));
      if(project.id === "cierre-bancario") list.append(node("h3", "secondary-projects",lang === "es" ? "Automatización de procesos empresariales" : "Business Process Automation"));
      if(project.id === "qa-lab") link.classList.add("flagship-card");
      list.append(link);
    });
    if (!directory) {
      const oldLink = list.parentElement.querySelector(":scope > .projects-all");
      if (oldLink) oldLink.remove();
      const all = node("a", "projects-all", window.portfolioCopy[lang]["projects.all"]);
      all.href = "projects/index.html";
      list.insertAdjacentElement("afterend", all);
    }
    });
  }

  function appendSection(parent, heading, description, items) {
    const section = node("section", "detail-section");
    section.append(node("h2", "", heading), node("p", "", description));
    if (items) {
      const list = node("ul", "capability-list");
      items.forEach((item) => list.append(node("li", "", item)));
      section.append(list);
    }
    parent.append(section);
  }

  function renderDetail() {
    const root = document.querySelector("[data-project-detail]");
    if (!root) return;
    const project = projects.find((item) => item.id === root.dataset.project);
    if (!project) return;
    const lang = language();
    const labels = window.portfolioCopy[lang];
    document.title = `${project.title[lang]} | Roque Adame — ${window.portfolioCopy[lang]["identity"]}`;
    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (description) description.content = project.summary[lang];
    if (ogTitle) ogTitle.content = document.title;
    if (ogDescription) ogDescription.content = project.summary[lang];
    root.replaceChildren();
    const hero = node("header", "project-hero");
    const inner = node("div", "container");
    const breadcrumb = node("p", "breadcrumb");
    const home = node("a", "", lang === "es" ? "Inicio" : "Home");
    home.href = "../index.html";
    breadcrumb.append(home, document.createTextNode(" / "), document.createTextNode(lang === "es" ? "Proyectos" : "Projects"));
    const eyebrow = node("p", "eyebrow eyebrow-blue", `${project.number} / ${project.category[lang]}`);
    const title = node("h1", "project-heading", project.title[lang]);
    const summary = node("p", "project-summary", project.summary[lang]);
    const meta = node("div", "project-meta");
    project.stack.slice(0, 4).forEach((item) => meta.append(node("span", "", item)));
    inner.append(breadcrumb, eyebrow, title, summary, meta);
    if(project.id === "qa-lab") {inner.append(node("p","demo-disclaimer",lang === "es" ? "Las capturas muestran un entorno de demostración: organización, grabación, diseño, planificación y resultados. Los servicios e integraciones dependen de la configuración y validación de cada proyecto; estas imágenes no acreditan una ejecución móvil o integración externa en producción." : "Screenshots show a demonstration environment: organization, recording, design, planning and results. Services and integrations depend on project configuration and validation; these images do not establish a production mobile run or external integration."));const flow=node("p","qa-flow",lang === "es" ? "Plataforma: proyectos y escenarios. Ejecución: MCP Automation Runner coordina tareas y evidencia con Playwright y Appium. Integraciones: Jira y TestRail." : "Platform: projects and scenarios. Execution: MCP Automation Runner coordinates tasks and evidence with Playwright and Appium. Integrations: Jira and TestRail."); inner.append(flow);}
    hero.append(inner);

    const content = node("section", "project-detail");
    if (project.demoNotice) {
      const notice = node("p", "container demo-disclaimer", project.demoNotice[lang]);
      notice.setAttribute("role", "note");
      content.append(notice);
    }
    if (project.gallery?.length) {
      let slide = 0;
      const gallery = node("figure", "container project-gallery");
      const open = node("button", "gallery-open");
      open.type = "button";
      open.setAttribute("aria-label", labels["gallery.enlarge"]);
      const preview = document.createElement("img");
      preview.width = 1440;
      preview.height = 900;
      preview.loading = "lazy";
      preview.decoding = "async";
      const caption = node("figcaption", "");
      const dialog = node("dialog", "lightbox-dialog");
      dialog.setAttribute("aria-label", labels["gallery.dialog"]);
      const toolbar = node("div", "lightbox-toolbar");
      const position = node("p", "");
      position.setAttribute("aria-live", "polite");
      const controls = node("div", "lightbox-controls");
      const previous = node("button", "lightbox-control", labels["gallery.previous"]);
      const close = node("button", "lightbox-control", labels["gallery.close"]);
      const next = node("button", "lightbox-control", labels["gallery.next"]);
      previous.type = close.type = next.type = "button";
      const large = document.createElement("img");
      large.className = "lightbox-image";
      large.width = 1440;
      large.height = 900;
      large.decoding = "async";
      const largeCaption = node("p", "lightbox-caption");
      function showSlide(index) {
        slide = (index + project.gallery.length) % project.gallery.length;
        const item = project.gallery[slide];
        preview.src = large.src = item.src;
        preview.width = large.width = item.width || 1440;
        preview.height = large.height = item.height || 900;
        preview.alt = large.alt = item.alt[lang];
        caption.textContent = item.caption[lang];
        largeCaption.textContent = item.caption[lang];
        position.textContent = `${slide + 1} / ${project.gallery.length}`;
        previous.disabled = next.disabled = project.gallery.length < 2;
      }
      showSlide(0);
      open.append(preview);
      open.addEventListener("click", () => { dialog.showModal(); close.focus(); });
      previous.addEventListener("click", () => showSlide(slide - 1));
      next.addEventListener("click", () => showSlide(slide + 1));
      close.addEventListener("click", () => dialog.close());
      dialog.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft" && project.gallery.length > 1) { event.preventDefault(); showSlide(slide - 1); }
        if (event.key === "ArrowRight" && project.gallery.length > 1) { event.preventDefault(); showSlide(slide + 1); }
      });
      controls.append(previous, close, next);
      toolbar.append(position, controls);
      dialog.append(toolbar, large, largeCaption);
      gallery.append(open, caption);
      content.append(gallery, dialog);
    }
    const layout = node("div", "container detail-grid");
    const main = node("div", "detail-main");
    appendSection(main, labels["project.overview"], project.overview[lang]);
    const role = node("p", "role-summary");
    role.append(node("strong", "", labels["project.role"]), document.createTextNode(project.role[lang]));
    main.append(role);
    appendSection(main, labels["project.problem"], project.problem[lang]);
    appendSection(main, labels["project.solution"], project.solution[lang]);
    appendSection(main, labels["project.capabilities"], "", project.capabilities[lang]);
    appendSection(main, labels["project.value"], project.value[lang]);
    const back = node("a", "project-back", labels["project.back"]);
    back.href = "index.html";
    main.append(back);

    const side = node("aside", "detail-sidebars");
    const stackBox = node("section", "detail-sidebar");
    stackBox.append(node("h2", "", labels["project.architecture"]));
    stackBox.append(node("p", "architecture-copy", project.architecture[lang]));
    const stack = node("div", "detail-stack");
    project.stack.forEach((item) => stack.append(node("span", "", item)));
    stackBox.append(stack);
    const contextBox = node("section", "detail-sidebar");
    contextBox.append(node("h2", "", labels["project.context"]), node("p", "", project.context[lang]));
    const evidenceBox = node("section", "detail-sidebar");
    evidenceBox.append(node("h2", "", labels["project.evidence"]));
    evidenceBox.append(node("p", "evidence-note", project.evidence ? project.evidence[lang] : labels["project.evidenceUnavailable"]));
    const linkBox = node("section", "detail-sidebar");
    linkBox.append(node("h2", "", labels["project.links"]));
    if (project.links.length) {
      project.links.forEach((item) => {
        const link = node("a", "detail-link", item.label === "demo" ? labels["project.demo"] : labels["project.repository"]);
        link.href = item.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        linkBox.append(link);
      });
    } else {
      linkBox.append(node("p", "evidence-note", lang === "es" ? "No hay un enlace público autorizado para este proyecto." : "No public project link is authorized for this work."));
    }
    side.append(stackBox, contextBox, evidenceBox, linkBox);
    layout.append(main, side);
    content.append(layout);
    root.append(hero, content);
  }

  function render() { renderCards(); renderDetail(); }
  document.addEventListener("DOMContentLoaded", render);
  document.addEventListener("portfolio:language", render);
  window.portfolioProjects = projects;
})();
