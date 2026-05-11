/* ==========================================================================
   DATOS Y CONFIGURACIÓN (Proyectos ficticios premium)
   ========================================================================== */
const proyectosData = [
    {
        id: 1, title: "Lumina: Branding Artesanal", category: "packaging",
        image: "img/portafolio/packaging_mockup_1778119458656.png", // Usando imagen existente
        descES: "Identidad visual y diseño de empaque para una línea premium de velas artesanales sustentables. Se buscó transmitir calma y pureza mediante minimalismo orgánico.",
        descEN: "Visual identity and packaging design for a premium line of sustainable artisan candles. We sought to convey calm and purity through organic minimalism.",
        processES: "Se inició con moodboards táctiles y tipografías serifa. Luego se pasó a modelado 3D de los envases para testear la incidencia de luz sobre las texturas.",
        processEN: "Started with tactile moodboards and serif typography. Then moved to 3D modeling of the containers to test light incidence on textures.",
        learningsES: "Aprendí a optimizar texturas de vidrio esmerilado en renderizado 3D y a equilibrar la jerarquía visual en espacios muy reducidos.",
        learningsEN: "Learned to optimize frosted glass textures in 3D rendering and to balance visual hierarchy in very small spaces.",
        tools: ["Illustrator", "Photoshop", "Blender"], academic: false, contextoES: "Proyecto Freelance - PYME local", contextoEN: "Freelance Project - Local SME"
    },
    {
        id: 2, title: "Zyon: Sci-Fi Character", category: "character",
        image: "img/portafolio/character_design_1778119474423.png", // Usando imagen existente
        descES: "Concept art y ficha técnica completa de un cazarrecompensas cibernético para un pitch de videojuego indie de ciencia ficción.",
        descEN: "Concept art and complete technical sheet of a cybernetic bounty hunter for an indie sci-fi video game pitch.",
        processES: "Desde la silueta inicial hasta los turnarounds (vistas). Se usó fotobashing para la armadura y pintura digital para los acabados de desgaste.",
        processEN: "From initial silhouette to turnarounds. Photobashing was used for the armor and digital painting for wear finishes.",
        learningsES: "Mejoré mi comprensión de anatomía bajo armaduras complejas y el diseño funcional de prótesis mecánicas.",
        learningsEN: "Improved my understanding of anatomy under complex armor and functional design of mechanical prosthetics.",
        tools: ["Procreate", "Photoshop", "ZBrush"], academic: true, contextoES: "Proyecto Académico - 6to Semestre", contextoEN: "Academic Project - 6th Semester"
    },
    {
        id: 3, title: "Revista Vértice", category: "editorial",
        image: "img/portafolio/editorial_mockup_1778119523180.png", // Usando imagen existente
        descES: "Diseño editorial y maquetación interactiva para una revista de arte contemporáneo con enfoque multiplataforma (Impreso + Tablet).",
        descEN: "Editorial design and interactive layout for a contemporary art magazine with a multi-platform focus (Print + Tablet).",
        processES: "Creación de retículas dinámicas basadas en la proporción áurea. Implementación de estilos GREP para automatizar la corrección tipográfica.",
        processEN: "Creation of dynamic grids based on the golden ratio. Implementation of GREP styles to automate typographic correction.",
        learningsES: "Dominio avanzado de InDesign y la exportación ePub interactiva, integrando microanimaciones en la lectura.",
        learningsEN: "Advanced mastery of InDesign and interactive ePub export, integrating micro-animations into the reading experience.",
        tools: ["InDesign", "Illustrator", "After Effects"], academic: true, contextoES: "Trabajo de Grado", contextoEN: "Degree Project"
    },
    {
        id: 4, title: "Echoes: Experiencia Multimedia", category: "packaging",
        image: "img/portafolio/packaging_mockup_1778119458656.png", // Placeholder reutilizado
        descES: "Diseño de interfaz y packaging de edición de coleccionista para una experiencia narrativa de audio inmersivo.",
        descEN: "Interface design and collector's edition packaging for an immersive audio narrative experience.",
        processES: "Diseño UX/UI del reproductor y creación del empaque físico que contiene el código de acceso y arte coleccionable.",
        processEN: "UX/UI design of the player and creation of the physical packaging containing the access code and collectible art.",
        learningsES: "Integración coherente entre diseño digital (UI) y físico (Print/Packaging) manteniendo el mismo lenguaje visual.",
        learningsEN: "Coherent integration between digital (UI) and physical (Print/Packaging) design maintaining the same visual language.",
        tools: ["Figma", "Illustrator"], academic: false, contextoES: "Concurso de Diseño Indepeniente", contextoEN: "Independent Design Contest"
    }
];

