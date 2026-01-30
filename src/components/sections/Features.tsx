import { motion } from "framer-motion";
import { Gavel, ShieldAlert, Users } from "lucide-react";

const features = [
    {
        icon: Gavel,
        title: "Defensa Penal",
        desc: "Representación inmediata en casos de urgencia y litigio estratégico. Defensa técnica especializada en sistema acusatorio."
    },
    {
        icon: ShieldAlert,
        title: "Juicio de Amparo",
        desc: "Protección federal contra actos de autoridad, detenciones arbitrarias y violaciones de derechos fundamentales."
    },
    {
        icon: Users,
        title: "Derecho Familiar",
        desc: "Resolución de conflictos patrimoniales, divorcios y custodia con discreción absoluta y enfoque conciliatorio."
    }
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#050505] text-white relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif text-[#D4AF37]">Áreas de Práctica</h2>
                    <div className="h-1 w-24 bg-[#D4AF37] mx-auto rounded-full opacity-50" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="group p-8 bg-zinc-900/20 backdrop-blur-sm rounded-none border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-500"
                        >
                            <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-8 text-[#D4AF37] group-hover:scale-110 transition-transform duration-500">
                                <feature.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-2xl font-serif font-semibold mb-4 text-zinc-100">{feature.title}</h3>
                            <p className="text-zinc-400 leading-relaxed font-light">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}