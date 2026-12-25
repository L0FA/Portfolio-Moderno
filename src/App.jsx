import { Navbar } from "@/layout/Navbar";
import { Footer } from "@/layout/Footer";
import { ScrollThread } from "@/components/ScrollThread";
import { Hero } from "@/sections/Hero";
import { Proyectos } from "@/sections/Proyectos";
import { Experiencia } from "@/sections/Experiencia";
import { Acerca_De } from "@/sections/Acerca_De";
import { Testimonios } from "@/sections/Testimonios";
import { Contacto } from "@/sections/Contacto";

const App = () => (
  <>
    <a href="#proyectos" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
      Saltar al contenido
    </a>
    {/* Fondo animado de todo el sitio (estilos en index.css) */}
    <div aria-hidden="true" className="aurora">
      <span />
    </div>
    <Navbar />
    <main className="relative">
      <ScrollThread />
      <Hero />
      <Proyectos />
      <Acerca_De />
      <Experiencia />
      <Testimonios />
      <Contacto />
    </main>
    <Footer />
  </>
);

export default App;
