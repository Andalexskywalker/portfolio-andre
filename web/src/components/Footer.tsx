export function Footer() {
    return (
        <footer className="border-t border-ink">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 font-mono text-xs text-ink-3 md:flex-row md:items-center md:justify-between md:px-8">
                <p>© {new Date().getFullYear()} André Ramos</p>
                <p>Next.js · hosted on Vercel · designed with AI assistance</p>
                <div className="flex gap-6">
                    <a href="https://github.com/Andalexskywalker" target="_blank" rel="noreferrer" className="ink-link">
                        GitHub
                    </a>
                    <a
                        href="https://www.linkedin.com/in/andr%C3%A9-ramos-a7b3412a2/"
                        target="_blank"
                        rel="noreferrer"
                        className="ink-link"
                    >
                        LinkedIn
                    </a>
                    <a href="mailto:andalex.ramos04@gmail.com" className="ink-link">
                        Email
                    </a>
                </div>
            </div>
        </footer>
    );
}
