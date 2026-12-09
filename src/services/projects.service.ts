import { supabase } from "@/lib/supabase";
import { projects as fallbackProjects } from "@data/projects";
import type {
    IconType,
    Project,
    ProjectType,
} from "@sections/projects/types/projects.types";

interface ProjectRow {
    slug: string;
    name: string;
    icon: string;
    description_en: string;
    description_es: string;
    technologies: string[];
    github: string;
    demo: string | null;
    type_project: string;
    featured: boolean;
}

function mapRowToProject(row: ProjectRow): Project {
    return {
        slug: row.slug,
        name: row.name,
        icon: row.icon as IconType,
        description: {
            en: row.description_en,
            es: row.description_es,
        },
        technologies: row.technologies ?? [],
        github: row.github,
        demo: row.demo ?? undefined,
        typeProject: row.type_project as ProjectType,
        featured: row.featured,
    };
}

export async function getProjects(): Promise<Project[]> {
    if (!supabase) {
        console.warn("[Projects] Supabase no configurado. Usando datos locales.");
        return fallbackProjects;
    }

    try {
        const { data, error } = await supabase
            .from("projects")
            .select(
                "slug, name, icon, description_en, description_es, technologies, github, demo, type_project, featured"
            )
            .order("sort_order", { ascending: true });

        if (error) throw error;
        if (!data || data.length === 0) return fallbackProjects;

        return data.map(mapRowToProject);
    } catch (err) {
        console.warn("[Projects] Error al consultar Supabase. Usando backup local.", err);
        return fallbackProjects;
    }
}