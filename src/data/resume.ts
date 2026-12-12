// Content sourced literally from CV_JuanPabloKuri_ES.pdf and
// CV_JuanPabloKuri_EN.pdf (master CVs, August 2026). Do not paraphrase or
// translate between languages here — each language block is copied from its
// own PDF.

export interface OtherProject {
    title: string;
    body: string;
}

export interface Experience {
    title: string;
    company: string;
    meta: string;
    bullets: string[];
}

export interface SkillCategory {
    title: string;
    description: string;
}

export interface ResumeContent {
    lang: "es" | "en";
    name: string;
    role: string;
    location: string;
    phone: string;
    email: string;
    linkedin: string;
    linkedinHref: string;
    github: string;
    githubHref: string;
    site: string;
    siteHref: string;
    nav: {
        experience: string;
        projects: string;
        education: string;
        contact: string;
        portfolio: string;
    };
    headings: {
        summary: string;
        experience: string;
        otherProjects: string;
        skills: string;
        softSkills: string;
        education: string;
        certifications: string;
        contact: string;
        emailLabel: string;
        locationLabel: string;
        downloadPdf: string;
    };
    summary: string;
    experience: Experience[];
    otherProjects: OtherProject[];
    skills: SkillCategory[];
    softSkills: SkillCategory[];
    education: {
        title: string;
        institution: string;
        dates: string;
        details: string;
    };
    certifications: {
        technicalLabel: string;
        technical: string;
        crossFunctionalLabel: string;
        crossFunctional: string;
        languagesLabel: string;
        languages: string;
    };
    pdfHref: string;
    metaTitle: string;
    metaDescription: string;
}

