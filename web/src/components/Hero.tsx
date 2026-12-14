const spec: [string, string][] = [
    ["Role", "Junior software engineer"],
    ["Focus", "Backend · Cloud · Linux"],
    ["Degree", "BSc Informatics Engineering, 2026"],
    ["Based in", "Portugal"],
    ["Work", "Hybrid in Lisbon, or remote"],
];

export function Hero() {
    return (
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24">
            <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                </span>
                <span className="label">Open to work</span>
            </div>

            <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_320px] lg:items-end">
                <div>
                    <h1 className="font-serif text-[clamp(4rem,13vw,10rem)] leading-[0.85] tracking-[-0.02em] text-ink">
                        André
                        <br />
                        Ramos<span className="text-signal">.</span>
                    </h1>
                    <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl">
                        Junior software engineer. I build backend and cloud projects in Python and Java, run a
                        small Linux server at home, and write down{" "}
                        <em className="font-serif text-[1.15em] text-ink">how</em> I fixed what broke. I&apos;m
                        learning DevOps.
                    </p>
                </div>

                <dl className="border border-ink bg-paper font-mono text-sm">
                    <div className="border-b border-ink bg-ink px-4 py-2 text-xs uppercase tracking-[0.08em] text-paper">
                        Spec sheet
                    </div>
                    {spec.map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[88px_1fr] border-b border-rule px-4 py-2.5 last:border-b-0">
                            <dt className="text-ink-3">{k}</dt>
                            <dd className="text-ink">{v}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink pt-6 font-mono text-sm">
                <a href="#work" className="bg-signal px-4 py-2.5 text-paper transition-colors hover:bg-ink">
                    See the work →
                </a>
                <a href="/Andre_Ramos_CV.pdf" target="_blank" className="ink-link text-ink">
                    Download CV ↓
                </a>
                <a href="https://github.com/Andalexskywalker" target="_blank" rel="noreferrer" className="ink-link text-ink">
                    GitHub ↗
                </a>
                <a
                    href="https://www.linkedin.com/in/andr%C3%A9-ramos-a7b3412a2/"
                    target="_blank"
                    rel="noreferrer"
                    className="ink-link text-ink"
                >
                    LinkedIn ↗
                </a>
            </div>
        </section>
    );
}
