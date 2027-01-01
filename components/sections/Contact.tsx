import React from 'react'

export const Contact = () => {
    return (
        <div className='bg-white lg:py-17 lg:px-30 md:px-12 px-5 py-10 flex justify-between'>
            {/* <div>
                <p className='text-(--red) font-semibold tracking-wider text-sm'>06 / ASESORÍA</p>
                <h2 className='text-[37px] text-(--blue) font-extrabold leading-16'>¿Qué filtro te conviene?</h2>
                <p className='text-(--textGray)'>Antes de elegir, compara el espacio disponible, el uso diario y el tipo de instalación.</p>
            </div>

            <div className='flex flex-wrap'>
                <div className='flex gap-2 items-center'>
                    <div className='p-2 bg-indigo-100 rounded-[14px] self-start'>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#d13b2e"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            
                            >
                            <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
                            <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
                        </svg>
                    </div>

                    WhatsApp
                </div>
            </div> */}

            <div className='bg-(--blue) px-6 py-8 rounded-2xl flex flex-col gap-3.5'>
                <p className='text-(--textBlue) font-semibold tracking-wider text-[12px] md:text-[16px]'>06 / ASESORÍA</p>
                <h2 className='text-[22px] md:text-[24px] lg:text-[40px] text-white font-extrabold leading-7 md:leading-8 lg:leading-12 w-[70%]'>¿Estás interesado en tener nuestros servicios de instalación y mantenimiento?</h2>
                <p className='text-white text-[16px] md:text-lg'>Te acompañamos después de tu compra, desde la instalación hasta el cambio de cartuchos.</p>
            </div>
        </div>
    )
}
