import ProductsCard from '@/components/ui/ProductsCard'
import React from 'react'

export const Products = () => {
    return (
        <div className='bg-white lg:px-30 md:px-12 md:py-22 px-5 py-10 gap-5 md:gap-9'>
            
            <div className='flex flex-col gap-5'>
                <p className='text-(--red) font-semibold tracking-wider text-[12px] md:text-[16px]'>04 / PRODUCTOS</p>
                
                <div className='flex justify-between items-center '>
                    <div className='flex flex-col lg:gap-5'>
                        <h2 className='text-[22px] md:text-[24px] lg:text-[46px] text-(--blue) font-extrabold leading-7'>Nuestra línea de purificadores y filtros</h2>
                        <p className='text-(--textGray) text-[16px] md:text-lg'>Opciones destacadas para distintos espacios y rutinas.</p>
                    </div>

                    <button className='hidden bg-(--red) text-white rounded-[7px] px-4.75 py-3 lg:flex gap-2.5 items-center cursor-pointer self-end'>
                        Ver más
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-circle-chevron-right preview-icon"><circle cx="12" cy="12" r="10"/><path d="m10 8 4 4-4 4"/></svg>
                    </button>
                </div>
            </div>

            <div className='flex flex-col items-center justify-center'>
                <div className='py-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                    <ProductsCard 
                    photoSrc='/images/general/pixa-karma-ohDusJpJVzs-unsplash.jpg'
                    alt='imagen logo'
                    category='filtro'
                    title='Producto 1'
                    description='aaaaaaaaaaaaaa'
                    price='11'
                    />

                    <ProductsCard 
                    photoSrc='/images/general/pixa-karma-ohDusJpJVzs-unsplash.jpg'
                    alt='imagen logo'
                    category='filtro'
                    title='Producto 1'
                    description='aaaaaaaaaaaaaa'
                    price='11'
                    />
                    
                    <ProductsCard 
                    photoSrc='/images/general/pixa-karma-ohDusJpJVzs-unsplash.jpg'
                    alt='imagen logo'
                    category='filtro'
                    title='Producto 1'
                    description='aaaaaaaaaaaaaa'
                    price='11'
                    />

                    <ProductsCard 
                    photoSrc='/images/general/pixa-karma-ohDusJpJVzs-unsplash.jpg'
                    alt='imagen logo'
                    category='filtro'
                    title='Producto 1'
                    description='aaaaaaaaaaaaaa'
                    price='11'
                    />
                </div>

                <div className='flex items-center'>
                    <button className='lg:hidden bg-(--red) text-white rounded-[7px] text-[14px] md:text-[16px] px-3 md:px-4 py-1.5 flex gap-2.5 items-center cursor-pointer self-end'>
                        Ver más
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-circle-chevron-right preview-icon"><circle cx="12" cy="12" r="10"/><path d="m10 8 4 4-4 4"/></svg>
                    </button>
                </div>
            </div>
        </div>
    )
}
