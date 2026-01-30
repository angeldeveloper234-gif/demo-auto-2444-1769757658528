import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        q: "¿Qué debo hacer si recibo un citatorio del Ministerio Público?",
        a: "Es crucial no declarar sin la presencia de su abogado defensor. Contáctenos inmediatamente para revisar el expediente y preparar su estrategia legal.",
    },
    {
        q: "¿Manejan casos fuera de Pachuca?",
        a: "Sí, tenemos capacidad operativa en todo el estado de Hidalgo y zona metropolitana, así como alianzas estratégicas a nivel nacional para asuntos federales.",
    },
    {
        q: "¿Cómo se determinan los honorarios?",
        a: "Dependiendo de la complejidad del caso. Ofrecemos esquemas de pago por etapa procesal, iguala mensual para empresas o pago único en trámites sencillos.",
    },
    {
        q: "¿La consulta inicial tiene costo?",
        a: "Sí, tiene un costo de recuperación de $800 MXN, los cuales se bonifican si decide contratar nuestros servicios de representación.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-32 bg-[#050505] text-white px-4 border-t border-white/5">
            <div className="container mx-auto max-w-3xl">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 font-serif text-[#D4AF37]">Preguntas Frecuentes</h2>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border-b border-white/10 bg-transparent">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="flex items-center justify-between w-full py-6 text-left hover:text-[#D4AF37] transition-colors"
                            >
                                <span className="text-lg font-medium pr-8 font-serif text-zinc-200">{faq.q}</span>
                                {openIndex === i ? <Minus className="w-5 h-5 flex-shrink-0 text-[#D4AF37]" /> : <Plus className="w-5 h-5 flex-shrink-0 text-zinc-500" />}
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="pb-6 text-zinc-400 leading-relaxed font-light">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}