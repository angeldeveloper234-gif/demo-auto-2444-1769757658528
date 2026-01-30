import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

// --- CONFIGURATION VARIABLES ---
const DISCLAIMER_TITLE = "Aviso Legal Importante";
const DISCLAIMER_BODY = `
  La información contenida en este sitio web tiene fines únicamente informativos y no constituye asesoría legal.
  El uso de este sitio no crea una relación abogado-cliente. Para obtener asesoría legal sobre su caso específico,
  por favor contáctenos directamente para agendar una consulta profesional.
`;
const REQUIRE_ACCEPTANCE = false;

export function DisclaimerModal() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const hasSeen = sessionStorage.getItem("seen-disclaimer");
        if (!hasSeen) {
            setIsOpen(true);
        }
    }, []);

    const handleClose = () => {
        sessionStorage.setItem("seen-disclaimer", "true");
        setIsOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 shadow-2xl"
                    >
                        <div className="flex items-center gap-3 mb-4 text-[#002366]">
                            <AlertTriangle className="w-6 h-6" />
                            <h3 className="text-xl font-bold">{DISCLAIMER_TITLE}</h3>
                        </div>

                        <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                            {DISCLAIMER_BODY}
                        </p>

                        <div className="flex justify-end gap-3">
                            {!REQUIRE_ACCEPTANCE && (
                                <Button variant="ghost" onClick={handleClose} className="text-slate-500 hover:text-slate-900">
                                    Cerrar
                                </Button>
                            )}
                            <Button variant="primary" onClick={handleClose} className="bg-[#002366] text-white hover:bg-blue-900">
                                Entendido
                            </Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}