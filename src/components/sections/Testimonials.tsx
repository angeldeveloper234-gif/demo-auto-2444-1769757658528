import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        quote: "Su capacidad estratégica en el juicio oral fue determinante para mi libertad. Profesionalismo absoluto.",
        author: "Roberto M.",
        role: "Empresario",
    },
    {
        quote: "Lograron resolver un conflicto familiar complejo con total discreción y eficiencia. Altamente recomendados.",
        author: "Ana Sofía L.",
        role: "Cliente Particular",
    },
    {
        quote: "La asesoría preventiva de ZERON ha blindado nuestra empresa contra riesgos legales significativos.",
        author: "Ing. Carlos D.",
        role: "Director General",
    },
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-32 bg-[#050505] text-white px-4 border-t border-white/5">
            <div className="container mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-center mb-20 font-serif text-[#D4AF37]"
                >
                    Testimonios
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-10 bg-zinc-900/20 border border-white/5 relative group hover:border-[#D4AF37]/20 transition-colors"
                        >
                            <Quote className="w-8 h-8 text-[#D4AF37]/20 mb-6 absolute top-8 right-8" />
                            <p className="text-lg text-zinc-300 mb-8 leading-relaxed font-light italic">"{t.quote}"</p>
                            <div>
                                <div className="font-serif font-semibold text-white">{t.author}</div>
                                <div className="text-xs text-[#D4AF37] uppercase tracking-wider">{t.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}