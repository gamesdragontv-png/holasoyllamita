/* =========================================================
   CONECTA EMPLEO — LÓGICA DEL PROTOTIPO ACADÉMICO
   Sin datos personales reales. Asistente IA simulado con reglas locales.
   ========================================================= */

const SEGMENTS = {
  estudiante: {
    badge: "Modo activo: Estudiantes y recién egresados",
    title: "Encuentra tu primera oportunidad, fortalece tu perfil y no pierdas fechas clave",
    desc: "Interfaz priorizada con filtros por carrera y nivel inicial, cursos de refuerzo y recordatorios de cierre de convocatorias.",
    ctaLabel: "Ver vacantes Prácticas / Junior",
    ctaAction: () => {
      switchSection("empleos");
      document.getElementById("filter-level").value = "Prácticas";
      renderJobs();
      showToast("Filtro aplicado: vacantes de Prácticas y nivel inicial.");
    },
    persona: {
      nombre: "Mateo R. (Perfil ficticio)",
      rol: "Estudiante de últimos ciclos — Ingeniería de Sistemas",
      objetivo: "Conseguir prácticas preprofesionales y completar certificación en SQL.",
      habilidades: ["Trabajo en equipo", "SQL básico", "Comunicación", "HTML/CSS"]
    }
  },
  profesional: {
    badge: "Modo activo: Profesionales con experiencia",
    title: "Compara ofertas con claridad y controla el estado de tus postulaciones",
    desc: "Prioriza el comparador de funciones, modalidad y beneficios, seguimiento por etapas y recomendaciones ajustables.",
    ctaLabel: "Ir a mi seguimiento de postulaciones",
    ctaAction: () => {
      switchSection("perfil");
      showToast("Mostrando el estado actualizado de tus postulaciones.");
    },
    persona: {
      nombre: "Valeria M. (Perfil ficticio)",
      rol: "Analista de Operaciones — 4 años de experiencia",
      objetivo: "Dar el salto a un rol Semi-Senior/Senior en modalidad híbrida o remota.",
      habilidades: ["Gestión de proyectos", "Análisis de datos", "Liderazgo", "Excel avanzado"]
    }
  },
  cambio: {
    badge: "Modo activo: Personas en cambio de sector laboral",
    title: "Convierte tus habilidades transferibles en un nuevo camino profesional",
    desc: "Destaca la búsqueda por habilidades transferibles, el evaluador de brechas y rutas de aprendizaje paso a paso.",
    ctaLabel: "Abrir evaluador de brechas",
    ctaAction: () => {
      switchSection("formacion");
      showToast("Evaluador de brechas listo para planificar tu transición.");
    },
    persona: {
      nombre: "Carlos T. (Perfil ficticio)",
      rol: "Ex-coordinador comercial en transición hacia Tecnología / UX",
      objetivo: "Identificar brechas técnicas y certificar habilidades para postular a un nuevo sector.",
      habilidades: ["Comunicación", "Resolución de problemas", "Gestión de clientes", "Análisis de procesos"]
    }
  }
};

const TRANSFERABLE_SKILLS = [
  "Comunicación",
  "Gestión de proyectos",
  "Análisis de datos",
  "Resolución de problemas",
  "Liderazgo",
  "Trabajo en equipo"
];

const JOBS = [
  {
    id: "job-1",
    title: "Practicante de Desarrollo Frontend",
    company: "NubeAndina Tech (Ficticia)",
    area: "Tecnología",
    level: "Prácticas",
    modality: "Híbrido",
    deadline: "2026-12-22",
    salary: "Subvención formativa + mentoría",
    functions: "Maquetación accesible en HTML/CSS, soporte en componentes reutilizables y pruebas de interfaz.",
    benefits: "Horario flexible por estudios, mentoría semanal, acceso a certificaciones.",
    requirements: "Estudiante de 7.º ciclo+, HTML/CSS, Git básico, ganas de aprender.",
    skills: ["Trabajo en equipo", "Resolución de problemas", "Comunicación"]
  },
  {
    id: "job-2",
    title: "Analista de Datos Junior",
    company: "DataSalud Colectiva (Ficticia)",
    area: "Tecnología",
    level: "Junior",
    modality: "Remoto",
    deadline: "2026-12-19",
    salary: "Competitivo según banda Junior",
    functions: "Limpieza de bases de datos, tableros de indicadores y reportes claros para equipos no técnicos.",
    benefits: "100% remoto, bono de capacitación anual, días libres por bienestar.",
    requirements: "SQL intermedio, visualización de datos, pensamiento analítico.",
    skills: ["Análisis de datos", "Comunicación", "Resolución de problemas"]
  },
  {
    id: "job-3",
    title: "Especialista en Diseño UX/UI",
    company: "BancaClara Digital (Ficticia)",
    area: "Diseño",
    level: "Semi-Senior",
    modality: "Híbrido",
    deadline: "2026-12-28",
    salary: "Banda Semi-Senior + bono anual",
    functions: "Investigación con usuarios, arquitectura de información, prototipado accesible y pruebas de usabilidad.",
    benefits: "Seguro complementario, presupuesto para conferencias, modalidad 2x3.",
    requirements: "2+ años en UX, Figma, criterios WCAG AA, portafolio documentado.",
    skills: ["Comunicación", "Resolución de problemas", "Trabajo en equipo"]
  },
  {
    id: "job-4",
    title: "Coordinador de Proyectos Digitales",
    company: "ImpulsaLogística (Ficticia)",
    area: "Gestión",
    level: "Semi-Senior",
    modality: "Remoto",
    deadline: "2026-12-24",
    salary: "Banda Semi-Senior",
    functions: "Planificación de cronogramas, gestión de riesgos, facilitación de equipos multidisciplinarios.",
    benefits: "Trabajo remoto flexible, capacitación en metodologías ágiles, seguro de salud.",
    requirements: "Experiencia liderando equipos o procesos, comunicación efectiva, Scrum básico.",
    skills: ["Gestión de proyectos", "Liderazgo", "Comunicación"]
  },
  {
    id: "job-5",
    title: "Líder de Operaciones y Mejora Continua",
    company: "RedVerde Servicios (Ficticia)",
    area: "Negocios",
    level: "Senior",
    modality: "Presencial",
    deadline: "2026-12-30",
    salary: "Banda Senior + incentivos",
    functions: "Optimización de procesos operativos, dirección de KPIs y desarrollo de talento interno.",
    benefits: "Plan de carrera directivo, seguro familiar, capacitación ejecutiva.",
    requirements: "5+ años en operaciones, liderazgo de equipos, analítica de procesos.",
    skills: ["Liderazgo", "Gestión de proyectos", "Análisis de datos"]
  },
  {
    id: "job-6",
    title: "Asistente de Investigación de Usuarios (Transición)",
    company: "Estudio CivicLab (Ficticia)",
    area: "Diseño",
    level: "Junior",
    modality: "Remoto",
    deadline: "2026-12-21",
    salary: "Banda Junior + plan de formación",
    functions: "Entrevistas a usuarios, síntesis de hallazgos y apoyo en pruebas de accesibilidad.",
    benefits: "Abierto a perfiles de otras carreras, mentoría en UX, horario flexible.",
    requirements: "Escucha activa, redacción clara, interés en investigación aplicada.",
    skills: ["Comunicación", "Resolución de problemas", "Trabajo en equipo"]
  }
];

