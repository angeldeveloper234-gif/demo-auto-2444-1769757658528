import { motion } from "framer-motion";
import { ArrowRight, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/TextReveal";
import { BookingModal } from "@/components/features/BookingModal";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 bg-[#050505] text-white">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-[#050505] to-[#050505] pointer-events-none" />
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />

            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="mb-8"
                >
                    <Scale className="w-12 h-12 text-[#D4AF37] opacity-80" />
                </motion.div>

                <TextReveal 
                    as="h1" 
                    className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 font-serif text-white justify-center"
                >
                    Defensa Penal y Estrategia Jurídica
                </TextReveal>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-2xl text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed font-light"
                >
                    Representación legal de alto nivel en Pachuca. Especialistas en litigio penal, amparos y protección patrimonial con absoluta discreción.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-6 items-center"
                >
                    <BookingModal 
                        trigger={
                            <Button size="lg" className="bg-[#D4AF37] text-black hover:bg-[#b5952f] border-none px-8 text-lg min-w-[200px]">
                                Consulta Prioritaria
                            </Button>
                        }
                    />
                    <Button size="lg" variant="outline" className="border-zinc-700 text-zinc-300 hover:bg-white/5 hover:text-white min-w-[200px]" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
                        Conocer Áreas
                        <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}