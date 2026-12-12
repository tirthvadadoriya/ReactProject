import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useRef } from 'react'

const Agence = () => {

  gsap.registerPlugin(ScrollTrigger)

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)

  const imageArray = [
    'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
  ]

  useGSAP(function () {

    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        endTrigger: '#page1 p',
        // markers: true,
        start: 'top 28%',
        end: 'bottom bottom',
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        scrub: 1, // smooth scrubbing with 1s easing
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          const imageIndex = elem.progress < 1
            ? Math.floor(elem.progress * imageArray.length)
            : imageArray.length - 1
          imageRef.current.src = imageArray[imageIndex]
        }
      }
    })
  })


  return (
    <div className='parent'>
      <div id='page1' className='relative z-[1] py-1'>
        <div ref={imageDivRef} className='absolute left-[30vw] top-[18vh] z-0 h-[clamp(9rem,20vw,18rem)] w-[clamp(7rem,15vw,14rem)] overflow-hidden rounded-xl sm:rounded-2xl lg:top-[22vh] lg:rounded-3xl'>
          <img ref={imageRef} className='h-full object-cover w-full' src={imageArray[0]} alt="" />
        </div>
        <div className='relative z-10 font-[font2]'>
          <div className='mt-[32vh] sm:mt-[35vh] lg:mt-[30vh]'>
            <h1 className='text-center text-[clamp(4rem,15vw,13rem)] uppercase leading-[0.86]'>SEVEN7Y<br />
                 TWO</h1>
          </div>
          <div className='mt-8 px-4 pb-8 sm:px-6 lg:ml-[40%] lg:mt-12 lg:px-0 lg:pr-8'>
            <p className='text-[clamp(1.125rem,3.3vw,3rem)] leading-[1.15]'>We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Agence