const COURSES = [
  {
    id: "course-1",
    title: "Fundamentos de SQL y Análisis de Datos",
    provider: "Academia Abierta Conecta",
    duration: "4 semanas (asíncrono)",
    level: "Inicial",
    area: "Tecnología",
    skillsCovered: ["SQL", "Análisis de datos"]
  },
  {
    id: "course-2",
    title: "Diseño UX/UI Inclusivo y Accesibilidad WCAG",
    provider: "Laboratorio de Diseño Digital",
    duration: "5 semanas",
    level: "Inicial / Intermedio",
    area: "Diseño",
    skillsCovered: ["Prototipado en Figma", "Accesibilidad WCAG", "Investigación UX"]
  },
  {
    id: "course-3",
    title: "Gestión Ágil de Proyectos para Nuevos Sectores",
    provider: "Escuela de Gestión Moderna",
    duration: "3 semanas",
    level: "Transición",
    area: "Gestión",
    skillsCovered: ["Scrum / Kanban", "Gestión de proyectos", "Métricas de producto"]
  },
  {
    id: "course-4",
    title: "Visualización de Datos con Power BI / Tableros",
    provider: "Centro de Analítica Aplicada",
    duration: "4 semanas",
    level: "Intermedio",
    area: "Tecnología",
    skillsCovered: ["Dashboards BI", "Análisis de datos"]
  }
];

const CERTIFICATIONS = [
  {
    id: "cert-1",
    title: "Certificación en Accesibilidad Web (Nivel Base)",
    issuer: "Consorcio Académico Digital (Ficticio)",
    examDate: "2027-01-15",
    modality: "En línea supervisada",
    requirements: "Evaluación práctica de 60 min sobre contraste, teclado y semántica."
  },
  {
    id: "cert-2",
    title: "Certificación en Analítica y SQL Aplicado",
    issuer: "Instituto de Datos Abiertos (Ficticio)",
    examDate: "2027-01-22",
    modality: "En línea",
    requirements: "Resolución de 3 casos prácticos con consultas y métricas."
  },
  {
    id: "cert-3",
    title: "Certificación en Facilitación Ágil y Transición Digital",
    issuer: "Red de Gestión Colaborativa (Ficticia)",
    examDate: "2027-01-28",
    modality: "Híbrida / En línea",
    requirements: "Cuestionario teórico y presentación de un plan de mejora."
  }
];

const MENTORS = [
  {
    id: "ment-1",
    name: "Ing. Lucía P. (Ficticia)",
    role: "Tech Lead Frontend — 8 años exp.",
    focus: "Revisión de portafolio para estudiantes y primeras entrevistas técnicas.",
    nextSlot: "2026-12-17 • 18:00"
  },
  {
    id: "ment-2",
    name: "Mg. Diego S. (Ficticio)",
    role: "Product Manager — Transición desde Finanzas",
    focus: "Cómo reconvertir experiencia previa en habilidades transferibles para tecnología.",
    nextSlot: "2026-12-18 • 19:00"
  },
  {
    id: "ment-3",
    name: "Lic. Andrea V. (Ficticia)",
    role: "Especialista en Talento y Negociación",
    focus: "Comparación de ofertas laborales, beneficios y preparación de entrevistas.",
    nextSlot: "2026-12-20 • 11:00"
  }
];

