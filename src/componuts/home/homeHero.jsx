import React from 'react'
import Video from './video'

const HomeHeroText = () => {
    return (
        <div className='font-[font1] mt-32 pt-5 text-center sm:mt-40 lg:mt-0 lg:pt-[clamp(4.5rem,11vh,7rem)]'>
            <div className='flex justify-center items-center uppercase text-[clamp(2.5rem,8.5vw,8rem)] leading-[0.88]'>
               The spark for

            </div>
            <div className='flex justify-center items-start uppercase text-[clamp(2.5rem,8.5vw,8rem)] leading-[0.88]'>
                all
                <div className='-mt-1 h-[0.72em] w-[1.65em] overflow-hidden rounded-full sm:-mt-2'>
                    <Video className='rounded-full' />
                </div>
                   things
            </div>
            <div className='flex justify-center items-center uppercase text-[clamp(2.5rem,8.5vw,8rem)] leading-[0.88]'>
                   creative
            </div>
        </div>
    )
}

export default HomeHeroText