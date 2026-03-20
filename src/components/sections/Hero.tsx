import { motion } from "framer-motion";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

interface HeroProps {
    dynamic_city?: string;
    pain_point_headline?: string;
    metric_counter?: number;
}

export function Hero({ dynamic_city, pain_point_headline, metric_counter }: HeroProps) {
    const { dynamicContent, branding } = config;
    const { specialization, city: configCity, localAnchor, stats } = dynamicContent;

    const displayCity = dynamic_city || configCity;
    const displayHeadline = pain_point_headline || specialization.pain;
    const displayProjects = metric_counter || stats.projectsDone;

    return (
        <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#0a0a0b]">
            {/* Background Image with Electric Blue Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2000&auto=format&fit=crop"
                    alt="Taller Técnico"
                    className="w-full h-full object-cover opacity-20 grayscale"
                />
                <div className="absolute inset-0 bg-[#2563EB]/10 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/80 to-transparent" />
                <div className="texture-overlay" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="flex items-center gap-4 mb-8 overflow-hidden">
                        <div className="h-[2px] w-8 bg-[#2563EB]"></div>
                        <p className="text-[#2563EB] font-display text-sm tracking-[0.2em] uppercase font-bold">
                            {branding.slogan}
                        </p>
                    </div>

                    <div className="font-display leading-none mb-10">
                        <h1 className="flex flex-col gap-2">
                            <span className="block text-zinc-400 text-xl md:text-2xl tracking-widest uppercase font-sans">
                                Servicio Técnico en {displayCity}
                            </span>
                            <span className="block text-white text-[56px] md:text-[100px] tracking-tighter uppercase leading-[0.9]">
                                {displayHeadline}
                            </span>
                        </h1>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="max-w-xl mb-12"
                >
                    <p className="text-lg text-zinc-400 font-sans leading-relaxed border-l-2 border-[#2563EB] pl-6">
                        Soluciones técnicas definitivas para {specialization.title}. 
                        Atención prioritaria en <span className="text-white font-medium">{localAnchor}</span>.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-6 items-start sm:items-center"
                >
                    <Button
                        size="lg"
                        className="bg-[#2563EB] text-white hover:bg-[#1d4ed8] rounded-none px-10 py-7 text-sm tracking-widest uppercase font-bold shadow-[0_0_30px_-5px_rgba(37,99,235,0.3)]"
                        onClick={() => window.location.href = '/contact'}
                    >
                        Cotizar Reparación
                        <ArrowRight className="ml-3 w-5 h-5" />
                    </Button>

                    <div className="flex items-center gap-2 text-[10px] text-[#2563EB] uppercase tracking-widest font-bold">
                        <ShieldCheck size={14} />
                        <span>Garantía por Escrito</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-20 flex flex-wrap gap-10"
                >
                    <div className="flex items-center gap-4">
                        <span className="text-4xl md:text-5xl font-display text-white">{displayProjects}+</span>
                        <span className="text-xs text-zinc-500 uppercase tracking-widest font-bold max-w-[80px]">Equipos Reparados</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