const TARGET_ROLES = {
  "Analista de Datos Jr": {
    required: ["Análisis de datos", "Comunicación", "SQL", "Dashboards BI", "Resolución de problemas"],
    recommendedCourses: ["course-1", "course-4"]
  },
  "Diseñador UX/UI Jr": {
    required: ["Comunicación", "Resolución de problemas", "Prototipado en Figma", "Accesibilidad WCAG", "Investigación UX"],
    recommendedCourses: ["course-2"]
  },
  "Coordinador Ágil de Proyectos": {
    required: ["Gestión de proyectos", "Comunicación", "Liderazgo", "Scrum / Kanban", "Métricas de producto"],
    recommendedCourses: ["course-3"]
  }
};

// Estado de la aplicación
const state = {
  segment: "estudiante",
  section: "empleos",
  selectedTransferable: new Set(),
  compareIds: [],
  dismissedAiIds: new Set(),
  aiPrefs: {
    modality: "Todas",
    area: "Todas",
    priority: "compatibilidad"
  },
  applications: [
    { id: "job-2", title: "Analista de Datos Junior", company: "DataSalud Colectiva (Ficticia)", date: "2026-12-05", stage: 2 },
    { id: "job-4", title: "Coordinador de Proyectos Digitales", company: "ImpulsaLogística (Ficticia)", date: "2026-12-08", stage: 1 }
  ],
  reminders: [
    { id: "rem-init-1", label: "Cierre: Practicante de Desarrollo Frontend", date: "2026-12-22" }
  ],
  enrollments: [
    { id: "course-1", type: "Curso", title: "Fundamentos de SQL y Análisis de Datos" }
  ],
  gapCheckedSkills: new Set(["Comunicación", "Resolución de problemas"])
};

let pendingModalAction = null;

// =========================================================
// INICIALIZACIÓN
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initSegmentSwitcher();
  initAccessibilityControls();
  initFilters();
  initAiControls();
  initGapEvaluator();
  initModal();

  renderAll();
});

function renderAll() {
  renderSegmentBanner();
  renderAiRecommendations();
  renderJobs();
  renderCompareTable();
  renderCourses();
  renderCertifications();
  renderMentors();
  renderProfile();
}

// =========================================================
// NAVEGACIÓN Y SEGMENTOS
// =========================================================
function initNavigation() {
  const navButtons = document.querySelectorAll("[data-section]");
  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchSection(btn.dataset.section);
      closeMobileMenu();
    });
  });

  const brand = document.querySelector(".brand");
  brand.addEventListener("click", (e) => {
    e.preventDefault();
    switchSection("empleos");
  });

  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function closeMobileMenu() {
  const nav = document.getElementById("main-nav");
  const toggle = document.getElementById("menu-toggle");
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
}

function switchSection(sectionId) {
  state.section = sectionId;
  document.querySelectorAll(".app-section").forEach((sec) => {
    const active = sec.id === `section-${sectionId}`;
    sec.hidden = !active;
    sec.classList.toggle("is-active", active);
  });

  document.querySelectorAll(".nav-link[data-section]").forEach((btn) => {
    const active = btn.dataset.section === sectionId;
    btn.classList.toggle("is-active", active);
    if (active) {
      btn.setAttribute("aria-current", "page");
    } else {
      btn.removeAttribute("aria-current");
    }
  });

  document.getElementById("contenido-principal").focus({ preventScroll: true });
}

function initSegmentSwitcher() {
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.segment = btn.dataset.segment;
      document.querySelectorAll(".seg-btn").forEach((b) => {
        const active = b.dataset.segment === state.segment;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderSegmentBanner();
      renderAiRecommendations();
      renderProfile();
      showToast(`Experiencia adaptada para: ${SEGMENTS[state.segment].badge.replace("Modo activo: ", "")}`);
    });
  });
}

function renderSegmentBanner() {
  const seg = SEGMENTS[state.segment];
  document.getElementById("segment-badge").textContent = seg.badge;
  document.getElementById("segment-title").textContent = seg.title;
  document.getElementById("segment-desc").textContent = seg.desc;

  const cta = document.getElementById("btn-primary-cta");
  cta.textContent = seg.ctaLabel;
  cta.onclick = seg.ctaAction;
}

// =========================================================
// ACCESIBILIDAD
// =========================================================
function initAccessibilityControls() {
  const btnText = document.getElementById("btn-text-size");
  const btnContrast = document.getElementById("btn-contrast");

  btnText.addEventListener("click", () => {
    const enabled = document.body.classList.toggle("font-large");
    btnText.setAttribute("aria-pressed", String(enabled));
    showToast(enabled ? "Tamaño de texto ampliado activado." : "Tamaño de texto estándar restaurado.");
  });

  btnContrast.addEventListener("click", () => {
    const enabled = document.body.classList.toggle("high-contrast");
    btnContrast.setAttribute("aria-pressed", String(enabled));
    showToast(enabled ? "Modo alto contraste activado." : "Contraste estándar restaurado.");
  });
}