const categorias = [
    { id: 'all', nameES: 'Todos', nameEN: 'All' },
    { id: 'packaging', nameES: 'Etiquetas', nameEN: 'Packaging' },
    { id: 'character', nameES: 'Character Design', nameEN: 'Character Design' },
    { id: 'editorial', nameES: 'Editorial', nameEN: 'Editorial Design' }
];

/* ==========================================================================
   INTERNACIONALIZACIÓN (i18n)
   ========================================================================== */
const traducciones = {
    es: {
        nav_home: "Inicio", nav_services: "Servicios", nav_projects: "Proyectos", nav_contact: "Contacto",
        filter_title: "Filtrar por:", hero_subtitle: "Ilustración y diseño multimedia", hero_slogan: "Ideas que comunican y conectan",
        btn_projects: "Ver proyectos", btn_contact_me: "Hablemos", services_title: "Servicios",
        srv_1_title: "Etiquetas y Packaging", srv_1_desc: "Diseño de empaques atractivos que destacan en el mercado.",
        srv_2_title: "Character Design", srv_2_desc: "Fichas de personaje completas para animación y videojuegos.",
        srv_3_title: "Diseño Editorial", srv_3_desc: "Maquetación profesional multiplataforma.",
        projects_title: "Proyectos", contact_title: "Hablemos", contact_location: "Ubicación",
        btn_cv: "Descargar CV", form_name: "Nombre completo", form_message: "Mensaje", btn_send: "Enviar mensaje",
        msg_success: "¡Mensaje enviado con éxito!", err_name: "Por favor, ingresa tu nombre.", err_email: "Ingresa un email válido.",
        err_msg: "El mensaje debe tener mínimo 10 caracteres.", footer_rights: "Todos los derechos reservados.",
        modal_process: "Proceso creativo", modal_tools: "Herramientas", modal_context: "Contexto", modal_learnings: "Aprendizajes clave", 
        overlay_txt: "Ver proceso detallado"
    },
    en: {
        nav_home: "Home", nav_services: "Services", nav_projects: "Projects", nav_contact: "Contact",
        filter_title: "Filter by:", hero_subtitle: "Illustration and multimedia design", hero_slogan: "Ideas that communicate and connect",
        btn_projects: "View projects", btn_contact_me: "Let's talk", services_title: "Services",
        srv_1_title: "Labels & Packaging", srv_1_desc: "Attractive packaging design that stands out in the market.",
        srv_2_title: "Character Design", srv_2_desc: "Complete character sheets for animation and video games.",
        srv_3_title: "Editorial Design", srv_3_desc: "Professional multi-platform layout.",
        projects_title: "Projects", contact_title: "Let's talk", contact_location: "Location",
        btn_cv: "Download CV", form_name: "Full name", form_message: "Message", btn_send: "Send message",
        msg_success: "Message sent successfully!", err_name: "Please enter your name.", err_email: "Enter a valid email.",
        err_msg: "Message must be at least 10 characters.", footer_rights: "All rights reserved.",
        modal_process: "Creative process", modal_tools: "Tools used", modal_context: "Context", modal_learnings: "Key learnings",
        overlay_txt: "View detailed process"
    }
};

let idiomaActual = 'es';

function cambiarIdioma() {
    idiomaActual = idiomaActual === 'es' ? 'en' : 'es';
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (traducciones[idiomaActual][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = traducciones[idiomaActual][key];
            else {
                const icon = el.querySelector('i');
                if (icon) el.innerHTML = `${icon.outerHTML} ${traducciones[idiomaActual][key]}`;
                else el.textContent = traducciones[idiomaActual][key];
            }
        }
    });

    document.querySelector('.lang-text').textContent = idiomaActual === 'es' ? 'EN' : 'ES';
    renderFiltros();
    renderProyectos(document.querySelector('.filter-btn.active')?.dataset.filter || 'all');
}
document.getElementById('langToggle').addEventListener('click', cambiarIdioma);

