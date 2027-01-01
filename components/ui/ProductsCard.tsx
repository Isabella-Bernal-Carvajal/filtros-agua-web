import Image from 'next/image';
import React from 'react'

interface InfoProps{
    photoSrc: string;
    alt: string;
    category: string;
    title: string;
    description: string;
    price: string;
}

export default function ProductsCard({photoSrc, alt, category, title, description, price}: InfoProps) {
    return (
        <div className='bg-white rounded-[18px] border-indigo-50 border-2 flex flex-col gap-2'>
            <Image
                className='rounded-t-2xl w-screen'
                src={photoSrc}
                alt={alt}
                width={100}
                height={20}
            />

            <div className='flex flex-col gap-2 py-2.5 px-3'>
                <div>
                    <p className='text-(--red) font-semibold  md:text-sm tracking-widest uppercase'>{category}</p>
                </div>

                <div>
                    <h3 className='text-[24px] text-(--blue) font-bold'>{title}</h3>
                    <p className='text-(--textGray)'>{description}</p>
                    <p className='text-[20px] font-semibold text-(--blue)'>COP${price}</p>
                </div>
            </div>
        </div>
    )
}
