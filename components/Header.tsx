import Link from "next/link";

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-black/50 border-b border-white/10 transition-all duration-300">
            <div className="flex items-center">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 flex-shrink-0 rounded-xl border border-white/20 bg-white/5 flex items-center justify-center text-sm font-black tracking-tight text-white group-hover:bg-white group-hover:text-black transition-colors">
                        FA
                    </div>
                    <span className="text-xl font-bold tracking-tighter text-white group-hover:text-white/80 transition-colors leading-tight">
                        Femi Adebayo
                    </span>
                </Link>
            </div>
            <nav className="hidden md:flex items-center gap-8">
                <Link href="/projects" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                    Projects
                </Link>
                <Link href="/about" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                    About
                </Link>
                <Link href="/contact" className="text-sm font-medium px-4 py-2 rounded-full bg-white text-black hover:bg-white/90 transition-colors">
                    Contact
                </Link>
            </nav>
            <div className="md:hidden">
                <Link href="/projects" className="text-white/70 text-sm">Projects</Link>
            </div>
        </header>
    );
}
