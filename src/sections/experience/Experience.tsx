import { useLanguage } from "@/context/LanguageContext"
import { useExperiences } from "@/hooks/useExperiences";
import { ExperienceLine } from "./ExperienceLine";

export function Experience() {
    const { t } = useLanguage();
    const { data, isPending } = useExperiences();

    const fullTimeExperiences = data?.fullTime ?? [];
    const partTimeExperiences = data?.partTime ?? [];

    return (
        <section id="experience" className="scroll-mt-20 md:scroll-mt-16 w-full border-t border-border py-10 sm:py-16 lg:py-20">
            <header className="mb-4">
                <span className="text-base font-semibold uppercase text-accent pb-4">
                    {t.experience.title}
                </span>
                <p className="mt-3 text-text-secondary">
                    {t.experience.subtitle}
                </p>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="px-4">
                    <span className="text-base font-semibold uppercase text-accent pb-4">
                        {t.experience.type.fullTime}
                    </span>
                    {
                        isPending ? (
                            <div className="mt-6 space-y-4">
                                {Array.from({ length: 3 }).map((_, i) => (
                                    <div key={i} className="h-24 animate-pulse rounded-xl border border-border bg-surface-soft" />
                                ))}
                            </div>
                        ) : (
                            <ExperienceLine experiences={fullTimeExperiences} className="mt-6" />
                        )
                    }
                </div>
                <div className="px-4">
                    <span className="text-base font-semibold uppercase text-accent pb-4">
                        {t.experience.type.partTime}
                    </span>
                    {
                        isPending ? (
                            <div className="mt-6 space-y-4">
                                {Array.from({ length: 3 }).map((_, i) => (
                                    <div key={i} className="h-24 animate-pulse rounded-xl border border-border bg-surface-soft" />
                                ))}
                            </div>
                        ) : (
                            <ExperienceLine experiences={partTimeExperiences} className="mt-6" />
                        )
                    }
                </div>
            </div>
        </section>
    )
}