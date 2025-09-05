import { useGSAP } from '@gsap/react'
import ProjectCard from '../components/projects/ProjectCard'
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
        amount: 1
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
    
  <div>
      <div className='lg:p-4 p-2 mb-[5vh]'>
        <div className=' pt-[45vh]'>
          <h2 className='font-[font2] lg:text-[9.5vw] text-7xl uppercase'>Projets</h2>
        </div>
        <div className='-lg:mt-20 lol'>
          {projects.map(function (elem, idx) {
            return <div key={idx} className='hero w-full lg:h-[850px] mb-4 flex lg:flex-row flex-col lg:gap-4 gap-2'>
              <ProjectCard image1={elem.image1} image2={elem.image2} />
            </div>
          })}

        </div>
      </div>
          <div className='h-[80vh] rounded-[30px] w-screen bg-black z-4 flex md:flex-row flex-col justify-between md:items-top pb-5 '>
            <div className='flex gap-1 ml-3 md:text-[5vw] text-3xl'>
              <h1 className='md:h-25 h-10 md:w-40 w-20 px-5 md:pt-0 pt-3 text-white font-[font2] mt-10 md:border-4 border-2 border-white hover:text-lime-300 hover:border-lime-300 cursor-pointer rounded-full md:px-10 leading-[6.5vw] uppercase'>fb</h1>
              <h1 className='md:h-25 h-10 md:w-40 w-20 px-5 md:pt-0 pt-3 text-white font-[font2] mt-10 md:border-4 border-2 border-white hover:text-lime-300 hover:border-lime-300 cursor-pointer rounded-full md:px-10 leading-[6.5vw] uppercase'>ig</h1>
              <h1 className='md:h-25 h-10 md:w-40 w-20 px-5 md:pt-0 pt-3 text-white font-[font2] mt-10 md:border-4 border-2 border-white hover:text-lime-300 hover:border-lime-300 cursor-pointer rounded-full md:px-10 leading-[6.5vw] uppercase'>in</h1>
              <h1 className='md:h-25 h-10 md:w-40 w-20 px-5 md:pt-0 pt-3 text-white font-[font2] mt-10 md:border-4 border-2 border-white hover:text-lime-300 hover:border-lime-300 cursor-pointer rounded-full md:px-10 leading-[6.5vw] uppercase'>be</h1>

              </div>
              <h1 className='md:h-25 h-10 text-white text-center font-[font2] md:mt-10 md:mr-5 mr-20 md:ml-0 ml-20 md:text-[5vw] text-3xl md:border-4 border-2 border-white hover:text-lime-300 hover:border-lime-300 cursor-pointer rounded-full px-10 leading-[6.5vw] uppercase'>Contact</h1>
          </div>
  </div>
  )
}

export default Projects