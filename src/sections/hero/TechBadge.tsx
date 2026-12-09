import { useHeroTechBadges } from "@/hooks/useTechnologies";

export function TechBadges() {
    const { data: techBadges = [], isPending } = useHeroTechBadges();

    if (isPending) {
        return (
            <div className="flex flex-wrap gap-3">
                {Array.from({ length: 5 }).map((_, index) => (
                    <div
                        key={index}
                        className="h-10 w-28 animate-pulse rounded-lg border border-border bg-surface-soft"
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="flex flex-wrap gap-3">
            {techBadges.map((tech) => {
                const Icon = tech.icon;
                return (
                    <div
                        key={tech.name}
                        style={{ "--tech-color": tech.color } as React.CSSProperties}
                        className="group flex items-center gap-2.5 rounded-lg border border-border bg-surface-soft px-3.5 py-2.5 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-border hover:bg-accent-soft hover:shadow-lg hover:shadow-blue-950/20"
                    >
                        <Icon
                            style={{ color: tech.color }}
                            className="h-5 w-5 text-text-secondary transition duration-200 group-hover:scale-110 group-hover:text-accent"
                        />
                        <span className="text-sm font-medium text-text-secondary">
                            {tech.name}
                        </span>
                    </div>
                );
            })}
        </div>
    );
}