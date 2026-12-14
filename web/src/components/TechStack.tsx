const tools = [
    "Python",
    "FastAPI",
    "Java",
    "SQL / NoSQL",
    "Azure",
    "Docker",
    "Linux & networking",
    "Apache / Nginx",
    "Keras / TensorFlow",
    "Git",
];

const learning = ["Terraform", "Kubernetes", "CI/CD with GitHub Actions"];

export function TechStack() {
    return (
        <section className="border-y border-ink bg-ink text-paper">
            <div className="mx-auto grid max-w-6xl gap-4 px-5 py-6 font-mono text-sm md:grid-cols-[140px_1fr] md:px-8">
                <p className="text-xs uppercase tracking-[0.08em] text-paper/60">Toolbox</p>
                <div className="space-y-2">
                    <p className="leading-relaxed">
                        {tools.map((t, i) => (
                            <span key={t} className="whitespace-nowrap">
                                {t}
                                {i < tools.length - 1 && <span className="px-2 text-paper/40">/</span>}
                            </span>
                        ))}
                    </p>
                    <p className="leading-relaxed text-paper/60">
                        <span className="text-signal">learning →</span> {learning.join(", ")}
                    </p>
                </div>
            </div>
        </section>
    );
}
