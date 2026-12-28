import React from 'react'

interface InfoProps{
    number: string;
    title: string;
    description: string;
}

export default function Cards({number, title, description}: InfoProps) {
    return (
        <div className='bg-white rounded-[18px] border-indigo-100 border-2 py-5.5 px-5 flex flex-col gap-2'>
            <p className='text-(--red) font-bold tracking-wider'>{number}</p>
            <div className='flex flex-col gap-2'>
                <h3 className='text-[19px] text-(--blue) font-bold'>{title}</h3>
                <p className='text-(--textGray) leading-6'>{description}</p>
            </div>
        </div>
    )
}
