import { FolderCode } from "lucide-react";
import { DynamicIcon, dynamicIconImports, type IconName } from "lucide-react/dynamic";
import type { ProjectCardProps } from "@sections/projects/types/projects.types";
import { useLanguage } from "@/context/LanguageContext";

function isLucideIconName(name: string): name is IconName {
    return Object.prototype.hasOwnProperty.call(dynamicIconImports, name);
}

const renderFallbackIcon = () => (
    <FolderCode className="block shrink-0 text-accent" size={22} />
);

function ProjectIcon({ name }: { name: string }) {
    const normalizedName = name.trim().toLowerCase();

    if (!isLucideIconName(normalizedName)) {
        return renderFallbackIcon();
    }

    return (
        <DynamicIcon
            name={normalizedName}
            className="block shrink-0 text-accent"
            size={22}
            fallback={renderFallbackIcon}
        />
    );
}

export function ProjectCard({ project }: ProjectCardProps) {
    const { language } = useLanguage();
    return (
        <article
            className="
                group
                flex h-full flex-col
                rounded-xl
                border border-border
                bg-surface-soft
                p-6
                backdrop-blur-md
                transition
                duration-300
                hover:-translate-y-1
                hover:border-border
                hover:bg-surface-soft
                hover:shadow-2xl
                hover:shadow-blue-950/20"
        >
            <span className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                {project.typeProject}
            </span>
            <div className="mb-3 flex items-center gap-3">
                <ProjectIcon name={project.icon} />
                <h3 className="text-xl font-semibold tracking-tight text-text-primary">
                    {project.name}
                </h3>
            </div>
            <p className="mt-3 flex-1 text-sm leading-6 text-text-secondary">
                {project.description[language]}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                    <span
                        key={technology}
                        className="
                                rounded-md
                                border border-border
                                bg-surface-soft
                                px-2.5 py-1
                                text-xs font-medium
                                text-text-secondary"
                    >
                        {technology}
                    </span>
                ))}
            </div>

            <div className="mt-6 flex items-center gap-4 border-t border-border pt-5">
                <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-text-secondary transition hover:text-accent"
                >
                    GitHub ↗
                </a>

                {project.demo && (
                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-text-secondary transition hover:text-accent">
                        Live Demo ↗
                    </a>
                )}
            </div>
        </article>
    );
}