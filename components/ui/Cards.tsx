import React from 'react'

interface InfoProps{
    number: string;
    title: string;
    description: string;
}

export default function Cards({number, title, description}: InfoProps) {
    return (
        <div className='bg-white rounded-[18px] border-indigo-100 border-2 md:gap-2 py-3.5 px-4 md:py-5.5 md:px-5 flex flex-col'>
            <p className='text-(--red) font-bold tracking-wider text-[14px] md:text-[20px]'>{number}</p>
            <div className='flex flex-col md:gap-2 lg:gap-1.5'>
                <h3 className='text-[16px] md:text-[20px] text-(--blue) font-bold leading-5'>{title}</h3>
                <p className='text-(--textGray) text-sm md:text-[17px]'>{description}</p>
            </div>
        </div>
    )
}
