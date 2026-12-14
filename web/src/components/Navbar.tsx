"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
    { n: "01", name: "Work", href: "/#work" },
    { n: "02", name: "About", href: "/#about" },
    { n: "03", name: "Contact", href: "/#contact" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 border-b border-ink bg-paper">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:px-8">
                <Link href="/" className="font-mono text-sm font-medium tracking-tight text-ink">
                    andré ramos<span className="text-signal">_</span>
                </Link>

                <div className="hidden items-center gap-8 md:flex">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="group font-mono text-sm text-ink-2 transition-colors hover:text-ink"
                        >
                            <span className="mr-1.5 text-ink-3 group-hover:text-signal">{item.n}</span>
                            {item.name}
                        </Link>
                    ))}
                    <a
                        href="/Andre_Ramos_CV.pdf"
                        target="_blank"
                        className="border border-ink px-3 py-1.5 font-mono text-sm text-ink transition-colors hover:bg-ink hover:text-paper"
                    >
                        CV ↓
                    </a>
                </div>

                <button
                    className="font-mono text-sm text-ink md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-label="Menu"
                >
                    {isOpen ? "[close]" : "[menu]"}
                </button>
            </div>

            {isOpen && (
                <div className="border-t border-rule bg-paper md:hidden">
                    <div className="mx-auto flex max-w-6xl flex-col px-5 py-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="border-b border-rule py-3 font-mono text-sm text-ink"
                                onClick={() => setIsOpen(false)}
                            >
                                <span className="mr-2 text-ink-3">{item.n}</span>
                                {item.name}
                            </Link>
                        ))}
                        <a href="/Andre_Ramos_CV.pdf" target="_blank" className="py-3 font-mono text-sm text-ink">
                            <span className="mr-2 text-ink-3">↓</span>CV (PDF)
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
