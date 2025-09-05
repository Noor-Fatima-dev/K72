import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
    <div className='font-[font1] md:mt-0 mt-[40vh] pt-5 text-center'>
      <div className='md:text-[9.5vw] text-5xl uppercase text-white md:leading-[8vw] '>L'étincelle</div>
      <div className='md:text-[9.5vw] text-5xl uppercase text-white md:leading-[8vw]  flex items-center justify-center'>
        qu
        <div className='md:h-[8vw] h-[12vw] rounded-full overflow-hidden'>
            <Video />
        </div>
        igénère
      </div>
      <div className='md:text-[9.5vw] text-5xl uppercase text-white md:leading-[8vw] '>la créativité</div>
    </div>
  )
}

export default HomeHeroText
