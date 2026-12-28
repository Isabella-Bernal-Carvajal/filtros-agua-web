import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-white h-20 w-full grid grid-cols-3  items-center justify-around px-30 fixed z-50 top-0'>
            <Image 
                className='shrink-0 border-red-600 object-contain h-16 w-36'
                src="/images/logo/logo.png"
                alt='imagen logo'
                width={100}
                height={20}
            />

            <nav className='flex text-(--textDarkBlue) items-center justify-between w-full font-medium'>
                <a href="#Inicio">Inicio</a>
                <a href="#Nosotros">Nosotros</a>
                <a href="#Beneficios">Beneficios</a>
                <a href="#Productos">Productos</a>
                <a href="#Servicios">Servicios</a>
            </nav>

            <button className='bg-(--red) text-white rounded-[7px] px-4.75 py-3 flex gap-2.5 justify-self-end'>
                <a href="#Contacto">Asesoría</a>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-arrow-up-right preview-icon text-white"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
            </button>
        </nav>
    ) 
}

export default Navbar