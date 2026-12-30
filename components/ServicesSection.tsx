"use client";

import { motion } from "framer-motion";

const serviceMap: Record<string, { title: string; description: string }[]> = {
    cyber: [
        {
            title: "SIEM & Security Monitoring",
            description: "Hands-on Wazuh home-lab work covering manager and agent connectivity, Windows and Linux telemetry, Sysmon events, File Integrity Monitoring and alert review."
        },
        {
            title: "Vulnerability Assessment",
            description: "Controlled Greenbone/OpenVAS learning exercises focused on scanner setup, assessment workflows and understanding findings for remediation."
        },
        {
            title: "Threat & Web Security Investigation",
            description: "Scenario-based investigation practice through LetsDefend and controlled web-security labs using tools such as Wireshark and DVWA."
        }
    ],
    dev: [
        {
            title: "Full-Stack Web Development",
            description: "Building web applications with Next.js, React and TypeScript, with attention to clear user workflows and maintainable interfaces."
        },
        {
            title: "Database-Backed Applications",
            description: "Developing application features with PostgreSQL and Supabase, including authentication and row-level access controls where implemented."
        },
        {
            title: "AI-Assisted Development",
            description: "Using AI-assisted development tools to support planning, implementation, debugging and documentation while reviewing the resulting code."
        }
    ],
    marketing: [
        {
            title: "Website & Search Visibility",
            description: "Practical website content and SEO work focused on clear information architecture, useful content and discoverability."
        },
        {
            title: "Digital Content",
            description: "Planning and creating written and video content for online audiences and digital platforms."
        },
        {
            title: "Digital Communication",
            description: "Connecting technical products and services with audiences through clear messaging and practical demonstrations."
        }
    ],
    default: [
        {
            title: "Cybersecurity Practice",
            description: "Documented training and controlled lab work in SIEM monitoring, alert investigation, vulnerability assessment and web security."
        },
        {
            title: "Full-Stack Development",
            description: "Independent web application development using Next.js, TypeScript, Supabase and PostgreSQL."
        },
        {
            title: "Computer Science Education",
            description: "Teaching and explaining programming, database management and information technology concepts to undergraduate learners."
        }
    ]
};

export function ServicesSection({ role = "default" }: { role?: string }) {
    const services = serviceMap[role] || serviceMap.default;

    return (
        <section className="relative z-10 py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
            <div className="mb-16 text-center">
                <h2 className="text-3xl font-bold mb-4 tracking-tight">
                    Practical <span className="text-white/40">Skills & Experience</span>
                </h2>
                <p className="text-white/60 max-w-2xl mx-auto">
                    A transparent overview of my hands-on learning, independent development and teaching experience.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.map((service, idx) => (
                    <motion.div
                        key={`${role}-${idx}`}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1, duration: 0.5 }}
                        whileHover={{ y: -5 }}
                        className="group p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
                    >
                        <div className="w-12 h-1 rounded-full bg-white/50 mb-6 group-hover:w-16 transition-all duration-300" />
                        <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                        <p className="text-white/60 leading-relaxed text-sm">{service.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
