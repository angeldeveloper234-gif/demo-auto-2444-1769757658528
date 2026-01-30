import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin, Phone, Mail } from "lucide-react";

const schema = z.object({
    name: z.string().min(2, "El nombre es requerido"),
    email: z.string().email("Email inválido"),
    message: z.string().min(10, "El mensaje debe ser detallado"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: FormData) => {
        console.log(data);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert("Mensaje enviado. Nos pondremos en contacto a la brevedad.");
    };

    return (
        <section id="contact" className="py-32 bg-[#050505] text-white border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold font-serif mb-8 text-[#D4AF37]">Atención Inmediata</h2>
                        <p className="text-zinc-400 mb-12 font-light leading-relaxed">
                            Su libertad y patrimonio requieren una defensa experta. 
                            Contáctenos para una evaluación confidencial de su caso.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-[#D4AF37] mt-1" />
                                <div>
                                    <h4 className="font-serif text-lg mb-1">Ubicación</h4>
                                    <p className="text-zinc-500">Pachuca de Soto, Hidalgo<br/>Zona Plateada</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-[#D4AF37] mt-1" />
                                <div>
                                    <h4 className="font-serif text-lg mb-1">Teléfono 24/7</h4>
                                    <p className="text-zinc-500">+52 (771) 000-0000</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-[#D4AF37] mt-1" />
                                <div>
                                    <h4 className="font-serif text-lg mb-1">Email</h4>
                                    <p className="text-zinc-500">contacto@zeronlegal.com</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-zinc-900/30 p-8 border border-white/5"
                    >
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-zinc-400">Nombre Completo</label>
                                <input
                                    {...register("name")}
                                    className={cn(
                                        "w-full bg-black border border-zinc-800 px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors text-white",
                                        errors.name && "border-red-500"
                                    )}
                                />
                                {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-zinc-400">Correo Electrónico</label>
                                <input
                                    {...register("email")}
                                    className={cn(
                                        "w-full bg-black border border-zinc-800 px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors text-white",
                                        errors.email && "border-red-500"
                                    )}
                                />
                                {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-zinc-400">Detalles del Caso</label>
                                <textarea
                                    {...register("message")}
                                    rows={4}
                                    className={cn(
                                        "w-full bg-black border border-zinc-800 px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors resize-none text-white",
                                        errors.message && "border-red-500"
                                    )}
                                />
                                {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
                            </div>

                            <Button type="submit" className="w-full bg-[#D4AF37] text-black hover:bg-[#b5952f] rounded-none font-semibold">
                                {isSubmitting ? "Enviando..." : "Solicitar Asesoría"}
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}