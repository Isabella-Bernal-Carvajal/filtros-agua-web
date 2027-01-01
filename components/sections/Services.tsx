import Cards from '@/components/ui/Cards'
import React from 'react'

export const Services = () => {
    return (
        <div className='lg:px-30 md:px-12 md:py-22 px-5 py-10 bg-(--backgroundBlue) flex flex-col gap-8'>
            <div className='flex flex-col gap-2'>
                <p className='text-(--red) font-semibold tracking-wider text-sm'>05 / SERVICIOS POSVENTA</p>
                <h2 className='text-[46px] text-(--blue) font-extrabold leading-16'>Te acompañamos después de tu compra</h2>
                <p className='text-(--textGray)'>Desde la instalación hasta el cambio de cartuchos.</p>
            </div>

            <div className='grid lg:grid-cols-3 gap-6'>
                <Cards number='01' title='Instalación' description='Revisa la conexión y el espacio que necesita tu equipo.'/>
                <Cards number='02' title='Mantenimiento' description='Consulta cuándo limpiar el equipo y cambiar sus cartuchos.'/>
                <Cards number='03' title='Repuestos' description='Encuentra los cartuchos compatibles con tu purificador.'/>
            </div>
        </div>
    )
}
