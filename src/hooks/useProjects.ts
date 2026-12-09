import { useQuery } from "@tanstack/react-query";
import { getProjects } from "@/services/projects.service";

export const PROJECTS_QUERY_KEY = ["projects"] as const;

export function useProjects() {
    return useQuery({
        queryKey: PROJECTS_QUERY_KEY,
        queryFn: getProjects,
    });
}