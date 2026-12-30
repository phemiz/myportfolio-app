"use client";

import { motion } from "framer-motion";

const evidenceAreas = [
    {
        title: "SIEM & Endpoint Monitoring",
        description: "Wazuh 4.11.1 home-lab work with Windows and Linux agents, Sysmon telemetry, File Integrity Monitoring and alert review.",
        context: "Personal lab"
    },
    {
        title: "SOC Investigation Practice",
        description: "LetsDefend simulated investigation scenarios involving security alerts and suspicious web activity.",
        context: "Training scenarios"
    },
    {
        title: "Vulnerability & Application Security",
        description: "Greenbone/OpenVAS assessment workflow practice, DVWA web-security exercises and Android application assessment learning.",
        context: "Controlled labs"
    }
];

export function TestimonialsSection() {
    return (
        <section className="relative z-10 py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden border-t border-white/5">
            <div className="max-w-3xl mb-12">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-4 block">Project Evidence</span>
                <h2 className="text-4xl md:text-5xl font-black mb-5 tracking-tighter leading-tight">
                    Practical work. <span className="text-white/40">Clear context.</span>
                </h2>
                <p className="text-white/60 leading-relaxed">
                    The examples below describe personal lab work and structured training scenarios. They are not presented as production incidents, client engagements or enterprise SOC employment.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {evidenceAreas.map((item, index) => (
                    <motion.article
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.45 }}
                        className="p-8 rounded-3xl bg-white/5 border border-white/10"
                    >
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">{item.context}</span>
                        <h3 className="text-xl font-bold text-white mt-4 mb-4">{item.title}</h3>
                        <p className="text-sm text-white/60 leading-relaxed">{item.description}</p>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}
