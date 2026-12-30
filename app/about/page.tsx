"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const focusAreas = [
    {
        title: "SIEM & Security Monitoring",
        description: "Wazuh 4.11.1 home-lab deployment, Windows and Linux agent onboarding, Sysmon telemetry, File Integrity Monitoring and alert review.",
        tools: "Wazuh · VMware · Sysmon · Windows · Linux"
    },
    {
        title: "Security Investigation & Assessment",
        description: "Scenario-based SOC investigation practice, vulnerability assessment workflows and controlled web and Android application security learning.",
        tools: "LetsDefend · Greenbone/OpenVAS · Wireshark · DVWA · MobSF"
    },
    {
        title: "Full-Stack Web Development",
        description: "Independent development of web applications and school-management workflows using modern JavaScript and TypeScript technologies.",
        tools: "Next.js · TypeScript · Supabase · PostgreSQL · Tailwind CSS"
    },
    {
        title: "Computer Science Education",
        description: "Part-time university teaching in programming, database management, web development and information technology.",
        tools: "Programming · Databases · Web Development · IT"
    }
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[#050505] text-white pt-32 pb-20">
            <Header />
            <div className="max-w-6xl mx-auto px-6 lg:px-12">
                <section className="mb-24">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 mb-4 block">About</span>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-tight">
                            Femi Adebayo<span className="text-white/40">.</span>
                        </h1>
                        <p className="text-2xl md:text-3xl text-white/80 leading-relaxed font-medium max-w-4xl">
                            Cybersecurity Analyst | SOC Analyst | AI-Assisted Full-Stack Developer
                        </p>
                        <p className="text-lg text-white/60 leading-relaxed max-w-4xl mt-8">
                            I am an IT professional and Computer Science lecturer developing practical skills across cybersecurity operations and full-stack web development. My cybersecurity work includes structured training, internship activities, independent lab projects and simulated investigation scenarios. I document the scope and context of this work so visitors can distinguish controlled exercises from production experience.
                        </p>
                    </motion.div>
                </section>

                <section className="mb-24">
                    <div className="mb-10">
                        <h2 className="text-3xl font-bold tracking-tight">Technical Focus</h2>
                        <p className="text-white/50 mt-3">Tools and areas represented in my training, projects and independent development work.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {focusAreas.map((area, index) => (
                            <motion.article
                                key={area.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08, duration: 0.45 }}
                                className="p-8 rounded-3xl bg-white/5 border border-white/10"
                            >
                                <h3 className="text-xl font-bold mb-4">{area.title}</h3>
                                <p className="text-white/60 leading-relaxed mb-6">{area.description}</p>
                                <p className="text-xs font-semibold uppercase tracking-wider text-white/40">{area.tools}</p>
                            </motion.article>
                        ))}
                    </div>
                </section>

                <section className="p-8 md:p-12 rounded-3xl bg-white/5 border border-white/10">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">Evidence and project context</h2>
                    <p className="text-white/60 leading-relaxed mb-8">
                        Cybersecurity examples on this website are identified as personal lab work or training scenarios where applicable. They should not be interpreted as client engagements, production incident response or independent penetration-testing certifications. Software projects are identified by their actual development status.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link href="/projects" className="inline-flex py-3 px-6 bg-white text-black font-bold text-sm rounded-full hover:bg-white/90 transition-colors">
                            Explore Projects
                        </Link>
                        <a href="https://www.linkedin.com/in/femi-adebayo-a849a92ba/" target="_blank" rel="noreferrer" className="inline-flex py-3 px-6 border border-white/20 text-white font-bold text-sm rounded-full hover:bg-white/10 transition-colors">
                            Connect on LinkedIn
                        </a>
                    </div>
                </section>
            </div>
            <Footer />
        </main>
    );
}
