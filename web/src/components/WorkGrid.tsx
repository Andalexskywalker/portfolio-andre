import { projects } from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";

export function WorkGrid() {
    return (
        <section id="work" className="mx-auto max-w-6xl scroll-mt-14 px-5 py-20 md:px-8 md:py-28">
            <div className="mb-10 grid gap-4 md:grid-cols-[140px_1fr]">
                <p className="label pt-3">§01 Work</p>
                <div>
                    <h2 className="font-serif text-5xl leading-none text-ink md:text-6xl">Project log</h2>
                    <p className="mt-4 max-w-2xl text-ink-2">
                        Linux and networking, cloud, and data and AI. Each entry says what I did myself, and where AI
                        wrote the code.
                    </p>
                </div>
            </div>
            <ol className="border-t border-ink">
                {projects.map((project, i) => (
                    <ProjectCard key={project.slug} project={project} index={i + 1} />
                ))}
            </ol>
        </section>
    );
}
