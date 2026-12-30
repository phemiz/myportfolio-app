import Link from "next/link";
import { ScrollSpeakerSequence } from "@/components/ScrollSpeakerSequence";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { TechStackRow } from "@/components/TechStackRow";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { getProjects, getSettings } from "@/lib/db-utils";

interface HomePageProps {
    searchParams: { view?: string };
}

export default async function Home({ searchParams }: HomePageProps) {
    const view = searchParams.view || "default";
    const allProjects = await getProjects();
    const settings = await getSettings();

    const personaConfig: Record<string, any> = {
        cyber: {
            title: "Security in Practice.",
            subtitle: "Cybersecurity Analyst | SOC Analyst.",
            description: "I document practical cybersecurity learning through SIEM, endpoint monitoring, alert investigation, vulnerability assessment and controlled security labs.",
            projectFilter: ["cybersecurity", "security", "network", "siem", "wazuh", "soc", "malware", "vulnerability"],
            viewTitle: "Cybersecurity Projects"
        },
        dev: {
            title: "Building Useful Digital Products.",
            subtitle: "AI-Assisted Full-Stack Web Developer.",
            description: "I build and improve web applications using modern JavaScript and TypeScript technologies, with a focus on practical workflows and useful products.",
            projectFilter: ["web", "mobile", "react", "next.js", "frontend", "backend", "typescript", "supabase"],
            viewTitle: "Software Development Projects"
        },
        marketing: {
            title: "Technology Meets Communication.",
            subtitle: "Digital Content & Marketing.",
            description: "I also work across digital content, website visibility and online communication, connecting technology with practical audience needs.",
            projectFilter: ["marketing", "seo", "analytics", "growth", "strategy", "content"],
            viewTitle: "Digital & Marketing Projects"
        },
        default: {
            title: "Security. Technology. Practical Solutions.",
            subtitle: "Cybersecurity Analyst | SOC Analyst | Full-Stack Developer.",
            description: "A portfolio of cybersecurity training, controlled lab exercises and independently developed web applications. Explore the work, tools and evidence behind each project.",
            projectFilter: ["cybersecurity", "security", "wazuh", "siem", "web", "next.js", "typescript"],
            viewTitle: "Selected Projects"
        }
    };

    const config = personaConfig[view] || personaConfig.default;

    const featuredProjects = allProjects
        .filter(p => {
            if (view === "default") return true;
            const content = `${p.title} ${p.shortDesc} ${p.techStack.join(" ")}`.toLowerCase();
            return config.projectFilter.some((keyword: string) => content.includes(keyword));
        })
        .slice(0, 3);

    const finalProjects = featuredProjects.length > 0 ? featuredProjects : allProjects.slice(0, 3);

    return (
        <main className="relative min-h-screen bg-background text-white">
            <Header />
            <ScrollSpeakerSequence settings={settings} />

            <section className="relative z-10 py-24 px-6 md:px-12 max-w-7xl mx-auto text-center">
                <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">
                    {config.title.split(".")[0]}. <br />
                    <span className="text-white/50">{config.subtitle}</span>
                </h2>
                <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12">
                    {config.description}
                </p>
                <div className="flex justify-center gap-6">
                    <Link href="/projects" className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">
                        View Projects
                    </Link>
                    <Link href="/about" className="px-8 py-4 border border-white/20 font-bold rounded-full hover:bg-white/10 transition-colors">
                        About Me
                    </Link>
                </div>

                <div className="mt-12 flex flex-wrap justify-center gap-4 text-xs font-semibold uppercase tracking-widest text-white/30">
                    <Link href="/" className={view === "default" ? "text-white" : "hover:text-white/60"}>Overview</Link>
                    <span>/</span>
                    <Link href="/?view=cyber" className={view === "cyber" ? "text-white" : "hover:text-white/60"}>Cybersecurity</Link>
                    <span>/</span>
                    <Link href="/?view=dev" className={view === "dev" ? "text-white" : "hover:text-white/60"}>Software Development</Link>
                    <span>/</span>
                    <Link href="/?view=marketing" className={view === "marketing" ? "text-white" : "hover:text-white/60"}>Digital Marketing</Link>
                </div>
            </section>

            <ServicesSection role={view} />
            <TestimonialsSection />

            <section className="relative z-10 py-12">
                <TechStackRow technologies={settings.stackTechnology} />
            </section>

            <section className="relative z-10 py-24 px-6 md:px-12 max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">{config.viewTitle}</h2>
                        <p className="text-white/60">Selected work and learning projects. Open each case study for its scope and status.</p>
                    </div>
                    <Link href="/projects" className="text-sm font-medium text-white/70 hover:text-white border-b border-white/20 pb-1">
                        View All Projects &rarr;
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {finalProjects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}
