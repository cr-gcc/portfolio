import type { Project } from "@sections/projects/types/projects.types";

export const projects: Project[] = [
    {
        slug: "bitacora-diplomados",
        name: "Bitácora Diplomados",
        icon: "GrDocumentText",
        description: {
            en: "Web platform for managing diplomas and checking the activity calendar, built with reusable logic through custom hooks and state management via Context API.",
            es: "Plataforma web para la gestión de diplomados y consulta del calendario de actividades, construida con lógica reutilizable mediante custom hooks y manejo de estado con Context API.",
        },
        technologies: ["React", "React-Router", "Context API", "Zod", "Vite", "TypeScript", "Tailwind CSS", "Shadcn", "Axios"],
        github: "https://github.com/cr-gcc/bitacora-diplomados-r.git",
        demo: "https://bitacora-diplomados.vercel.app/",
        typeProject: "Frontend",
        featured: true,
    },
    {
        slug: "cc-master",
        name: "Techconnect Solutions",
        icon: "FaHeadphonesAlt",
        description: {
            en: "It is a little CRM call center solution for agents and admins to manage their leads.",
            es: "Es una pequeña solución CRM para call centers que gestiona agentes y administradores con sus llamadas.",
        },
        technologies: ["Vue", "Vue-Router", "Pinia", "Pinia Persisted State", "Vueuse", "Tailwind CSS"],
        github: "https://github.com/cr-gcc/cc-master.git",
        demo: "https://cc-master.vercel.app/",
        typeProject: "Frontend",
        featured: true,
    },
    {
        slug: "crypto-wallet",
        name: "CryptoWallet API",
        icon: "IoWalletSharp",
        description: {
            en: "API for managing portfolios, transactions, cryptocurrency prices, and alerts.",
            es: "API para gestionar carteras, transacciones, precios de criptomonedas y alertas.",
        },
        technologies: ["Laravel", "Passport", "MySQL", "REST API"],
        github: "https://github.com/cr-gcc/cripto_wallet_api",
        demo: "",
        typeProject: "Backend",
        featured: true,
    },
    {
        slug: "pokedex-lab",
        name: "Pokédex Lab",
        icon: "MdCatchingPokemon",
        description: {
            en: "React lab focused on domain-driven architecture, API consumption, and state management.",
            es: "Es un laboratorio de React enfocado en arquitectura orientada a dominios, consumo de API y gestión de estado.",
        },
        technologies: ["React", "React-Router", "React-Hook-Form", "Zod", "Redux Toolkit", "RTK Query", "Vite", "TypeScript", "Tailwind CSS"],
        github: "https://github.com/cr-gcc/pokedex-lab",
        demo: "https://pokedex-lab.vercel.app/",
        typeProject: "Frontend",
        featured: false,
    },
    {
        slug: "cv-creator",
        name: "CV Creator",
        icon: "GrDocumentUser",
        description: {
            en: "It is a sort of mini-Canva for creating resumes that allows the user to download them in PDF format. This version implements the application's basic features.",
            es: "Es una especie de mini-Canva para crear currículums que permite al usuario descargarlo en formato PDF. Esta versión implementa las funcionalidades básicas de la aplicación.",
        },
        technologies: ["Vue", "Vue-Router", "Pinia", "Pinia Persisted State", "Vueuse", "Vite", "TypeScript", "Tailwind CSS", "Axios", "html2pdf.js", "jsPDF"],
        github: "https://github.com/cr-gcc/cv-creator.git",
        demo: "",
        typeProject: "Frontend",
        featured: false,
    },
    {
        slug: "rep_bnt_api",
        name: "API Reporting",
        icon: "GrDocumentPerformance",
        description: {
            en: "It is a web API developed to simplify the management and automation of internal reports. Additionally, it has operational dashboards for decision-making.",
            es: "Es una API web desarrollada para simplificar la gestión y automatización de informes internos. Además de contar con dashboards operativos para toma de decisiones.",
        },
        technologies: ["Laravel", "Passport", "Mysql", "REST API"],
        github: "https://github.com/cr-gcc/API-Reporting-BNT.git",
        demo: "",
        typeProject: "Backend",
        featured: false,
    }
];