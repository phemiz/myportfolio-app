import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#050505] text-white pt-32 pb-20">
            <Header />
            <div className="max-w-4xl mx-auto px-6 lg:px-12">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 mb-4 block">Contact</span>
                <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">Let&apos;s Connect<span className="text-white/40">.</span></h1>
                <p className="text-xl text-white/60 leading-relaxed max-w-2xl mb-12">
                    For cybersecurity, IT, teaching and web-development opportunities, please contact me through my professional profiles.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <a href="https://www.linkedin.com/in/femi-adebayo-a849a92ba/" target="_blank" rel="noreferrer" className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                        <span className="text-sm text-white/40 uppercase tracking-widest font-bold">Professional Network</span>
                        <h2 className="text-2xl font-bold mt-3">LinkedIn</h2>
                        <p className="text-white/50 text-sm mt-3">Connect and send a professional message.</p>
                    </a>
                    <a href="https://github.com/phemiz" target="_blank" rel="noreferrer" className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                        <span className="text-sm text-white/40 uppercase tracking-widest font-bold">Code & Projects</span>
                        <h2 className="text-2xl font-bold mt-3">GitHub</h2>
                        <p className="text-white/50 text-sm mt-3">Explore repositories and technical work.</p>
                    </a>
                </div>
                <p className="text-sm text-white/40 mt-10">
                    The website contact form is not currently connected to an email delivery service. Please use LinkedIn for direct enquiries.
                </p>
            </div>
            <Footer />
        </main>
    );
}
