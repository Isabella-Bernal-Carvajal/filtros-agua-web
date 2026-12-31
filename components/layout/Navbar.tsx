
"use client";

import { motion, useScroll } from "framer-motion";
import { useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <motion.div
            className={`hidden fixed top-0 left-0 z-50 h-20 w-full
            md:grid md:grid-cols-3 items-center lg:justify-around md:px-10 lg:px-30
            transition-all duration-500
            ${
                isScrolled
                    ? "bg-white/90 shadow-md py-2"
                    : "bg-white py-3"
            }`}
        >
            {/* Línea inferior */}
            <div
                className={`absolute bottom-0 left-0 h-0.5 w-full
                bg-linear-to-r from-red-600 via-rose-400 to-red-600
                transition-all duration-700 origin-center
                ${
                    isScrolled
                        ? "scale-x-100 opacity-100"
                        : "scale-x-0 opacity-0"
                }`}
            />

            {/* Logo */}
            <Image
                className="shrink-0 object-contain h-16 w-36"
                src="/images/logo/logo.png"
                alt="Imagen logo"
                width={300}
                height={100}
                priority
            />

            {/* Enlaces */}
            <div className="flex text-(--textDarkBlue) items-center gap-6 lg:justify-between w-full font-medium">
                <a href="#Inicio">Inicio</a>
                <a href="#Nosotros">Nosotros</a>
                <a href="#Beneficios">Beneficios</a>
                <a href="#Productos">Productos</a>
                <a href="#Servicios">Servicios</a>
            </div>

            {/* Botón */}
            <a
                href="#contacto"
                className="bg-(--red) text-white font-semibold text-sm tracking-wider rounded-[7px] px-4 py-2 flex gap-2.5 items-center justify-self-end"
            >
                Asesoría ↗
            </a>
        </motion.div>
    );
};

export default Navbar;
