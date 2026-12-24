import { SOCIAL } from "@/config/links";

const STACK = [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Bun",
    "Hono",
    "Golang",
    "PostgreSQL",
    "MongoDB",
    "FastAPI",
    "LangChain",
    "LangGraph",
    "Docker",
    "AWS",
];

const LINKS = [
    { label: "GitHub", href: SOCIAL.github },
    { label: "X / Twitter", href: SOCIAL.x },
    { label: "LinkedIn", href: SOCIAL.linkedin },
    { label: "Cal", href: SOCIAL.cal },
];

export default function About() {
    return (
        <main className="mx-auto flex w-full max-w-2xl flex-col px-6 pt-12 pb-24">
            <h1 className="font-micro text-[40px] leading-none text-text-primary">ABOUT</h1>

            <div className="mt-10 flex flex-col gap-4">
                <p className="font-space text-[16px] leading-normal text-text-secondary">
                    I&apos;m <span className="text-text-primary">Ayush Kansal</span> — a full-stack developer based in Mohali, India. I build consumer apps, dev tools, and AI-powered products from zero to ship.
                </p>
                <p className="font-space text-[16px] leading-normal text-text-secondary">
                    Previously I built <span className="text-text-primary">Tryanon.ai</span> — an AI-powered no-code dApp builder that grew to 200+ users and received a grant from Longview Labs. Before that I was freelancing on Upwork, shipping fast for startups across web and mobile.
                </p>
                <p className="font-space text-[16px] leading-normal text-text-secondary">
                    Currently learning <span className="text-accent-primary">AI Security</span> by building harnesses, and working full-time at <span className="text-text-primary">Hammurabi AI</span>.
                </p>
            </div>

            {/* Stack */}
            <section className="mt-16">
                <h2 className="font-micro text-[40px] leading-none text-text-primary">STACK</h2>
                <div className="mt-6 flex flex-wrap gap-2">
                    {STACK.map((tech) => (
                        <span
                            key={tech}
                            className="border border-border-default bg-bg-secondary px-3 py-1.5 font-jetbrains text-[12px] uppercase tracking-wider text-text-secondary"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </section>

            {/* Links */}
            <section className="mt-16">
                <h2 className="font-micro text-[40px] leading-none text-text-primary">LINKS</h2>
                <div className="mt-6 flex flex-col gap-3">
                    {LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between border border-border-default bg-bg-secondary px-5 py-3 transition-colors duration-200 hover:border-border-strong"
                        >
                            <span className="font-space text-[14px] text-text-secondary group-hover:text-text-primary">
                                {link.label}
                            </span>
                            <span className="font-jetbrains text-[12px] text-text-muted group-hover:text-text-tertiary">
                                ↗
                            </span>
                        </a>
                    ))}
                </div>
            </section>
        </main>
    );
}
