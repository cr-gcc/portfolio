import { useQuery } from "@tanstack/react-query";
import { getExperiences } from "@/services/experience.service";
import type { Experience } from "@sections/experience/types/experience.type";

export const EXPERIENCES_QUERY_KEY = ["experiences"] as const;

interface GroupedExperiences {
    fullTime: Experience[];
    partTime: Experience[];
}

export function useExperiences() {
    return useQuery({
        queryKey: EXPERIENCES_QUERY_KEY,
        queryFn: getExperiences,
        select: (experiences): GroupedExperiences => ({
            fullTime: experiences.filter((exp) => exp.type === "Full-time"),
            partTime: experiences.filter((exp) => exp.type === "Part-time"),
        }),
    });
}