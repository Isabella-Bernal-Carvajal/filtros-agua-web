import React from 'react'
import Image from 'next/image'


export const AboutUs = () => {
    return (
        <div className='bg-white lg:px-30 md:px-12 md:py-22 px-5 py-10 flex gap-14 lg:gap-20 items-center'>
            <Image 
                className='hidden md:block shrink-0 md:h-60 md:w-80 lg:h-94 lg:w-136'
                src="/images/general/pixa-karma-ohDusJpJVzs-unsplash.jpg"
                alt='imagen logo'
                width={100}
                height={20}
            />

            <div className='flex flex-col justify-center gap-5 lg:gap-7'>
                
                <div className='flex flex-col gap-2'>
                    <p className='text-(--red) font-semibold tracking-wider text-[12px] md:text-[16px]'>02 / QUIÉNES SOMOS</p>
                    <div>
                        <h2 className='text-[22px] md:text-[24px] lg:text-[46px] text-(--blue) font-extrabold leading-8 lg:leading-14'>Te ayudamos a elegir tu filtro</h2>
                        <p className='text-(--textGray) text-[16px] md:text-lg'>El espacio, la fuente de agua y el consumo diario importan. En Jobem filtros te orientamos para elegir un equipo que se ajuste a tu rutina.</p>
                    </div>
                </div>
                
                <div className='hidden lg:flex gap-16'>
                    <div className='flex flex-col gap-1'>
                        <div className='flex gap-2 text-(--blue)'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-doghouse preview-icon "><path d="m2 9.718 8.82-6.333a2 2 0 0 1 2.36 0L22 9.718"/><path d="m20 8.282-1.007 10.902A2 2 0 0 1 17 21H7a2 2 0 0 1-1.992-1.816L4 8.282"/><path d="M8.5 9.938a7 7 0 0 1 7 0"/><path d="M9 21v-5a3 3 0 0 1 6 0v5"/></svg>
                            <p className='font-bold tracking-wider text-lg'>Hogares</p>
                        </div>
                        <p className='text-(--textGray) text-lg'>Cocinas y apartamentos</p>
                    </div>

                    <div className='flex flex-col gap-1'>
                        <div className='flex gap-2 text-(--blue)'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-handshake preview-icon"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>
                            <p className='font-bold tracking-wider text-lg'>Negocios</p>
                        </div>
                        <p className='text-(--textGray) text-[16px] text-lg'>Oficinas, cafés y restaurantes</p>
                    </div>
                </div>


                {/* MY VERSION IN MOVILE DEVICES */}
                <div className='lg:hidden flex flex-col gap-1.5'>
                    <div className='flex flex-col gap-1 p-3 rounded-2xl bg-[#e8f3fc]'>
                        <div className='flex items-center gap-2 text-(--blue)'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-doghouse preview-icon "><path d="m2 9.718 8.82-6.333a2 2 0 0 1 2.36 0L22 9.718"/><path d="m20 8.282-1.007 10.902A2 2 0 0 1 17 21H7a2 2 0 0 1-1.992-1.816L4 8.282"/><path d="M8.5 9.938a7 7 0 0 1 7 0"/><path d="M9 21v-5a3 3 0 0 1 6 0v5"/></svg>
                            <div className='flex flex-col'>
                                <p className='font-bold tracking-wider'>Hogares</p>
                                <p className='text-(--textGray) text-sm'>Cocinas y apartamentos</p>
                            </div>
                        </div>
                        
                    </div>

                    <div className='flex flex-col gap-1 p-3 rounded-2xl  bg-[#e8f3fc]'>
                        <div className='flex items-center gap-2 text-(--blue)'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-handshake preview-icon"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>
                            <div className='flex flex-col'>
                                <p className='font-bold tracking-wider'>Negocios</p>
                            <p className='text-(--textGray) text-sm'>Oficinas, cafés y restaurantes</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
