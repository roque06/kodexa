(function () {
  const projects = [
    {
      id: "lca-auto-sale", number: "01", category: { en: "WEB APPLICATION", es: "APLICACIÓN WEB" },
      title: { en: "Bilingual Car Dealership Website & Admin Dashboard", es: "Sitio Bilingüe de Concesionario y Panel Administrativo" },
      card: { en: "A bilingual vehicle catalog and administrative experience for a car dealership.", es: "Catálogo de vehículos bilingüe y experiencia administrativa para un concesionario." },
      summary: { en: "A bilingual dealership application that brings vehicle discovery, inventory administration, and customer inquiries together.", es: "Una aplicación bilingüe que reúne la búsqueda de vehículos, la administración del inventario y las consultas de clientes." },
      overview: { en: "LCA Auto Sale is a bilingual dealership website built around a public vehicle catalog and an administrative inventory workflow.", es: "LCA Auto Sale es un sitio bilingüe para concesionarios, construido alrededor de un catálogo público y un flujo administrativo de inventario." },
      problem: { en: "Dealership information needs to be easy to browse in two languages while inventory and vehicle photos remain manageable for the business.", es: "La información del concesionario debe ser fácil de consultar en dos idiomas y permitir que el negocio gestione vehículos y fotografías." },
      solution: { en: "The application pairs searchable vehicle listings and detail pages with authenticated inventory tools, image management, and a customer inquiry path.", es: "La aplicación combina listados de vehículos con búsqueda y páginas de detalle, herramientas de inventario con autenticación, gestión de imágenes y un canal de consultas." },
      capabilities: {
        en: ["English and Spanish vehicle catalog", "Vehicle detail pages and inquiry workflow", "Inventory administration and photo management", "Administrative authentication and roles", "Database access policies", "Playwright test coverage"],
        es: ["Catálogo de vehículos en inglés y español", "Páginas de detalle y flujo de consultas", "Administración del inventario y gestión de fotografías", "Autenticación y roles administrativos", "Políticas de acceso a la base de datos", "Pruebas con Playwright"]
      },
      value: { en: "A single application supports customer discovery in both languages while giving administrators a controlled way to maintain vehicle listings and photos.", es: "Una sola aplicación facilita la búsqueda para clientes en ambos idiomas y ofrece a los administradores una forma controlada de mantener vehículos y fotografías." },
      context: { en: "Public demonstration data is labeled as sample inventory and does not represent real offers.", es: "Los datos de demostración públicos se identifican como inventario de muestra y no representan ofertas reales." },
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Playwright", "Vercel"],
      links: [{ label: "demo", href: "https://lca-auto-sale.vercel.app/en" }],
      image: {
        src: "../assets/images/projects/lca-auto-sale/lca-auto-sale-home.jpg",
        alt: { en: "LCA Auto Sale bilingual public homepage with vehicle search. The page identifies vehicle listings as sample data.", es: "Página pública bilingüe de LCA Auto Sale con búsqueda de vehículos. El sitio identifica los listados como datos de muestra." },
        caption: { en: "Public demonstration. Vehicle listings are explicitly labeled as sample data.", es: "Demostración pública. Los listados de vehículos se identifican como datos de muestra." }
      },
      evidence: { en: "Original screenshot captured from the public demonstration. Vehicle listings are labeled as sample data.", es: "Captura original de la demostración pública. Los listados de vehículos se identifican como datos de muestra." }
    },
    {
      id: "qa-lab", number: "02", category: { en: "QUALITY ENGINEERING", es: "INGENIERÍA DE CALIDAD" },
      title: { en: "AI-Powered Web & Mobile Test Automation Platform", es: "Plataforma de Automatización de Pruebas Web y Móviles con IA" },
      card: { en: "A multiproject QA platform for preparing, running, and promoting automated tests.", es: "Plataforma QA multiproyecto para preparar, ejecutar y promover pruebas automatizadas." },
      summary: { en: "A multiproject QA environment connecting scenario preparation, browser and mobile execution, and structured evidence.", es: "Entorno QA multiproyecto que conecta preparación de escenarios, ejecución web y móvil y evidencia estructurada." },
      overview: { en: "QA Lab is a multiproject test automation platform for organizing scenarios and coordinating web and mobile test execution.", es: "QA Lab es una plataforma multiproyecto de automatización de pruebas para organizar escenarios y coordinar ejecuciones web y móviles." },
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
      problem: { en: "Toner supplies require a straightforward record of received stock, deliveries, models, and current quantities.", es: "Los suministros de tóner requieren un registro sencillo de existencias recibidas, entregas, modelos y cantidades actuales." },
      solution: { en: "The desktop application provides receipt and delivery workflows, toner model selection, quantity tracking, and tabular records backed by MySQL.", es: "La aplicación de escritorio ofrece flujos de recepción y entrega, selección de modelos de tóner, seguimiento de cantidades y registros tabulares con MySQL." },
      capabilities: {
        en: ["Toner receipt workflows", "Toner delivery workflows", "Inventory quantity tracking", "Toner model selection", "Tabular stock records"],
        es: ["Flujos de recepción de tóner", "Flujos de entrega de tóner", "Seguimiento de cantidades", "Selección de modelos de tóner", "Registros tabulares de existencias"]
      },
      value: { en: "Keeps toner stock movements and quantities organized in a purpose-built desktop workflow.", es: "Organiza los movimientos y cantidades de tóner en un flujo de escritorio diseñado para esa tarea." },
      context: { en: "This is a toner inventory application and is separate from the vehicle inventory in LCA Auto Sale.", es: "Esta aplicación gestiona tóner y es independiente del inventario de vehículos de LCA Auto Sale." },
      stack: ["Java", "Java Swing", "MySQL"],
      links: [{ label: "repository", href: "https://github.com/roque06/inventario" }], evidence: false
    }
  ];

  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  function language() { return document.documentElement.lang === "es" ? "es" : "en"; }

  function renderCards() {
    const list = document.querySelector("[data-project-list]");
    if (!list) return;
    const lang = language();
    const directory = list.classList.contains("directory-grid");
    list.replaceChildren();
    projects.forEach((project) => {
      const link = node("a", "project-card");
      link.href = directory ? `${project.id}.html` : `projects/${project.id}.html`;
      link.setAttribute("aria-label", `${project.title[lang]} — ${project.card[lang]}`);
      const top = node("div", "project-card-top");
      top.append(node("span", "project-kind", `${project.number} / ${project.category[lang]}`), node("span", "project-arrow", "↗"));
      const title = node("h3", "", project.title[lang]);
      const description = node("p", "", project.card[lang]);
      const stack = node("div", "project-stack");
      project.stack.slice(0, 4).forEach((item) => stack.append(node("span", "", item)));
      link.append(top, title, description, stack);
      list.append(link);
    });
    if (!directory) {
      const oldLink = list.parentElement.querySelector(":scope > .projects-all");
      if (oldLink) oldLink.remove();
      const all = node("a", "projects-all", window.portfolioCopy[lang]["projects.all"]);
      all.href = "projects/index.html";
      all.append(node("span", "", "↗"));
      list.insertAdjacentElement("afterend", all);
    }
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
    document.title = `${project.title[lang]} | Roque Adame`;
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
    hero.append(inner);

    const content = node("section", "project-detail");
    if (project.image) {
      const figure = node("figure", "container project-image");
      const image = document.createElement("img");
      image.src = project.image.src;
      image.alt = project.image.alt[lang];
      image.width = 1440;
      image.height = 900;
      image.loading = "lazy";
      image.decoding = "async";
      figure.append(image, node("figcaption", "", project.image.caption[lang]));
      content.append(figure);
    }
    const layout = node("div", "container detail-grid");
    const main = node("div", "detail-main");
    appendSection(main, labels["project.overview"], project.overview[lang]);
    appendSection(main, labels["project.problem"], project.problem[lang]);
    appendSection(main, labels["project.solution"], project.solution[lang]);
    appendSection(main, labels["project.capabilities"], "", project.capabilities[lang]);
    appendSection(main, labels["project.value"], project.value[lang]);
    const back = node("a", "project-back", `← ${labels["project.back"]}`);
    back.href = "index.html";
    main.append(back);

    const side = node("aside", "detail-sidebars");
    const stackBox = node("section", "detail-sidebar");
    stackBox.append(node("h2", "", labels["project.architecture"]));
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
        link.append(node("span", "", "↗"));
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
