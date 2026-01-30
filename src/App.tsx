import {
    Navbar,
    Hero,
    Features,
    Testimonials,
    Pricing,
    FAQ,
    Contact,
    Footer
} from "@/components/sections";
import {
    WhatsAppFloat,
    CookieConsent,
    DisclaimerModal,
    CustomCursor,
    StickyCallBar
} from "@/components/features";

function App() {
    return (
        <main className="bg-[#050505] text-zinc-100 relative selection:bg-[#D4AF37] selection:text-black">
            <Navbar />
            <Hero />
            <Features />
            <Testimonials />
            <Pricing />
            <FAQ />
            <Contact />
            <Footer />

            {/* Floating Widgets */}
            <WhatsAppFloat />
            <StickyCallBar />
            <CookieConsent />
            <CustomCursor />
            <DisclaimerModal />
        </main>
    );
}

export default App;