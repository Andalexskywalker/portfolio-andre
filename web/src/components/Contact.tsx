"use client";

import { useState } from "react";

const EMAIL = "andalex.ramos04@gmail.com";

export function Contact() {
    const [copied, setCopied] = useState(false);

    async function copy() {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // clipboard blocked: the address is still visible and selectable
        }
    }

    return (
        <section id="contact" className="scroll-mt-14 border-t border-ink bg-ink text-paper">
            <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[140px_1fr] md:px-8 md:py-28">
                <p className="pt-3 font-mono text-xs uppercase tracking-[0.08em] text-paper/60">§03 Contact</p>

                <div>
                    <h2 className="font-serif text-5xl leading-none md:text-7xl">
                        Get in touch<span className="text-signal">.</span>
                    </h2>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/70">
                        The quickest way to reach me is by email. I&apos;ll get back to you as soon as I can.
                    </p>

                    <div className="mt-10 flex flex-col gap-4 border-y border-paper/25 py-6 md:flex-row md:items-center md:justify-between">
                        <a
                            href={`mailto:${EMAIL}`}
                            className="break-all font-mono text-xl text-paper underline decoration-paper/30 underline-offset-8 transition-colors hover:text-signal hover:decoration-signal md:text-2xl"
                        >
                            {EMAIL}
                        </a>
                        <button
                            onClick={copy}
                            className="shrink-0 border border-paper px-4 py-2 font-mono text-sm transition-colors hover:bg-paper hover:text-ink"
                            aria-live="polite"
                        >
                            {copied ? "copied ✓" : "copy email"}
                        </button>
                    </div>

                    <div className="mt-6 flex gap-8 font-mono text-sm">
                        <a
                            href="https://www.linkedin.com/in/andr%C3%A9-ramos-a7b3412a2/"
                            target="_blank"
                            rel="noreferrer"
                            className="text-paper/80 underline decoration-paper/30 underline-offset-4 hover:text-signal"
                        >
                            LinkedIn ↗
                        </a>
                        <a
                            href="https://github.com/Andalexskywalker"
                            target="_blank"
                            rel="noreferrer"
                            className="text-paper/80 underline decoration-paper/30 underline-offset-4 hover:text-signal"
                        >
                            GitHub ↗
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
