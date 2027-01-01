import React from 'react'
import Image from 'next/image'


export const Hero = () => {
    return (
        <div className=''>
            <div className="lg:px-30 px-5 py-10 grid-cols-4 md:px-12 md:py-17 bg-(--backgroundBlue) flex justify-between md:gap-20 md:pt-36">
                <div className='flex flex-col gap-4 md:gap-0 lg:gap-6'>
                    <div className='flex flex-col gap-1 md:gap-0 lg::gap-4'>
                        <p className='text-(--red) font-semibold tracking-wider text-[12px] md:text-[16px]'>01 / FILTRACIÓN DE AGUA</p>
                        <h1 className='text-(--blue) text-[28px] md:text-[34px] lg:text-[67px] font-extrabold leading-8 md:leading-18'>Agua limpia para tu hogar y tu negocio</h1>
                    </div>

                    <div className='flex flex-col gap-3'>
                        <p className='text-(--textGray) text-[16px] md:text-lg'>Encuentra el purificador adecuado para beber, cocinar y atender a tus clientes con agua filtrada.</p>
                        <button className='bg-(--red) text-white text-[14px] md:text-md lg:text-[18px] rounded-[7px] px-3 py-1.5 md:px-3 md:py-2 lg:px-4.75 lg:py-3 flex gap-2.5 self-start'>
                            <a href="#Productos" className='font-medium'>Explorar productos</a>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-move-right preview-icon text-white"><path d="m18 8 4 4-4 4"/><path d="M2 12h20"/></svg>
                        </button>
                    </div>
                </div>

                <Image 
                    className='hidden lg:block shrink-0 border-red-600 object-contain h-110 w-150 rounded-[26px]'
                    src="/images/general/pramod-tiwari-TVjA5KPifZ8-unsplash.jpg"
                    alt='imagen logo'
                    width={100}
                    height={20}
                />
            </div>

            <div className='bg-(--blue) lg:px-30 px-5 md:px-12 py-6 flex flex-wrap justify-around md:justify-between text-[12px] md:text-md lg:text-[18px]'>
                <div className='flex gap-2 '>
                    <p className='text-(--textBlue) font-semibold'>0 2</p>
                    <p className='text-white font-medium'>Para el hogar y el negocio</p>
                </div>

                <div className='flex gap-2'>
                    <p className='text-(--textBlue) font-semibold'>0 3</p>
                    <p className='text-white font-medium'>Opciones de instalación</p>
                </div>

                <div className='flex gap-2'>
                    <p className='text-(--textBlue) font-semibold'>0 4</p>
                    <p className='text-white font-medium'>Asesoría y mantenimiento</p>
                </div>
            </div>
        </div>
    )
}