export const resume: Record<"es" | "en", ResumeContent> = {
    es: {
        lang: "es",
        name: "Juan Pablo Kuri Ricárdez",
        role: "Ingeniería de Software, 7.º semestre · En busca de prácticas profesionales",
        location: "Orizaba, Veracruz, México",
        phone: "938 120 6950",
        email: "juankupa11@gmail.com",
        linkedin: "linkedin.com/in/juankuri",
        linkedinHref: "https://linkedin.com/in/juankuri",
        github: "github.com/juankuri",
        githubHref: "https://github.com/juankuri",
        site: "juankuri.pages.dev",
        siteHref: "https://juankuri.pages.dev",
        nav: {
            experience: "Experiencia",
            projects: "Proyectos",
            education: "Formación",
            contact: "Contacto",
            portfolio: "Portafolio",
        },
        headings: {
            summary: "Perfil",
            experience: "Experiencia",
            otherProjects: "Otros proyectos",
            skills: "Habilidades",
            softSkills: "Habilidades blandas",
            education: "Formación",
            certifications: "Certificaciones e idiomas",
            contact: "Contacto",
            emailLabel: "Email",
            locationLabel: "Ubicación",
            downloadPdf: "Descargar PDF",
        },
        summary:
            "Estudiante de Ingeniería de Software en la Universidad Veracruzana, con promedio de 9.6/10 y enfoque en desarrollo Full-Stack. Experiencia asumiendo responsabilidad técnica en productos de software reales, desde el análisis de necesidades y diseño de soluciones hasta su implementación y puesta en operación. Soy una persona dispuesta a aprender y comprometida con asumir nuevos retos. Disponible para realizar prácticas profesionales.",
        experience: [
            {
                title: "Desarrollador de Software Externo — SIGH (Sistema Integral de Gestión de Horarios)",
                company: "GECOSOFT S.A. DE C.V.",
                meta: "Nov 2025 – Dic 2026",
                bullets: [
                    "Asumí la responsabilidad integral del desarrollo durante un año, desde el análisis de requerimientos hasta su implementación y puesta en operación.",
                    "Participé en el diseño y evolución de la arquitectura, equilibrando las necesidades de los stakeholders, los requerimientos técnicos y las restricciones presupuestarias.",
                    "Coordiné al equipo de desarrollo y supervisé la ejecución técnica, manteniendo la coherencia de la implementación y el avance del proyecto.",
                    "Desarrollé 19 casos de uso distribuidos en cinco módulos, atendiendo los procesos contemplados en el alcance del sistema.",
                ],
            },
            {
                title: "Desarrollador web — DuoLab",
                company: "Proyecto Independiente",
                meta: "Jun 2026 – Dic 2026",
                bullets: [
                    "Construí y desplegué el sitio web público de un laboratorio con Astro y Cloudflare, logrando una puntuación Lighthouse de 95.",
                    "Implementé el módulo de resultados y su backend con una API REST de 20 endpoints usando Hono y servicios de Cloudflare, integrando persistencia y almacenamiento para digitalizar el flujo de gestión de resultados.",
                    "Diseñé un flujo de publicación y distribución de resultados que redujo la dependencia del envío manual por WhatsApp y de la disponibilidad de una sola persona.",
                    "Implementé controles de seguridad para proteger información sensible, incluyendo autenticación interna, permisos por rol, tokens con expiración, cifrado en tránsito y prevención de filtraciones en URLs y registros.",
                ],
            },
            {
                title: "Redactor Técnico — VitalDM",
                company: "Universidad Veracruzana",
                meta: "Feb 2026 – Ago 2026",
                bullets: [
                    "Redacté dos manuales de usuario para pacientes y médicos, documentando los flujos de las aplicaciones móvil y web del sistema.",
                ],
            },
        ],
        otherProjects: [
            {
                title: "Sistema de seguimiento de empleados en tiempo real (académico en equipo, 2025).",
                body: "Diseñé el modelo entidad-relación y relacional, desarrollé la API REST con NestJS, TypeScript y PostgreSQL, y elaboré la documentación técnica y de arquitectura.",
            },
            {
                title: "Simulador de cajero automático con chat de soporte en LAN (académico en equipo, 2025).",
                body: "Implementé la comunicación cliente-servidor con sockets TCP en Java y el manejo de conexiones concurrentes.",
            },
            {
                title: "Clasificadores de texto y de tamizaje clínico (académicos, 2025, Python y scikit-learn).",
                body: "Clasificador de spam comparando Naive Bayes, regresión logística, Linear SVC y Random Forest. Clasificador AQ-10 en el que prioricé Recall sobre Precision por el costo clínico de un falso negativo, con balanceo de clases y ajuste de umbral.",
            },
            {
                title: "Manuales de usuario de un sistema de monitoreo de diabetes (2026).",
                body: "Redacté dos manuales diferenciados por audiencia, uno para pacientes en aplicación móvil y otro para médicos en plataforma web, revisados con los interesados del proyecto.",
            },
        ],
        skills: [
            { title: "Análisis y requisitos", description: "Entrevistas con stakeholders, SRS, casos de uso, historias de usuario, definición de alcance." },
            { title: "Backend", description: "Java (Spring Boot), TypeScript (NestJS), APIs REST, JWT." },
            { title: "Bases de datos", description: "PostgreSQL, SQL, modelado entidad-relación y relacional, migraciones con Flyway." },
            { title: "Arquitectura y modelado", description: "Modelo C4, PlantUML, draw.io." },
            { title: "Herramientas y entorno", description: "Git y GitHub, Linux, Cloudflare Pages." },
            { title: "Nivel básico", description: "Python con scikit-learn, Astro, React y Vite." },
        ],
        softSkills: [
            {
                title: "Comunicación clara",
                description: "Mantengo informados a clientes e interesados con actualizaciones constantes, desde las entrevistas de requisitos hasta las revisiones de cada iteración.",
            },
            {
                title: "Resolución de conflictos",
                description: "Escucho las necesidades de cada interesado antes de proponer una solución, y negocio un alcance que funcione para todos.",
            },
            {
                title: "Adaptabilidad",
                description: "Aprendo rápido nuevas herramientas y lenguajes cuando el proyecto lo exige, desde backends en Java hasta clasificadores en Python.",
            },
        ],
        education: {
            title: "Ingeniería de Software, Universidad Veracruzana",
            institution: "Facultad de Negocios y Tecnologías, Campus Ixtaczoquitlán, Veracruz.",
            dates: "Ago 2023 – Dic 2027",
            details: "7.º semestre, promedio 9.2. Servicio social en curso; prácticas profesionales a partir de agosto de 2027.",
        },
        certifications: {
            technicalLabel: "Técnicas",
            technical: "Código Facilito · Curso Profesional de Docker, Introducción a DevOps, Ciclo de vida del desarrollo de software. Kaggle (2025) · Introduction to Python, Introduction to Machine Learning. Cisco Networking Academy (2025) · Endpoint Security, Digital Safety and Security Awareness.",
            crossFunctionalLabel: "Habilidades transversales",
            crossFunctional: "IE University · Customer Centricity and Customer Experience. Santander Open Academy · Strategic Thinking & Strategic Mindset.",
            languagesLabel: "Idiomas",
            languages: "Español nativo. Inglés: lectura y redacción técnica fluidas, conversación funcional.",
        },
        pdfHref: "/CV_JuanPabloKuri_ES.pdf",
        metaTitle: "Juan Pablo Kuri Ricárdez — CV",
        metaDescription:
            "Estudiante de Ingeniería de Software, 7.º semestre. Desarrollo solo, de los requisitos al código, el sistema de horarios de la Coordinación Académica de mi facultad: autenticación, siete catálogos y armado de horarios para dos roles, con Java, Spring Boot y PostgreSQL.",
    },
    en: {
        lang: "en",
        name: "Juan Pablo Kuri Ricárdez",
        role: "Software Engineering student, 4th year · Seeking internship",
        location: "Orizaba, Veracruz, Mexico",
        phone: "+52 938 120 6950",
        email: "juankupa11@gmail.com",
        linkedin: "linkedin.com/in/juankuri",
        linkedinHref: "https://linkedin.com/in/juankuri",
        github: "github.com/juankuri",
        githubHref: "https://github.com/juankuri",
        site: "juankuri.pages.dev",
        siteHref: "https://juankuri.pages.dev",
        nav: {
            experience: "Experience",
            projects: "Projects",
            education: "Education",
            contact: "Contact",
            portfolio: "Portfolio",
        },
        headings: {
            summary: "Summary",
            experience: "Experience",
            otherProjects: "Other projects",
            skills: "Skills",
            softSkills: "Soft skills",
            education: "Education",
            certifications: "Certifications and languages",
            contact: "Contact",
            emailLabel: "Email",
            locationLabel: "Location",
            downloadPdf: "Download PDF",
        },
        summary:
            "Software Engineering student at Universidad Veracruzana, with a 9.6/10 GPA and a focus on Full-Stack development. Experienced in taking technical ownership of real-world software products, from requirements analysis and solution design to implementation and deployment. Eager to learn and committed to taking on new challenges. Available for internship opportunities.",
        experience: [
            {
                title: "External Software Developer — SIGH (Schedule Management System)",
                company: "GECOSOFT S.A. DE C.V.",
                meta: "Nov 2025 – Dec 2026",
                bullets: [
                    "Took end-to-end responsibility for the system's development for one year, from requirements analysis through implementation and deployment.",
                    "Contributed to architectural design and evolution, balancing stakeholder needs, technical requirements, and budget constraints.",
                    "Coordinated the development team and oversaw technical execution, ensuring implementation consistency and project progress.",
                    "Developed 19 use cases across five modules, addressing the processes within the system's scope.",
                ],
            },
            {
                title: "Web Developer — DuoLab",
                company: "Independent Project",
                meta: "Jun 2026 – Dec 2026",
                bullets: [
                    "Built and deployed a public laboratory website with Astro and Cloudflare, achieving a Lighthouse performance score of 95.",
                    "Implemented the results module and its backend with a 20-endpoint REST API using Hono and Cloudflare services, integrating persistence and storage to digitize result-management workflows.",
                    "Designed a result publication and delivery workflow that reduced reliance on manual WhatsApp delivery and the availability of a single staff member.",
                    "Implemented security controls to protect sensitive information, including internal authentication, role-based access control, expiring tokens, encryption in transit, and safeguards against sensitive data exposure through URLs and logs.",
                ],
            },
            {
                title: "Technical Writer — VitalDM",
                company: "Universidad Veracruzana",
                meta: "Feb 2026 – Aug 2026",
                bullets: [
                    "Authored two user manuals for patients and physicians, documenting workflows for the system's mobile and web applications.",
                ],
            },
        ],
        otherProjects: [
            {
                title: "Real-time employee tracking system (academic, team, 2025).",
                body: "Designed the ER and relational models, built the REST API with NestJS, TypeScript, and PostgreSQL, and authored the technical and architectural documentation.",
            },
            {
                title: "ATM simulator with LAN support chat (academic, team, 2025).",
                body: "Implemented client-server communication over TCP sockets in Java and concurrent connection handling.",
            },
            {
                title: "Text and clinical screening classifiers (academic, 2025, Python and scikit-learn).",
                body: "Spam classifier comparing Naive Bayes, logistic regression, Linear SVC, and Random Forest. AQ-10 screening classifier where I prioritized recall over precision given the clinical cost of a false negative, with class balancing and threshold tuning.",
            },
            {
                title: "User manuals for a diabetes monitoring system (2026).",
                body: "Wrote two audience-specific manuals, one for patients on the mobile app and one for physicians on the web platform, reviewed with project stakeholders.",
            },
        ],
        skills: [
            { title: "Analysis and requirements", description: "Stakeholder interviews, requirements elicitation, SRS, use cases, user stories, scope definition." },
            { title: "Backend", description: "Java (Spring Boot), TypeScript (NestJS), REST APIs, JWT." },
            { title: "Databases", description: "PostgreSQL, SQL, ER and relational modeling, migrations with Flyway." },
            { title: "Architecture and modeling", description: "C4 model, PlantUML, draw.io." },
            { title: "Tooling", description: "Git and GitHub, Linux, Cloudflare Pages." },
            { title: "Working knowledge", description: "Python with scikit-learn, Astro, React and Vite." },
        ],
        softSkills: [
            {
                title: "Clear communication",
                description: "I keep clients and stakeholders in the loop with regular updates, from requirements interviews to iteration reviews.",
            },
            {
                title: "Conflict Resolution",
                description: "I listen to every stakeholder's needs before proposing a solution, then negotiate a scope that works for everyone.",
            },
            {
                title: "Adaptability",
                description: "I pick up new languages and tools quickly when a project calls for them, from Java backends to Python classifiers.",
            },
        ],
        education: {
            title: "B.Eng. in Software Engineering, Universidad Veracruzana",
            institution: "Facultad de Negocios y Tecnologías, Ixtaczoquitlán campus, Veracruz, Mexico.",
            dates: "Aug 2023 – Dec 2027",
            details: "7th of 9 semesters, GPA 9.2/10. Mandatory community service (servicio social) in progress; degree-required internship starts August 2027.",
        },
        certifications: {
            technicalLabel: "Technical",
            technical: "Código Facilito · Professional Docker Course, Intro to DevOps, Software Development Lifecycle. Kaggle (2025) · Introduction to Python, Introduction to Machine Learning. Cisco Networking Academy (2025) · Endpoint Security, Digital Safety and Security Awareness.",
            crossFunctionalLabel: "Cross-functional",
            crossFunctional: "IE University · Customer Centricity and Customer Experience. Santander Open Academy · Strategic Thinking & Strategic Mindset.",
            languagesLabel: "Languages",
            languages: "Spanish, native. English: fluent technical reading and writing; conversational speaking.",
        },
        pdfHref: "/CV_JuanPabloKuri_EN.pdf",
        metaTitle: "Juan Pablo Kuri Ricárdez — Resume",
        metaDescription:
            "Software Engineering student, 7th of 9 semesters. Building end to end, on my own, the class scheduling system for my faculty's academic coordination office: authentication, seven catalogs, and schedule generation for two roles, in Java, Spring Boot, and PostgreSQL.",
    },
};
