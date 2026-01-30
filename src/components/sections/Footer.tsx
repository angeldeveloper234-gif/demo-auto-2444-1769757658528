import { Linkedin, Mail, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-[#020202] text-white pt-24 pb-12 border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <a href="/" className="text-3xl font-bold tracking-wider text-white mb-6 inline-block font-serif">
                            ZERON<span className="text-[#D4AF37]">.</span>
                        </a>
                        <p className="text-zinc-500 max-w-sm mb-6 leading-relaxed font-light">
                            Defensa penal estratégica y protección de derechos fundamentales. 
                            Compromiso inquebrantable con la justicia y la verdad.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-zinc-900 border border-white/5 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"><Linkedin className="w-5 h-5" /></a>
                            <a href="#" className="p-2 bg-zinc-900 border border-white/5 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"><Mail className="w-5 h-5" /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-serif font-semibold mb-6 text-[#D4AF37]">Servicios</h4>
                        <ul className="space-y-4 text-zinc-500 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">Defensa Penal</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Amparos</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Derecho Familiar</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Consultoría Corporativa</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif font-semibold mb-6 text-[#D4AF37]">Legal</h4>
                        <ul className="space-y-4 text-zinc-500 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Términos de Servicio</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-xs">
                    <p>© {new Date().getFullYear()} ZERON Firma Legal. Todos los derechos reservados.</p>
                    <p>Pachuca de Soto, Hidalgo, México.</p>
                </div>
            </div>
        </footer>
    );
}