// =========================================================
// ASISTENTE DE IA TRANSPARENTE (HUMAN-AI INTERACTION)
// =========================================================
function initAiControls() {
  const panel = document.getElementById("ai-assistant-panel");
  const btnTogglePanel = document.getElementById("btn-toggle-ai-panel");
  const btnManual = document.getElementById("btn-ai-manual");
  const btnPrefs = document.getElementById("btn-ai-prefs");
  const prefsForm = document.getElementById("ai-prefs-form");
  const btnReset = document.getElementById("btn-reset-ai");

  function setAiVisibility(visible) {
    panel.hidden = !visible;
    btnTogglePanel.setAttribute("aria-expanded", String(visible));
    btnTogglePanel.textContent = visible ? "Ocultar asistente orientativo" : "Mostrar asistente orientativo";
  }

  btnTogglePanel.addEventListener("click", () => {
    setAiVisibility(panel.hidden);
  });

  btnManual.addEventListener("click", () => {
    setAiVisibility(false);
    switchSection("empleos");
    showToast("Modo manual activo. Puedes reactivar el asistente cuando quieras.");
  });

  btnPrefs.addEventListener("click", () => {
    const willShow = prefsForm.hidden;
    prefsForm.hidden = !willShow;
    btnPrefs.setAttribute("aria-expanded", String(willShow));
  });

  prefsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.aiPrefs.modality = document.getElementById("pref-modality").value;
    state.aiPrefs.area = document.getElementById("pref-area").value;
    state.aiPrefs.priority = document.getElementById("pref-priority").value;
    prefsForm.hidden = true;
    btnPrefs.setAttribute("aria-expanded", "false");
    renderAiRecommendations();
    showToast("Preferencias del asistente actualizadas.");
  });

  btnReset.addEventListener("click", () => {
    state.dismissedAiIds.clear();
    renderAiRecommendations();
    showToast("Sugerencias descartadas restauradas.");
  });
}

function getAiRecommendations() {
  let pool = [];

  if (state.segment === "estudiante") {
    pool = [
      {
        id: "ai-job-1",
        refId: "job-1",
        type: "Vacante",
        title: "Practicante de Desarrollo Frontend",
        area: "Tecnología",
        modality: "Híbrido",
        why: "Coincide con nivel Prácticas, formación en Tecnología y ofrece mentoría semanal (cierre: 22 dic)."
      },
      {
        id: "ai-course-1",
        refId: "course-1",
        type: "Curso",
        title: "Fundamentos de SQL y Análisis de Datos",
        area: "Tecnología",
        modality: "Remoto",
        why: "Fortalece un requisito frecuente en vacantes Junior de tu área."
      }
    ];
  } else if (state.segment === "profesional") {
    pool = [
      {
        id: "ai-job-3",
        refId: "job-3",
        type: "Vacante",
        title: "Especialista en Diseño UX/UI",
        area: "Diseño",
        modality: "Híbrido",
        why: "Acorde a experiencia Semi-Senior, beneficios detallados y alta claridad en requisitos."
      },
      {
        id: "ai-job-4",
        refId: "job-4",
        type: "Vacante",
        title: "Coordinador de Proyectos Digitales",
        area: "Gestión",
        modality: "Remoto",
        why: "Coincide con habilidades de gestión de proyectos y modalidad 100% remota."
      }
    ];
  } else {
    pool = [
      {
        id: "ai-job-6",
        refId: "job-6",
        type: "Vacante",
        title: "Asistente de Investigación de Usuarios (Transición)",
        area: "Diseño",
        modality: "Remoto",
        why: "Valora habilidades transferibles (comunicación y resolución de problemas) sin exigir experiencia previa en el rubro."
      },
      {
        id: "ai-course-3",
        refId: "course-3",
        type: "Curso",
        title: "Gestión Ágil de Proyectos para Nuevos Sectores",
        area: "Gestión",
        modality: "Remoto",
        why: "Cierra una brecha clave para pasar de áreas comerciales u operativas a equipos digitales."
      }
    ];
  }

  return pool.filter((item) => {
    if (state.dismissedAiIds.has(item.id)) return false;
    if (state.aiPrefs.modality !== "Todas" && item.modality !== state.aiPrefs.modality) return false;
    if (state.aiPrefs.area !== "Todas" && item.area !== state.aiPrefs.area) return false;
    return true;
  });
}

