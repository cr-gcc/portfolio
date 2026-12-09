import { supabase } from "@/lib/supabase";
import { resolveTechIcon } from "@/lib/techIcons";
import { technologyGroups as fallbackGroups } from "@data/technologyGroups";
import { techBadgesBasic } from "@data/techBadges";
import type { Technology, TechnologyGroup } from "@sections/stack/types/technology.type";

export interface TechnologyItem extends Technology {
    isHeroBadge: boolean;
    heroSortOrder: number | null;
}

export interface TechnologyGroupItem extends Omit<TechnologyGroup, "technologies"> {
    technologies: TechnologyItem[];
}

interface TechnologyRow {
    name: string;
    icon_key: string;
    color: string;
    is_hero_badge: boolean;
    hero_sort_order: number | null;
    sort_order: number;
}

interface TechnologyGroupRow {
    title: string;
    sort_order: number;
    technologies: TechnologyRow[];
}

function getFallbackTechnologyGroups(): TechnologyGroupItem[] {
    return fallbackGroups.map((group) => ({
        title: group.title,
        technologies: group.technologies.map((tech) => {
            const heroIndex = techBadgesBasic.findIndex((b) => b.name === tech.name);
            return {
                ...tech,
                isHeroBadge: heroIndex !== -1,
                heroSortOrder: heroIndex !== -1 ? heroIndex + 1 : null,
            };
        }),
    }));
}

export async function getTechnologyGroups(): Promise<TechnologyGroupItem[]> {
    if (!supabase) {
        console.warn("[Technologies] Supabase no configurado. Usando datos locales.");
        return getFallbackTechnologyGroups();
    }

    try {
        const { data, error } = await supabase
            .from("technology_groups")
            .select(`
                title,
                sort_order,
                technologies (
                    name,
                    icon_key,
                    color,
                    is_hero_badge,
                    hero_sort_order,
                    sort_order
                )
            `)
            .order("sort_order", { ascending: true })
            .order("sort_order", { referencedTable: "technologies", ascending: true });

        if (error) throw error;
        if (!data || data.length === 0) return getFallbackTechnologyGroups();

        return (data as TechnologyGroupRow[]).map((group) => ({
            title: group.title,
            technologies: (group.technologies ?? []).map((tech) => ({
                name: tech.name,
                icon: resolveTechIcon(tech.icon_key),
                color: tech.color,
                isHeroBadge: tech.is_hero_badge,
                heroSortOrder: tech.hero_sort_order,
            })),
        }));
    } catch (err) {
        console.warn("[Technologies] Error al consultar Supabase. Usando backup local.", err);
        return getFallbackTechnologyGroups();
    }
}