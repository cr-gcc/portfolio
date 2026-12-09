import { useLanguage } from "@/context/LanguageContext";
import { useTechnologyGroups } from "@/hooks/useTechnologies";
import { TechItem } from "./TechItem";

export function TechStack() {
    const { t } = useLanguage();
    const { data: technologyGroups = [], isPending } = useTechnologyGroups();

    return (
        <section id="stack" className="scroll-mt-20 md:scroll-mt-16 border-t border-border py-10 sm:py-16 lg:py-20">
            <header className="mb-4">
                <span className="text-base font-semibold uppercase text-accent pb-4">
                    {t.stack.title}
                </span>
                <p className="mt-3 text-text-secondary">
                    {t.stack.subtitle}
                </p>
            </header>
            <div className="overflow-hidden rounded-2xl border border-border bg-surface-soft backdrop-blur-md">
                {
                    isPending ? Array.from({ length: 4 }).map((_, index) => (
                        <div
                            key={index}
                            className={`p-4 sm:p-6 lg:p-8 ${index !== 0 ? "border-t border-border" : ""}`}
                        >
                            <div className="mb-5 h-3 w-32 animate-pulse rounded bg-accent-soft" />
                            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                                {Array.from({ length: 4 }).map((__, i) => (
                                    <div key={i} className="h-14 animate-pulse rounded-lg bg-accent-soft/50" />
                                ))}
                            </div>
                        </div>
                    )) : technologyGroups.map((group, index) => (
                        <div
                            key={group.title}
                            className={`p-4 sm:p-6 lg:p-8 ${index !== 0 ? "border-t border-border" : ""}`}
                        >
                            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                                {group.title}
                            </h3>
                            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                                {group.technologies.map((technology) => (
                                    <TechItem
                                        key={technology.name}
                                        technology={technology}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
            </div>
        </section>
    );
}