/* ==========================================================================
   TEMA OSCURO/CLARO DINÁMICO
   ========================================================================== */
const themeToggleBtn = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const themeIcon = themeToggleBtn.querySelector('i');

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    themeIcon.className = savedTheme === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
} else if (prefersDark) {
    htmlElement.setAttribute('data-theme', 'dark');
    themeIcon.className = 'bx bx-sun';
}

themeToggleBtn.addEventListener('click', () => {
    const newTheme = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeIcon.className = newTheme === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
});

/* ==========================================================================
   FILTROS Y RENDERIZADO DE PROYECTOS
   ========================================================================== */
function renderFiltros() {
    const desktopFilters = document.getElementById('desktopFilters');
    const sidebarFilters = document.getElementById('sidebarFilters');
    const titleFilter = sidebarFilters.querySelector('h3');
    
    desktopFilters.innerHTML = '';
    sidebarFilters.innerHTML = '';
    sidebarFilters.appendChild(titleFilter);

    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';

    categorias.forEach(cat => {
        const name = idiomaActual === 'es' ? cat.nameES : cat.nameEN;
        
        const btnD = document.createElement('button');
        btnD.className = `filter-btn ${cat.id === activeFilter ? 'active' : ''}`;
        btnD.dataset.filter = cat.id; btnD.textContent = name;
        btnD.onclick = () => aplicarFiltro(cat.id);
        desktopFilters.appendChild(btnD);

        const btnM = document.createElement('button');
        btnM.className = `filter-btn-mobile ${cat.id === activeFilter ? 'active' : ''}`;
        btnM.dataset.filter = cat.id; btnM.textContent = name;
        btnM.onclick = () => { aplicarFiltro(cat.id); cerrarSidebar(); };
        sidebarFilters.appendChild(btnM);
    });
}

function aplicarFiltro(id) {
    document.querySelectorAll('.filter-btn, .filter-btn-mobile').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === id);
    });
    
    // Animación suave al filtrar
    const grid = document.getElementById('projectsGrid');
    grid.style.opacity = '0';
    setTimeout(() => {
        renderProyectos(id);
        grid.style.opacity = '1';
    }, 300);
}

function renderProyectos(filtro = 'all') {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = '';
    const filtrados = filtro === 'all' ? proyectosData : proyectosData.filter(p => p.category === filtro);

    filtrados.forEach(p => {
        const catName = categorias.find(c => c.id === p.category)[idiomaActual === 'es' ? 'nameES' : 'nameEN'];
        const overlayTxt = traducciones[idiomaActual].overlay_txt;
        
        const card = document.createElement('article');
        card.className = 'project-card';
        card.onclick = () => abrirModal(p.id);
        
        card.innerHTML = `
            <div class="project-img-wrapper">
                <span class="project-category">${catName}</span>
                <div class="project-overlay"><span>${overlayTxt}</span></div>
                <img src="${p.image}" alt="${p.title}" class="project-img" loading="lazy">
            </div>
            <div class="project-info">
                <h3 class="project-title">${p.title}</h3>
            </div>
        `;
        grid.appendChild(card);
    });
    grid.style.transition = 'opacity 0.4s ease';
}

/* ==========================================================================
   MODAL ACCESIBLE (ESTILO PREMIUM MAXIMALISTA)
   ========================================================================== */
const modal = document.getElementById('projectModal');

