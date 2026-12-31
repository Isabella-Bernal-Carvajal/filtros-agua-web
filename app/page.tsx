import { Footer } from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { AboutUs } from "@/components/sections/AboutUs";
import { Beneficios } from "@/components/sections/Beneficios";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { Services } from "@/components/sections/Services";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col flex-1 font-sans bg-gray-300">
      <Navbar></Navbar>

      <main>
        <section id="Inicio">
          <Hero/>
        </section>

        <section id="Nosotros">
          <AboutUs/>
        </section>

        <section id="Beneficios">
          <Beneficios/>
        </section>

        <section id="Productos">
          <Products/>
        </section>

        <section id="Servicios">
          <Services/>
        </section>

        <section id="Contacto">
          <Contact/>
        </section>
      </main>
      
      <Footer></Footer>
    </div>
  );
}
