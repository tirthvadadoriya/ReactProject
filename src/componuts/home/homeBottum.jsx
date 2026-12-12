import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='flex w-full flex-col-reverse items-stretch gap-5 pb-2 font-[font2] sm:flex-row sm:items-end sm:justify-between sm:gap-6'>
      <p className='w-full max-w-md font-[font1] text-sm leading-relaxed sm:text-base lg:text-base lg:leading-snug'>
       
K72 is an agency that builds brands from every angle. Today, tomorrow and years from now. We think the best sparks fly when comfort zones get left behind and friction infuses our strategies, brands and communications with real feeling. We’re transparent, honest and say what we mean, and when we believe in something, we’re all in.
      </p>
      <div className='flex shrink-0 flex-wrap justify-center gap-2 sm:justify-end'>
        <Link className='flex min-h-12 items-center justify-center rounded-full border-2 border-white px-4 text-[clamp(1rem,3vw,3rem)] uppercase transition-colors hover:border-[#D3FD50] hover:text-[#D3FD50] sm:min-h-16 sm:px-6 lg:min-h-[clamp(5rem,15vh,10rem)] lg:px-8' to='/projects'>
          Projects
        </Link>
        <Link className='flex min-h-12 items-center justify-center rounded-full border-2 border-white px-4 text-[clamp(1rem,3vw,3rem)] uppercase transition-colors hover:border-[#D3FD50] hover:text-[#D3FD50] sm:min-h-16 sm:px-6 lg:min-h-[clamp(5rem,15vh,10rem)] lg:px-8' to='/agence'>
          Agence
        </Link>
      </div>
    </div>
  )
}

export default HomeBottomText