function abrirModal(id) {
    const p = proyectosData.find(x => x.id === id);
    if (!p) return;
    
    const catName = categorias.find(c => c.id === p.category)[idiomaActual === 'es' ? 'nameES' : 'nameEN'];
    const contexto = idiomaActual === 'es' ? p.contextoES : p.contextoEN;
    const desc = idiomaActual === 'es' ? p.descES : p.descEN;
    const process = idiomaActual === 'es' ? p.processES : p.processEN;
    const learnings = idiomaActual === 'es' ? p.learningsES : p.learningsEN;
    const t = traducciones[idiomaActual];
    
    const badgeAcademico = p.academic 
        ? `<span class="meta-item"><i class='bx bx-book-reader'></i> ${contexto}</span>` 
        : `<span class="meta-item"><i class='bx bx-briefcase'></i> ${contexto}</span>`;
    
    document.getElementById('modalBody').innerHTML = `
        <img src="${p.image}" class="modal-hero" alt="Mockup de ${p.title}">
        <div class="modal-details">
            <h2 class="modal-title" id="modalTitle">${p.title}</h2>
            <div class="modal-meta">
                <span class="meta-item"><i class='bx bx-category'></i> ${catName}</span>
                ${badgeAcademico}
            </div>
            <div class="modal-grid">
                <div class="modal-column-main">
                    <div class="modal-section">
                        <h3><i class='bx bx-info-circle'></i> Sobre el proyecto</h3>
                        <p>${desc}</p>
                    </div>
                    <div class="modal-section">
                        <h3><i class='bx bx-paint'></i> ${t.modal_process}</h3>
                        <p>${process}</p>
                    </div>
                    <div class="modal-section">
                        <h3><i class='bx bx-bulb'></i> ${t.modal_learnings}</h3>
                        <p>${learnings}</p>
                    </div>
                </div>
                <div class="modal-column-side">
                    <div class="modal-section">
                        <h3><i class='bx bx-wrench'></i> ${t.modal_tools}</h3>
                        <div>${p.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join('')}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    modal.showModal();
    document.body.style.overflow = 'hidden';
}

function cerrarModal() { 
    modal.close(); 
    document.body.style.overflow = ''; 
}

document.getElementById('closeModalBtn').addEventListener('click', cerrarModal);

modal.addEventListener('click', e => {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) cerrarModal();
});
modal.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarModal(); });

/* ==========================================================================
   NAVEGACIÓN FIJA Y SCROLL SUAVE
   ========================================================================== */
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function cerrarSidebar() { 
    sidebar.classList.remove('open'); 
    overlay.classList.remove('active'); 
    document.body.style.overflow = ''; 
}

document.getElementById('menuBtn').onclick = () => { 
    sidebar.classList.add('open'); 
    overlay.classList.add('active'); 
    document.body.style.overflow = 'hidden'; 
};

document.getElementById('closeSidebarBtn').onclick = cerrarSidebar;
overlay.onclick = cerrarSidebar;

window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
    
    let current = '';
    document.querySelectorAll('section').forEach(s => { 
        if (window.scrollY >= s.offsetTop - 200) current = s.getAttribute('id'); 
    });
    
    document.querySelectorAll('.nav-link, .sidebar-link').forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
});

// Actividad 3: Desplazamiento suave (smooth scroll) con JS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
            
            // Si es un enlace del sidebar, cierra el menú hamburguesa
            if (this.classList.contains('sidebar-link')) {
                cerrarSidebar();
            }
        }
    });
});

/* ==========================================================================
   FORMULARIO: VALIDACIÓN VISUAL
   ========================================================================== */
const form = document.getElementById('contactForm');
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.onsubmit = e => {
    e.preventDefault();
    let valido = true;
    const iName = document.getElementById('name');
    const iEmail = document.getElementById('email');
    const iMsg = document.getElementById('message');
    
    if(!iName.value.trim()) { iName.parentElement.classList.add('error'); valido = false; }
    if(!regexEmail.test(iEmail.value.trim())) { iEmail.parentElement.classList.add('error'); valido = false; }
    if(iMsg.value.trim().length < 10) { iMsg.parentElement.classList.add('error'); valido = false; }
    
    if(valido) {
        form.reset();
        const successMsg = document.getElementById('successMsg');
        successMsg.classList.add('show');
        setTimeout(() => successMsg.classList.remove('show'), 5000);
    }
};

['name', 'email', 'message'].forEach(id => {
    document.getElementById(id).addEventListener('input', function() { 
        this.parentElement.classList.remove('error'); 
    });
});

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    renderFiltros(); 
    renderProyectos();
});
