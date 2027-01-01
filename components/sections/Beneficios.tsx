import Cards from '@/components/ui/Cards'
import React from 'react'

export const Beneficios = () => {
    return (
        <div className='lg:px-30 md:px-12 md:py-22 px-5 py-10 bg-(--backgroundBlue) flex flex-col gap-5 md:gap-9'>
            
            <div className='flex flex-col gap-2'>
                <p className='text-(--red) font-semibold tracking-wider text-[12px] md:text-[16px]'>03 / BENEFICIOS</p>
                <div>
                    <h2 className='text-[22px] md:text-[24px] lg:text-[46px] text-(--blue) font-extrabold'>Que aporta un buen filtro</h2>
                    <p className='text-(--textGray) text-[16px] md:text-lg'>Los beneficios dependen del tipo de filtro y de la calidad del agua de entrada.</p>
                </div>
            </div>

            <div className='grid md:grid-cols-3 gap-3 lg:gap-6'>
                <Cards number='01' title='Mejor sabor y olor' description='El carbón activado puede ayudar a reducir el sabor y el olor a cloro.'/>
                <Cards number='02' title='Menos partículas' description='Un cartucho de sedimentos ayuda a retener partículas suspendidas, como la arena.'/>
                <Cards number='03' title='Agua filtrada a la mano' description='Con un equipo en la cocina, puedes llenar tu vaso o tu jarra cuando lo necesites.'/>
                <Cards number='04' title='Menos botellas de un solo uso' description='Rellena tu propia botella antes de salir de casa o durante la jornada.'/>
                <Cards number='05' title='Soluciones para cada espacio' description='Elige un equipo de sobremesa, bajo el fregadero o de mayor capacidad.'/>
                <Cards number='06' title='Mantenimiento planificado' description='Cambiar los cartuchos según las indicaciones ayuda a mantener el rendimiento del equipo.'/>
            </div>
        </div>
    )
}
