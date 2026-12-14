import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";

interface ProjectCardProps {
    project: Project;
    index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
    const n = String(index).padStart(2, "0");

    return (
        <li className="group relative border-b border-ink">
            <div className="grid gap-5 py-8 md:grid-cols-[140px_1fr_260px] md:gap-8">
                <div className="flex items-baseline gap-3 font-mono text-sm md:flex-col md:gap-2">
                    <span className="text-ink-3 transition-colors group-hover:text-signal">{n}</span>
                    {project.new && (
                        <span className="border border-signal px-1.5 py-0.5 text-[11px] uppercase tracking-[0.08em] text-signal">
                            new
                        </span>
                    )}
                </div>

                <div className="min-w-0">
                    <h3 className="font-serif text-3xl leading-tight text-ink md:text-4xl">
                        <Link
                            href={`/projects/${project.slug}`}
                            className="after:absolute after:inset-0 after:content-['']"
                        >
                            {project.title}
                            <span className="ml-2 inline-block font-sans text-xl text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-signal">
                                →
                            </span>
                        </Link>
                    </h3>
                    <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">{project.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-ink-3">
                        {project.tags.slice(0, 4).map((tag) => (
                            <li key={tag}>#{tag.toLowerCase().replace(/\s+/g, "-")}</li>
                        ))}
                    </ul>
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="ink-link relative z-10 mt-4 inline-block font-mono text-sm text-ink"
                        >
                            source ↗
                        </a>
                    )}
                </div>

                <div className="relative aspect-[4/3] overflow-hidden border border-ink bg-paper-2 md:aspect-auto md:h-full md:min-h-[170px]">
                    <Image
                        src={project.thumbnail}
                        alt=""
                        fill
                        loading="eager"
                        sizes="(min-width: 768px) 260px, 100vw"
                        className="object-cover grayscale transition duration-300 group-hover:grayscale-0"
                        unoptimized
                    />
                </div>
            </div>
        </li>
    );
}
