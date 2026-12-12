import React from 'react'

const ProjectCard = ({ image1, image2 }) => {
    return (
        <>
            <div className='group relative h-[52vw] min-h-56 w-full overflow-hidden transition-all hover:rounded-[40px] sm:h-[58vw] lg:h-full lg:w-1/2 lg:hover:rounded-[70px]'>
                <img className='h-full w-full object-cover' src={image1} alt="" />
                <div className='absolute left-0 top-0 flex h-full w-full items-center justify-center bg-black/15 opacity-0 transition-opacity group-hover:opacity-100'>
                    <h2 className='rounded-full border-2 border-white px-5 py-3 text-center font-[font1] text-2xl uppercase text-white sm:text-4xl sm:px-8 sm:py-4 lg:border-4 lg:text-6xl'>View Project</h2>
                </div>
            </div>
            <div className='group relative h-[52vw] min-h-56 w-full overflow-hidden transition-all hover:rounded-[40px] sm:h-[58vw] lg:h-full lg:w-1/2 lg:hover:rounded-[70px]'>
                <img className='h-full w-full object-cover' src={image2} alt="" />
                <div className='absolute left-0 top-0 flex h-full w-full items-center justify-center bg-black/15 opacity-0 transition-opacity group-hover:opacity-100'>
                    <h2 className='rounded-full border-2 border-white px-5 py-3 text-center font-[font1] text-2xl uppercase text-white sm:text-4xl sm:px-8 sm:py-4 lg:border-4 lg:text-6xl'>View Project</h2>
                </div>
            </div>
        </>
    )
}

export default ProjectCard