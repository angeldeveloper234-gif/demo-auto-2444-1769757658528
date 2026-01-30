import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/features/BookingModal";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { href: "#features", label: "Áreas de Práctica" },
        { href: "#testimonials", label: "Testimonios" },
        { href: "#pricing", label: "Honorarios" },
        { href: "#contact", label: "Contacto" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/90 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                <a href="#" className="text-2xl font-bold tracking-wider text-white font-serif">
                    ZERON<span className="text-[#D4AF37]">.</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-zinc-400 hover:text-[#D4AF37] transition-colors uppercase tracking-wide"
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className="flex items-center gap-4 ml-4">
                        <BookingModal 
                            trigger={
                                <Button className="bg-[#D4AF37] text-black hover:bg-[#b5952f] border-none font-semibold">
                                    Agendar Cita
                                </Button>
                            }
                        />
                    </div>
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
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="md:hidden absolute top-20 left-0 right-0 bg-[#050505] border-b border-white/10 p-6 flex flex-col gap-6 shadow-2xl"
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-lg font-medium text-zinc-300 hover:text-[#D4AF37] transition-colors font-serif"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <BookingModal 
                        trigger={
                            <Button className="w-full bg-[#D4AF37] text-black hover:bg-[#b5952f]">
                                Agendar Cita
                            </Button>
                        }
                    />
                </motion.div>
            )}
        </nav>
    );
}