function renderAiRecommendations() {
  const container = document.getElementById("ai-recommendations-list");
  const items = getAiRecommendations();

  if (items.length === 0) {
    container.innerHTML = `
      <div class="ai-card">
        <p class="muted">No hay sugerencias activas con tus preferencias actuales o las has descartado todas.</p>
        <div class="ai-card__actions">
          <button type="button" class="btn btn--sm btn--secondary" onclick="resetAiState()">Restaurar sugerencias</button>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = items
    .map(
      (item) => `
      <article class="ai-card">
        <div>
          <span class="pill pill--neutral">${item.type} • ${item.modality}</span>
          <h3 style="margin: 0.4rem 0 0.2rem; font-size: 1rem; color: var(--navy-800);">${item.title}</h3>
        </div>
        <div class="ai-card__why">
          <strong>¿Por qué te sugerimos esto?</strong> ${item.why}
        </div>
        <div class="ai-card__actions">
          <button type="button" class="btn btn--sm btn--primary" onclick="acceptAiSuggestion('${item.id}', '${item.type}', '${item.refId}', '${item.title}')">
            Aceptar sugerencia
          </button>
          <button type="button" class="btn btn--sm btn--ghost" onclick="dismissAiSuggestion('${item.id}', '${item.title}')">
            Descartar
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

window.resetAiState = function () {
  state.dismissedAiIds.clear();
  state.aiPrefs = { modality: "Todas", area: "Todas", priority: "compatibilidad" };
  document.getElementById("pref-modality").value = "Todas";
  document.getElementById("pref-area").value = "Todas";
  renderAiRecommendations();
  showToast("Preferencias y sugerencias restauradas.");
};

window.acceptAiSuggestion = function (aiId, type, refId, title) {
  if (type === "Vacante") {
    const job = JOBS.find((j) => j.id === refId);
    if (job) requestApplyJob(job.id);
  } else {
    requestEnroll("Curso", refId, title);
  }
};

window.dismissAiSuggestion = function (aiId, title) {
  state.dismissedAiIds.add(aiId);
  renderAiRecommendations();
  showToast(`Sugerencia descartada: "${title}".`, () => {
    state.dismissedAiIds.delete(aiId);
    renderAiRecommendations();
    showToast("Sugerencia restaurada.");
  });
};

// =========================================================
// EMPLEOS, FILTROS Y COMPARADOR
// =========================================================
function initFilters() {
  const chipsContainer = document.getElementById("transferable-chips");
  chipsContainer.innerHTML = TRANSFERABLE_SKILLS.map(
    (skill) => `<button type="button" class="chip" data-skill="${skill}" aria-pressed="false">${skill}</button>`
  ).join("");

  chipsContainer.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const skill = chip.dataset.skill;
      if (state.selectedTransferable.has(skill)) {
        state.selectedTransferable.delete(skill);
        chip.setAttribute("aria-pressed", "false");
      } else {
        state.selectedTransferable.add(skill);
        chip.setAttribute("aria-pressed", "true");
      }
      renderJobs();
    });
  });

  ["filter-search", "filter-area", "filter-level", "filter-modality"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderJobs);
    document.getElementById(id).addEventListener("change", renderJobs);
  });

  document.getElementById("btn-clear-filters").addEventListener("click", () => {
    document.getElementById("job-filters-form").reset();
    state.selectedTransferable.clear();
    chipsContainer.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
    renderJobs();
    showToast("Filtros restablecidos.");
  });

  document.getElementById("btn-open-compare").addEventListener("click", () => {
    const sec = document.getElementById("compare-section");
    sec.hidden = false;
    sec.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("btn-clear-compare").addEventListener("click", () => {
    state.compareIds = [];
    renderJobs();
    renderCompareTable();
    showToast("Comparador limpiado.");
  });
}

function renderJobs() {
  const query = document.getElementById("filter-search").value.trim().toLowerCase();
  const area = document.getElementById("filter-area").value;
  const level = document.getElementById("filter-level").value;
  const modality = document.getElementById("filter-modality").value;

  const filtered = JOBS.filter((job) => {
    if (query && !`${job.title} ${job.company} ${job.requirements}`.toLowerCase().includes(query)) return false;
    if (area !== "Todas" && job.area !== area) return false;
    if (level !== "Todos" && job.level !== level) return false;
    if (modality !== "Todas" && job.modality !== modality) return false;
    if (state.selectedTransferable.size > 0) {
      const hasMatch = [...state.selectedTransferable].some((s) => job.skills.includes(s));
      if (!hasMatch) return false;
    }
    return true;
  });

  const grid = document.getElementById("jobs-grid");
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p>No encontramos vacantes con esa combinación de filtros. Prueba limpiar filtros o seleccionar otras habilidades transferibles.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((job) => {
      const isApplied = state.applications.some((a) => a.id === job.id);
      const isCompared = state.compareIds.includes(job.id);
      const hasReminder = state.reminders.some((r) => r.id === `rem-${job.id}`);

      return `
      <article class="item-card">
        <div class="item-card__top">
          <div>
            <h3>${job.title}</h3>
            <span class="muted">${job.company}</span>
          </div>
          <span class="pill pill--info">${job.modality}</span>
        </div>

        <div class="item-meta">
          <span class="pill pill--neutral">${job.area}</span>
          <span class="pill pill--neutral">${job.level}</span>
          <span class="pill pill--warning">Cierra: ${job.deadline}</span>
        </div>

        <p style="margin: 0; font-size: 0.9rem;">${job.functions}</p>

        <div class="item-meta">
          ${job.skills.map((s) => `<span class="pill pill--success">${s}</span>`).join("")}
        </div>

        <div class="item-card__actions">
          <button type="button" class="btn btn--sm ${isApplied ? "btn--secondary" : "btn--primary"}"
            onclick="requestApplyJob('${job.id}')" ${isApplied ? "disabled" : ""}>
            ${isApplied ? "Postulado ✓" : "Postular"}
          </button>
          <button type="button" class="btn btn--sm ${isCompared ? "btn--accent" : "btn--ghost"}"
            aria-pressed="${isCompared}" onclick="toggleCompare('${job.id}')">
            ${isCompared ? "En comparador ✓" : "Comparar"}
          </button>
          <button type="button" class="btn btn--sm btn--ghost"
            onclick="toggleReminder('rem-${job.id}', 'Cierre: ${job.title}', '${job.deadline}')">
            ${hasReminder ? "Recordatorio ✓" : "Recordar cierre"}
          </button>
        </div>
      </article>
    `;
    })
    .join("");
}

window.toggleCompare = function (jobId) {
  const idx = state.compareIds.indexOf(jobId);
  if (idx >= 0) {
    state.compareIds.splice(idx, 1);
    showToast("Vacante retirada del comparador.");
  } else {
    if (state.compareIds.length >= 3) {
      showToast("Puedes comparar hasta 3 vacantes a la vez. Retira una para agregar otra.");
      return;
    }
    state.compareIds.push(jobId);
    showToast("Vacante añadida al comparador.");
  }
  renderJobs();
  renderCompareTable();
};

function renderCompareTable() {
  const countEl = document.getElementById("compare-count");
  const openBtn = document.getElementById("btn-open-compare");
  const sec = document.getElementById("compare-section");

  countEl.textContent = state.compareIds.length;
  openBtn.disabled = state.compareIds.length < 2;

  if (state.compareIds.length === 0) {
    sec.hidden = true;
    return;
  }

  const selected = state.compareIds.map((id) => JOBS.find((j) => j.id === id)).filter(Boolean);
  document.getElementById("compare-thead").innerHTML = `
    <tr>
      <th>Criterio</th>
      ${selected.map((j) => `<th>${j.title}<br><small style="font-weight:400;">${j.company}</small></th>`).join("")}
    </tr>
  `;

  const rows = [
    ["Modalidad y nivel", (j) => `${j.modality} • ${j.level}`],
    ["Funciones principales", (j) => j.functions],
    ["Beneficios", (j) => j.benefits],
    ["Requisitos", (j) => j.requirements],
    ["Compensación", (j) => j.salary],
    ["Fecha de cierre", (j) => j.deadline]
  ];

  document.getElementById("compare-tbody").innerHTML = rows
    .map(
      ([label, getter]) => `
      <tr>
        <th scope="row">${label}</th>
        ${selected.map((j) => `<td>${getter(j)}</td>`).join("")}
      </tr>
    `
    )
    .join("");
}

// =========================================================
// FORMACIÓN Y EVALUADOR DE BRECHAS (SEGMENTO 3)
// =========================================================
function initGapEvaluator() {
  const select = document.getElementById("gap-target-role");
  select.innerHTML = Object.keys(TARGET_ROLES)
    .map((role) => `<option value="${role}">${role}</option>`)
    .join("");

  select.addEventListener("change", renderGapEvaluator);
  renderGapEvaluator();
}

function renderGapEvaluator() {
  const roleName = document.getElementById("gap-target-role").value;
  const roleData = TARGET_ROLES[roleName];
  const allSkills = [...new Set([...roleData.required, "Trabajo en equipo", "Liderazgo"])];

  const box = document.getElementById("gap-skills-checkboxes");
  box.innerHTML = allSkills
    .map((skill) => {
      const checked = state.gapCheckedSkills.has(skill) ? "checked" : "";
      return `
        <label class="check-item">
          <input type="checkbox" value="${skill}" ${checked} onchange="toggleGapSkill('${skill}', this.checked)" />
          <span>${skill}</span>
        </label>
      `;
    })
    .join("");

  const matched = roleData.required.filter((s) => state.gapCheckedSkills.has(s));
  const missing = roleData.required.filter((s) => !state.gapCheckedSkills.has(s));
  const percent = Math.round((matched.length / roleData.required.length) * 100);

  document.getElementById("gap-percent").textContent = `${percent}%`;
  document.getElementById("gap-progress-fill").style.width = `${percent}%`;
  document.getElementById("gap-progress-bar").setAttribute("aria-valuenow", String(percent));

  document.getElementById("gap-matched-list").innerHTML =
    matched.length > 0
      ? matched.map((s) => `<li class="pill pill--success">${s}</li>`).join("")
      : `<li class="muted">Aún no marcas habilidades requeridas.</li>`;

  document.getElementById("gap-missing-list").innerHTML =
    missing.length > 0
      ? missing.map((s) => `<li class="pill pill--warning">${s}</li>`).join("")
      : `<li class="pill pill--success">¡Cubres todos los requisitos base!</li>`;

  const suggested = roleData.recommendedCourses
    .map((id) => COURSES.find((c) => c.id === id))
    .filter(Boolean);

  document.getElementById("gap-suggested-courses").innerHTML = suggested
    .map(
      (c) => `
      <div class="mini-course">
        <div>
          <strong>${c.title}</strong><br />
          <small class="muted">${c.duration} • Cubre: ${c.skillsCovered.join(", ")}</small>
        </div>
        <button type="button" class="btn btn--sm btn--accent" onclick="requestEnroll('Curso', '${c.id}', '${c.title}')">
          Inscribirme
        </button>
      </div>
    `
    )
    .join("");
}

window.toggleGapSkill = function (skill, checked) {
  if (checked) state.gapCheckedSkills.add(skill);
  else state.gapCheckedSkills.delete(skill);
  renderGapEvaluator();
};

function renderCourses() {
  document.getElementById("courses-grid").innerHTML = COURSES.map(
    (c) => `
    <article class="item-card">
      <div class="item-card__top">
        <h3>${c.title}</h3>
        <span class="pill pill--info">${c.level}</span>
      </div>
      <div class="item-meta">
        <span>${c.provider}</span> • <span>${c.duration}</span>
      </div>
      <div class="item-meta">
        ${c.skillsCovered.map((s) => `<span class="pill pill--neutral">${s}</span>`).join("")}
      </div>
      <div class="item-card__actions">
        <button type="button" class="btn btn--sm btn--primary" onclick="requestEnroll('Curso', '${c.id}', '${c.title}')">
          Inscribirme al curso
        </button>
      </div>
    </article>
  `
  ).join("");
}

// =========================================================
// CERTIFICACIONES Y MENTORÍAS
// =========================================================
function renderCertifications() {
  document.getElementById("certs-grid").innerHTML = CERTIFICATIONS.map(
    (cert) => `
    <article class="item-card">
      <div class="item-card__top">
        <h3>${cert.title}</h3>
        <span class="pill pill--info">${cert.modality}</span>
      </div>
      <span class="muted">${cert.issuer}</span>
      <p style="margin:0; font-size:0.9rem;">${cert.requirements}</p>
      <div class="item-meta">
        <span class="pill pill--warning">Próxima evaluación: ${cert.examDate}</span>
      </div>
      <div class="item-card__actions">
        <button type="button" class="btn btn--sm btn--primary" onclick="requestEnroll('Certificación', '${cert.id}', '${cert.title}')">
          Reservar evaluación
        </button>
        <button type="button" class="btn btn--sm btn--ghost" onclick="toggleReminder('rem-${cert.id}', 'Evaluación: ${cert.title}', '${cert.examDate}')">
          Recordar fecha
        </button>
      </div>
    </article>
  `
  ).join("");
}

function renderMentors() {
  document.getElementById("mentors-grid").innerHTML = MENTORS.map(
    (m) => `
    <article class="item-card">
      <div class="item-card__top">
        <h3>${m.name}</h3>
        <span class="pill pill--success">Voluntario</span>
      </div>
      <span class="muted">${m.role}</span>
      <p style="margin:0; font-size:0.9rem;">${m.focus}</p>
      <div class="item-meta">
        <span class="pill pill--info">Próxima sesión: ${m.nextSlot}</span>
      </div>
      <div class="item-card__actions">
        <button type="button" class="btn btn--sm btn--primary" onclick="requestEnroll('Mentoría', '${m.id}', 'Sesión con ${m.name}')">
          Solicitar mentoría
        </button>
        <button type="button" class="btn btn--sm btn--ghost" onclick="toggleReminder('rem-${m.id}', 'Mentoría con ${m.name}', '${m.nextSlot}')">
          Agendar recordatorio
        </button>
      </div>
    </article>
  `
  ).join("");
}

// =========================================================
// PERFIL, SEGUIMIENTO Y RECORDATORIOS
// =========================================================
function renderProfile() {
  const p = SEGMENTS[state.segment].persona;
  document.getElementById("profile-persona-info").innerHTML = `
    <p><strong>${p.nombre}</strong></p>
    <p class="muted">${p.rol}</p>
    <p style="margin:0.5rem 0;"><strong>Objetivo:</strong> ${p.objetivo}</p>
    <div class="item-meta">
      ${p.habilidades.map((h) => `<span class="pill pill--info">${h}</span>`).join("")}
    </div>
  `;

  document.getElementById("nav-app-count").textContent = state.applications.length;

  // Recordatorios
  const remList = document.getElementById("reminders-list");
  if (state.reminders.length === 0) {
    remList.innerHTML = `<li class="muted">No tienes recordatorios activos. Puedes añadirlos desde Empleos, Certificaciones o Mentorías.</li>`;
  } else {
    remList.innerHTML = state.reminders
      .map(
        (r) => `
        <li>
          <div><strong>${r.label}</strong><br><small class="muted">Fecha: ${r.date}</small></div>
          <button type="button" class="btn btn--sm btn--ghost" onclick="removeReminder('${r.id}')">Quitar</button>
        </li>
      `
      )
      .join("");
  }

  // Seguimiento de postulaciones
  const stages = ["Postulado", "En revisión", "Entrevista", "Decisión"];
  const appList = document.getElementById("applications-list");
  if (state.applications.length === 0) {
    appList.innerHTML = `<p class="muted">Aún no tienes postulaciones activas.</p>`;
  } else {
    appList.innerHTML = state.applications
      .map(
        (app) => `
        <div class="app-tracker-card">
          <div class="app-tracker-top">
            <div>
              <strong>${app.title}</strong> — <span class="muted">${app.company}</span>
              <div class="muted" style="font-size:0.82rem;">Enviada el ${app.date}</div>
            </div>
            <button type="button" class="btn btn--sm btn--danger" onclick="requestWithdrawApplication('${app.id}', '${app.title}')">
              Retirar postulación
            </button>
          </div>
          <ol class="stepper" aria-label="Progreso de postulación">
            ${stages
              .map((label, i) => {
                const cls = i < app.stage ? "is-done" : i === app.stage ? "is-current" : "";
                return `<li class="${cls}">${i + 1}. ${label}</li>`;
              })
              .join("")}
          </ol>
        </div>
      `
      )
      .join("");
  }

  // Plan de formación
  const enrollList = document.getElementById("enrollments-list");
  if (state.enrollments.length === 0) {
    enrollList.innerHTML = `<li class="muted">Aún no te has inscrito en cursos, certificaciones o mentorías.</li>`;
  } else {
    enrollList.innerHTML = state.enrollments
      .map(
        (e) => `
        <li>
          <div><span class="pill pill--info">${e.type}</span> <strong>${e.title}</strong></div>
          <button type="button" class="btn btn--sm btn--ghost" onclick="cancelEnrollment('${e.id}')">Cancelar</button>
        </li>
      `
      )
      .join("");
  }
}

// =========================================================
// ACCIONES CON CONFIRMACIÓN Y RECUPERACIÓN (PREVENCIÓN DE ERRORES)
// =========================================================
window.requestApplyJob = function (jobId) {
  const job = JOBS.find((j) => j.id === jobId);
  if (!job) return;
  if (state.applications.some((a) => a.id === jobId)) {
    showToast("Ya te encuentras postulado a esta vacante.");
    return;
  }

  openConfirmModal({
    title: "Confirmar postulación",
    message: `¿Deseas enviar tu postulación a "${job.title}" en ${job.company}?`,
    note: "Verificación de control: podrás revisar el estado o retirar tu postulación en cualquier momento desde la pestaña Perfil.",
    onConfirm: () => {
      state.applications.unshift({
        id: job.id,
        title: job.title,
        company: job.company,
        date: "2026-12-11",
        stage: 0
      });
      renderJobs();
      renderProfile();
      showToast(`Postulación enviada a "${job.title}".`);
    }
  });
};

window.requestWithdrawApplication = function (jobId, title) {
  openConfirmModal({
    title: "Retirar postulación",
    message: `¿Seguro que deseas retirar tu postulación a "${title}"?`,
    note: "Esta acción te quita del proceso activo, pero podrás volver a postular antes de la fecha de cierre.",
    onConfirm: () => {
      const removed = state.applications.find((a) => a.id === jobId);
      state.applications = state.applications.filter((a) => a.id !== jobId);
      renderJobs();
      renderProfile();
      showToast(`Postulación retirada: "${title}".`, () => {
        if (removed) {
          state.applications.unshift(removed);
          renderJobs();
          renderProfile();
          showToast("Postulación restaurada.");
        }
      });
    }
  });
};

window.requestEnroll = function (type, id, title) {
  if (state.enrollments.some((e) => e.id === id)) {
    showToast(`Ya tienes registrado este elemento: "${title}".`);
    return;
  }

  openConfirmModal({
    title: `Confirmar inscripción (${type})`,
    message: `¿Deseas añadir "${title}" a tu Plan de Formación y Mentorías?`,
    note: "Podrás cancelar o reprogramar desde tu Perfil sin penalización.",
    onConfirm: () => {
      state.enrollments.push({ id, type, title });
      renderProfile();
      showToast(`${type} confirmado: "${title}".`);
    }
  });
};

window.cancelEnrollment = function (id) {
  const removed = state.enrollments.find((e) => e.id === id);
  state.enrollments = state.enrollments.filter((e) => e.id !== id);
  renderProfile();
  showToast(`Inscripción cancelada: "${removed?.title || ""}".`, () => {
    if (removed) {
      state.enrollments.push(removed);
      renderProfile();
      showToast("Inscripción restaurada.");
    }
  });
};

window.toggleReminder = function (id, label, date) {
  const exists = state.reminders.some((r) => r.id === id);
  if (exists) {
    removeReminder(id);
  } else {
    state.reminders.push({ id, label, date });
    renderJobs();
    renderProfile();
    showToast(`Recordatorio guardado para ${date}.`);
  }
};

window.removeReminder = function (id) {
  const removed = state.reminders.find((r) => r.id === id);
  state.reminders = state.reminders.filter((r) => r.id !== id);
  renderJobs();
  renderProfile();
  showToast("Recordatorio eliminado.", () => {
    if (removed) {
      state.reminders.push(removed);
      renderJobs();
      renderProfile();
      showToast("Recordatorio restaurado.");
    }
  });
};

// =========================================================
// MODAL REUTILIZABLE Y NOTIFICACIONES TOAST
// =========================================================
function initModal() {
  const modal = document.getElementById("confirm-modal");
  const btnCancel = document.getElementById("modal-cancel");
  const btnConfirm = document.getElementById("modal-confirm");

  btnCancel.addEventListener("click", closeConfirmModal);
  btnConfirm.addEventListener("click", () => {
    if (typeof pendingModalAction === "function") {
      pendingModalAction();
    }
    closeConfirmModal();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeConfirmModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeConfirmModal();
    }
  });
}

function openConfirmModal({ title, message, note, onConfirm }) {
  const modal = document.getElementById("confirm-modal");
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-message").textContent = message;

  const noteEl = document.getElementById("modal-note");
  if (note) {
    noteEl.textContent = note;
    noteEl.hidden = false;
  } else {
    noteEl.hidden = true;
  }

  pendingModalAction = onConfirm;
  modal.hidden = false;
  document.getElementById("modal-confirm").focus();
}

function closeConfirmModal() {
  document.getElementById("confirm-modal").hidden = true;
  pendingModalAction = null;
}

function showToast(message, undoCallback = null) {
  const region = document.getElementById("toast-region");
  const toast = document.createElement("div");
  toast.className = "toast";

  const span = document.createElement("span");
  span.textContent = message;
  toast.appendChild(span);

  if (typeof undoCallback === "function") {
    const undoBtn = document.createElement("button");
    undoBtn.type = "button";
    undoBtn.textContent = "Deshacer";
    undoBtn.addEventListener("click", () => {
      undoCallback();
      toast.remove();
    });
    toast.appendChild(undoBtn);
  }

  region.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 5500);
}