import React from 'react'
import Video from '../componuts/home/video'
import HomeHeroText from '../componuts/home/homeHero'
import HomeBottomText from '../componuts/home/homeBottum'

const Home = () => {

  return (
    <div className='min-h-dvh text-white lg:h-dvh lg:overflow-hidden'>
      <div className='fixed inset-0 h-dvh w-full'>
        <Video />
      </div>
      <div className='relative flex min-h-dvh w-full flex-col justify-between overflow-hidden px-3 pb-5 sm:px-5 lg:h-full lg:min-h-0 lg:px-8'>
        <HomeHeroText />
        <HomeBottomText />
      </div>
    </div>
  )
}

export default Home