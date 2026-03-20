import { motion } from "framer-motion";
import { Menu, X, Cpu } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const { branding } = config;

    const links = [
        { href: "/", label: "INICIO" },
        { href: "/services", label: "SERVICIOS" },
        { href: "/about", label: "NOSOTROS" },
        { href: "/contact", label: "CONTACTO" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0b]/90 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-[#2563EB]/10 border border-[#2563EB]/50 flex items-center justify-center group-hover:bg-[#2563EB] transition-colors">
                        <Cpu size={20} className="text-[#2563EB] group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-lg font-bold tracking-tighter text-white uppercase leading-none">
                            {branding.name.split('-')[0]}
                        </span>
                        <span className="text-[10px] text-zinc-500 tracking-widest uppercase">
                            {branding.name.split('-')[1] || 'MX'}
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-10">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={`text-xs font-mono tracking-widest transition-colors uppercase ${ 
                                location.pathname === link.href ? 'text-[#2563EB]' : 'text-zinc-400 hover:text-white'
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link to="/contact">
                        <Button
                            variant="outline"
                            className="border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white rounded-none px-6 py-2 tracking-widest text-xs font-mono"
                        >
                            COTIZAR
                        </Button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-[#0a0a0b] border-b border-white/10"
                >
                    <div className="flex flex-col p-6 gap-6">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                className={`text-sm font-mono tracking-widest uppercase ${
                                    location.pathname === link.href ? 'text-[#2563EB]' : 'text-zinc-400 hover:text-white'
                                }`}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link to="/contact" onClick={() => setIsOpen(false)}>
                            <Button
                                variant="default"
                                className="bg-[#2563EB] text-white rounded-none tracking-widest text-xs w-full py-4 font-mono"
                            >
                                SOLICITAR COTIZACIÓN
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            )}
        </nav>
    );
}
