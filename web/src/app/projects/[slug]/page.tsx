import { projects } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProjectGallery } from "@/components/ProjectGallery";
import ReactMarkdown from "react-markdown";
import type { Metadata } from "next";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);
    if (!project) {
        return { title: "Project Not Found" };
    }
    return {
        title: `${project.title} | André Ramos`,
        description: project.description,
    };
}

export default async function ProjectPage({ params }: { params: Params }) {
    const { slug } = await params;
    const index = projects.findIndex((p) => p.slug === slug);

    if (index === -1) {
        notFound();
    }

    const project = projects[index];
    const n = String(index + 1).padStart(2, "0");
    const next = projects[(index + 1) % projects.length];

    return (
        <article className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
            <Link href="/#work" className="ink-link font-mono text-sm text-ink-2">
                ← back to the project log
            </Link>

            <header className="mt-10 grid gap-6 border-b border-ink pb-10 md:grid-cols-[140px_1fr]">
                <p className="label pt-4">Entry {n}</p>
                <div>
                    <h1 className="font-serif text-5xl leading-[0.95] text-ink md:text-7xl">{project.title}</h1>
                    <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-2 md:text-xl">
                        {project.description}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-1 font-mono text-sm text-ink-3">
                        {project.tags.map((tag) => (
                            <li key={tag}>#{tag.toLowerCase().replace(/\s+/g, "-")}</li>
                        ))}
                    </ul>
                </div>
            </header>

            <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_260px] xl:gap-16">
                <div className="min-w-0 space-y-12">
                    <ProjectGallery images={project.images.length ? project.images : [project.thumbnail]} title={project.title} />

                    <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-normal prose-headings:text-ink prose-h1:hidden prose-h2:mt-16 prose-h2:border-b prose-h2:border-ink prose-h2:pb-3 prose-h2:text-4xl prose-h3:text-2xl prose-p:text-ink-2 prose-li:text-ink-2 prose-li:marker:text-signal prose-strong:font-semibold prose-strong:text-ink prose-a:text-signal prose-hr:border-rule prose-img:border prose-img:border-ink prose-code:font-mono prose-code:text-ink">
                        <ReactMarkdown>{project.content || ""}</ReactMarkdown>
                    </div>
                </div>

                <aside className="lg:sticky lg:top-24 lg:self-start">
                    <div className="border border-ink">
                        <p className="border-b border-ink bg-ink px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-paper">
                            Links
                        </p>
                        <div className="flex flex-col font-mono text-sm">
                            {project.githubUrl && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="border-b border-rule px-4 py-3 text-ink transition-colors last:border-b-0 hover:bg-ink hover:text-paper"
                                >
                                    Source on GitHub ↗
                                </a>
                            )}
                            {project.demoUrl && (
                                <a
                                    href={project.demoUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-4 py-3 text-ink transition-colors hover:bg-ink hover:text-paper"
                                >
                                    Live demo ↗
                                </a>
                            )}
                            {!project.githubUrl && !project.demoUrl && (
                                <p className="px-4 py-3 text-ink-3">No public links.</p>
                            )}
                        </div>
                    </div>
                </aside>
            </div>

            <nav className="mt-20 border-t border-ink pt-6">
                <Link href={`/projects/${next.slug}`} className="group flex items-baseline justify-between gap-4">
                    <span className="label">Next entry</span>
                    <span className="font-serif text-3xl text-ink transition-colors group-hover:text-signal md:text-4xl">
                        {next.title} →
                    </span>
                </Link>
            </nav>
        </article>
    );
}
