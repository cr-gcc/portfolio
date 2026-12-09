import { supabase } from "@/lib/supabase";
import { experiences as fallbackExperiences } from "@data/experience";
import type {
    Experience,
    TypeExperience,
} from "@sections/experience/types/experience.type";

interface ExperienceRow {
    company: string;
    range_date_es: string;
    range_date_en: string;
    role_es: string;
    role_en: string;
    description_es: string;
    description_en: string;
    type: string;
}

function mapRowToExperience(row: ExperienceRow): Experience {
    return {
        company: row.company,
        rangeDate: {
            es: row.range_date_es,
            en: row.range_date_en,
        },
        role: {
            es: row.role_es,
            en: row.role_en,
        },
        description: {
            es: row.description_es,
            en: row.description_en,
        },
        type: row.type as TypeExperience,
    };
}

export async function getExperiences(): Promise<Experience[]> {
    if (!supabase) {
        console.warn("[Experiences] Supabase no configurado. Usando datos locales.");
        return fallbackExperiences;
    }

    try {
        const { data, error } = await supabase
            .from("experiences")
            .select(
                "company, range_date_es, range_date_en, role_es, role_en, description_es, description_en, type"
            )
            .order("sort_order", { ascending: true });

        if (error) throw error;
        if (!data || data.length === 0) return fallbackExperiences;

        return data.map(mapRowToExperience);
    } catch (err) {
        console.warn("[Experiences] Error al consultar Supabase. Usando backup local.", err);
        return fallbackExperiences;
    }
}