const areas: [string, string][] = [
    ["Linux & networking", "Apache, Nginx, DNS, WireGuard, ufw, tcpdump"],
    ["Backend", "Python, FastAPI, Java, REST APIs, SQL and NoSQL"],
    ["Cloud & DevOps", "Azure, Docker, Cloudflare Tunnel · learning Terraform"],
    ["Data & AI", "Keras, pandas, LLM APIs"],
];

export function About() {
    return (
        <section id="about" className="scroll-mt-14 border-t border-ink">
            <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[140px_1fr] md:px-8 md:py-28">
                <p className="label pt-3">§02 About</p>

                <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
                    <div className="space-y-5 text-lg leading-relaxed text-ink-2">
                        <h2 className="font-serif text-5xl leading-none text-ink md:text-6xl">
                            One project <em>at a time.</em>
                        </h2>
                        <p>
                            I&apos;m a junior software engineer with a BSc in Informatics Engineering from the
                            Polytechnic Institute of Castelo Branco. I like building things end to end: backend APIs
                            in Python, cloud deployments on Azure with Docker, and how systems talk to each other over
                            a network. At university I put websites online on virtual machines with Apache, Nginx and
                            DNS names, and later built a small WireGuard and firewall lab.
                        </p>
                        <p>
                            My final project used deep learning to predict satellite collision risk from ESA data. I
                            also build with AI tools, and I say so: some projects here were written with AI
                            assistance, and each project page explains which parts are mine.
                        </p>
                        <p>
                            This website was designed with AI assistance and is hosted on Vercel, with my own domain
                            connected through Cloudflare DNS. I also run a separate personal Linux server at home
                            behind a Cloudflare Tunnel.
                        </p>
                        <p className="text-ink">
                            Based in Portugal. Available for hybrid roles in Lisbon and for remote work. I&apos;m
                            looking for a junior role in software engineering, cloud or DevOps, where I can keep
                            learning from experienced engineers.
                        </p>
                    </div>

                    <div className="self-start">
                        <dl className="border border-ink">
                            {areas.map(([k, v]) => (
                                <div key={k} className="border-b border-rule px-4 py-3 last:border-b-0">
                                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-ink-3">{k}</dt>
                                    <dd className="mt-1 text-ink">{v}</dd>
                                </div>
                            ))}
                        </dl>
                        <a
                            href="/Andre_Ramos_CV.pdf"
                            target="_blank"
                            className="mt-4 block border border-ink bg-ink px-4 py-3 text-center font-mono text-sm text-paper transition-colors hover:bg-signal hover:border-signal"
                        >
                            Download CV (PDF) ↓
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
