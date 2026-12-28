import React from 'react'
import Image from 'next/image'


export const Hero = () => {
    return (
        <div>
            <div className='px-30 py-17 bg-(--backgroundBlue) flex justify-between gap-20 pt-36'>
                <div className='flex flex-col gap-5'>
                    <div className='flex flex-col gap-5'>
                        <p className='text-(--red) font-semibold tracking-wider text-sm'>01 / FILTRACIÓN DE AGUA</p>
                        <h1 className='text-(--blue) text-[67px] font-extrabold leading-20'>Agua limpia para tu hogar y tu negocio</h1>
                        <p className='text-(--textGray) text-[18px]'>Encuentra el purificador adecuado para beber, cocinar y atender a tus clientes con agua filtrada.</p>
                    </div>

                    <button className='bg-(--red) text-white rounded-[7px] px-4.75 py-3 flex gap-2.5 self-start'>
                        Explorar productos
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-move-right preview-icon text-white"><path d="m18 8 4 4-4 4"/><path d="M2 12h20"/></svg>
                    </button>
                </div>

                <Image 
                    className='shrink-0 border-red-600 object-contain h-110 w-150 rounded-[26px]'
                    src="/images/general/pramod-tiwari-TVjA5KPifZ8-unsplash.jpg"
                    alt='imagen logo'
                    width={100}
                    height={20}
                />
            </div>

            <div className='bg-(--blue) py-6 flex justify-around'>
                <div className='flex gap-2'>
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
