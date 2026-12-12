import { useGSAP } from '@gsap/react'
import ProjectCard from '../componuts/projects/projectCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'


const Projects = () => {

  const projects = [{
    image1: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'
  }, {
    image1: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg'
  }, {
    image1: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
  }]


  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    gsap.from('.hero', {
      height: '100px',
      stagger: {
        amount: 0.4
      },
      scrollTrigger: {
        trigger: '.lol',
        start: 'top 100%',
        end: 'top -150%',
        scrub: true
      }
    })
  })

  return (
    <div className='p-3 sm:p-4 lg:p-6'>
      <div className='pt-[30vh] sm:pt-[35vh] lg:pt-[30vh]'>
        <h2 className='font-[font2] text-[clamp(4rem,9.5vw,9rem)] uppercase leading-none'>Projets</h2>
      </div>
      <div className='mt-8 sm:mt-12 lg:mt-20 lol'>
        {projects.map(function (elem, idx) {
          return <div key={idx} className='hero mb-4 flex h-auto w-full flex-col gap-3 sm:gap-4 lg:h-[min(72vh,850px)] lg:flex-row'>
            <ProjectCard image1={elem.image1} image2={elem.image2} />
          </div>
        })}

      </div>
    </div>
  )
}

export default Projects