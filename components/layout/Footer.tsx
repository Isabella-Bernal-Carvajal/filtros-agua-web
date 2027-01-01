import React from 'react'
import Image from 'next/image'


export const Footer = () => {
    return (
        <footer className='py-7.5 bg-(--blue) lg:px-30 md:px-12 px-5'>
            <div className='flex flex-col gap-3 md:grid md:grid-cols-3 items-center justify-around w-ful pb-5'>
                <Image 
                    className='shrink-0 object-contain md:h-12 md:w-30 lg:h-16 lg:w-36'
                    src="/images/logo/logo.png"
                    alt='imagen logo'
                    width={100}
                    height={20}
                />

                <p className='text-(--textBlue) text-center text-lg leading-5'>
                    Brindamos servicios de purificación de agua para hogares y negocios
                </p>

                <div className='flex text-center gap-2.5 justify-end-safe w-full items-center'>
                    <a href="#Inicio">Inicio</a>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-arrow-up-right preview-icon text-white"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
                </div>
            </div>

            <hr className='h-1.5 text-(--textBlue)'/>
            <p className='text-(--textBlue) text-center text-xs pt-5'>© 2026 Purificadores de agua JOBEM. Todos los derechos reservados.</p>
        </footer>
    )
}
