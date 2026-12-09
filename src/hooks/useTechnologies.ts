import { useQuery } from "@tanstack/react-query";
import {
    getTechnologyGroups,
    type TechnologyItem,
} from "@/services/technologies.service";

export const TECHNOLOGIES_QUERY_KEY = ["technologies"] as const;

export function useTechnologyGroups() {
    return useQuery({
        queryKey: TECHNOLOGIES_QUERY_KEY,
        queryFn: getTechnologyGroups,
    });
}

export function useHeroTechBadges() {
    return useQuery({
        queryKey: TECHNOLOGIES_QUERY_KEY,
        queryFn: getTechnologyGroups,
        select: (groups): TechnologyItem[] =>
            groups
                .flatMap((group) => group.technologies)
                .filter((tech) => tech.isHeroBadge)
                .sort(
                    (a, b) =>
                        (a.heroSortOrder ?? Number.MAX_SAFE_INTEGER) -
                        (b.heroSortOrder ?? Number.MAX_SAFE_INTEGER)
                ),
    });
}