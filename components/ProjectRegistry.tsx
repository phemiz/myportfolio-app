"use client";

import { motion } from "framer-motion";
import { ProjectCard } from "@/components/ProjectCard";
import { useState } from "react";
import { Project } from "@/lib/data";

interface ProjectRegistryProps {
    initialProjects: Project[];
}

export function ProjectRegistry({ initialProjects }: ProjectRegistryProps) {
    const [filter, setFilter] = useState("all");

    const categories = [
        { id: "all", label: "All Projects" },
        { id: "education", label: "Education" },
        { id: "documents", label: "Document Tools" }
    ];

    const filteredProjects = initialProjects.filter((project) => {
        if (filter === "all") return true;
        const search = (project.title + " " + project.shortDesc + " " + project.fullDesc + " " + (project.techStack || []).join(" ")).toLowerCase();
        if (filter === "education") return search.includes("school") || search.includes("college") || search.includes("education");
        if (filter === "documents") return search.includes("document") || search.includes("pdf") || search.includes("ocr") || search.includes("media");
        return true;
    });

    return (
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <section className="mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-4 block">Selected Work</span>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-12 tracking-tighter leading-[0.8]">
                        Projects <br/> <span className="text-white/40">Portfolio.</span>
                    </h1>
                    <p className="text-xl text-white/50 max-w-2xl font-medium">
                        A selection of online projects and working previews. Each listing states its current status so you can see what is live and what is still in development.
                    </p>
                </motion.div>

                <motion.div
                    className="mt-16 flex flex-wrap gap-4 border-b border-white/5 pb-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    aria-label="Filter projects"
                >
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            type="button"
                            onClick={() => setFilter(category.id)}
                            aria-pressed={filter === category.id}
                            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                                filter === category.id
                                    ? "bg-white text-black"
                                    : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white"
                            }`}
                        >
                            {category.label}
                        </button>
                    ))}
                </motion.div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24" aria-live="polite">
                {filteredProjects.length > 0 ? (
                    filteredProjects.map((project, index) => (
                        <ProjectCard key={project.slug} project={project} index={index} />
                    ))
                ) : (
                    <div className="col-span-full py-24 text-center border border-dashed border-white/10 rounded-[3rem]">
                        <p className="text-white/40 font-medium">No projects are listed in this category yet.</p>
                    </div>
                )}
            </section>

            <section className="p-12 md:p-20 rounded-[4rem] bg-indigo-500/5 border border-indigo-500/10 text-center">
                <h3 className="text-3xl font-black mb-8 tracking-tight">Have a project in mind?</h3>
                <p className="text-white/40 mb-12 max-w-lg mx-auto font-medium">
                    Get in touch to discuss a website, application, automation workflow, or cybersecurity project.
                </p>
                <a href="https://www.linkedin.com/in/femi-adebayo-a849a92ba/" target="_blank" rel="noopener noreferrer" className="inline-flex py-4 px-12 bg-white text-black font-black text-xs uppercase tracking-widest rounded-full hover:scale-105 transition-all">
                    Contact Me on LinkedIn
                </a>
            </section>
        </div>
    );
}
