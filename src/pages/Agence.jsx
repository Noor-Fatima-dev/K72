import React, { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useMediaQuery } from 'react-responsive';

const Agence = () => {

  const isMobile = useMediaQuery({ maxWidth: 786 });

  const imageDivRef = useRef(null);
  const imageRef = useRef(null);
  const [imgPath, setImgPath] = useState(0);
  gsap.registerPlugin(ScrollTrigger);

  const imgArray = [
    "/images/Carl.jpg",
    "/images/CAMILLE.jpg",
    "/images/ChantalG.jpg",
    "/images/Claire.jpg",
    "/images/HugoJoseph.jpg",
    "/images/joel.jpg",
    "/images/Lawrence.jpg",
    "/images/MAXIME.jpg",
    "/images/MEGGIE.jpg",
    "/images/MEL.jpg",
    "/images/Michele.jpg",
    "/images/MyleneS.jpg",
    "/images/Olivier.jpg",
    "/images/SophieA.jpg",
  ]

  useGSAP(() => {
    const tl = gsap.timeline()

    tl.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: isMobile ? "top 10%" : "top 30%",
        end: "top -120%",
        pin: true,
        pinSpacer: false,
        pinType: 'transform',
        onUpdate: (elem) => {
          let imgIndex = Math.floor(elem.progress * 10) ;
          setImgPath(imgIndex);
        }}
    })
    tl.from("#p", {
      y: -100,
      opacity: 0,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '#p',
        start: 'top 50%',
        end : 'top 40%',
        scrub: 3
      }
    })
    
    tl.to("#whole", {
      background: 'black',
      duration: 2,
      scrollTrigger: {
        trigger: '#blackPg',
        start: isMobile ? "top 80%" : 'top 50%',
        end : 'top 40%',
        scrub:2
      }
    })
    tl.from('#leftText1', {
      x: '100%',
      opacity: 0,
      scrollTrigger: {
        trigger: '#leftText1',
        start: isMobile ? "top 80%" : 'top 50%',
        end: isMobile ? "top 60%" : 'top 30%',
        scrub: 3,
      }
    })
    tl.from('#rightText1', {
      x: '-100%',
      opacity: 0,
      scrollTrigger: {
        trigger: '#leftText1',
        start: isMobile ? "top 80%" : 'top 50%',
        end: isMobile ? "top 60%" : 'top 30%',
        scrub: 3,
      }
    })
    tl.from('#leftText2', {
      x: '100%',
      opacity: 0,
      scrollTrigger: {
        trigger: '#leftText2',
        start: isMobile ? "top 80%" : 'top 50%',
        end: isMobile ? "top 60%" : 'top 30%',
        scrub: 3,
      }
    })
    tl.from('#rightText2', {
      x: '-100%',
      opacity: 0,
      scrollTrigger: {
        trigger: '#leftText2',
        start: isMobile ? "top 80%" : 'top 50%',
        end: isMobile ? "top 60%" : 'top 30%',
        scrub: 3,
      }
    })
  })

  return (
    <div id='whole' className=''>
      <div className='section1 py-1'>
        <div ref={imageDivRef} className='absolute overflow-hidden md:h-[20vw] h-[40vw] md:w-[15vw] w-[30vw] md:top-60 top-30 md:left-100 left-20 rounded-4xl'>
          <img ref={imageRef} className='h-full w-full object-cover' src={imgArray[imgPath]} alt="" />
        </div>
        <div className='relative font-[font2]'>
          <div className='md:mt-[55vh] mt-[30vh]'>
            <h1 className='md:text-[20vw] text-[18vw] text-center uppercase leading-[18vw]'>Soixan7e<br />Douze</h1>
          </div>
          <div className='md:pl-[35%] pl-4 mt-20'>
            <p className='md:text-5xl text-2xl'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
          </div>
          <div className='mt-50 md:text-2xl text-xl w-full flex justify-center'>
            <div className='w-[80vw]'>
              <div className='flex md:gap-82 gap-20'>
                <div id='p'>Expertise</div>
                <div id='p'>Stratégie<br />Publicité<br />Branding<br />Design <br />Contenu</div>
              </div>
              <div className='flex md:flex-row flex-col md:gap-30 gap-14 md:mt-50 mt-30'>
                <div id='p'>Nos projets_ naissent dans l’humilité, grandissent dans la curiosité et vivent grâce à la créativité sous toutes ses formes.</div>
                <div id='p'>Notre création_ bouillonne dans un environnement où le talent a le goût d’exploser. Où on se sent libre d’être la meilleure version de soi-même.</div>
                <div id='p'>Notre culture_ c’est l’ouverture aux autres. Point. Tout l’équipage participe à bâtir une agence dont on est fiers. </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id='blackPg' className='section2 w-screen mt-50 relative'>
        <div className='flex flex-col justify-center items-center'>
          <img className='md:w-[30vw] w-[80vw] rounded-[30px] top-0 sticky z-2' src="https://k72.ca/uploads/teamMembers/Claire_640X960-640x960.jpg" alt="" />
          <img className='md:w-[30vw] w-[80vw] rounded-[30px] top-0 sticky z-2' src="https://k72.ca/uploads/teamMembers/HugoJoseph_640X960-640x960.jpg" alt="" />
          <img className='filter brightness-60 w-[100vw] rounded-[30px] top-0 sticky z-2' src="https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg" alt="" />
          <img className='filter brightness-50 w-screen rounded-[30px] top-0 sticky z-2' src="https://k72.ca/uploads/caseStudies/CRISIS24/crisis24_behance_1920X1200_cartes-1280x960.jpg" alt="" />
          <div className='h-[80vh] rounded-[30px] w-screen bg-black z-4 flex md:flex-row flex-col justify-between md:items-top pb-5 '>
            <div className='flex gap-1 ml-3 md:text-[5vw] text-3xl'>
              <h1 className='md:h-25 h-10 md:w-40 w-20 px-5 md:pt-0 pt-3 text-white font-[font2] mt-10 md:border-4 border-2 border-white hover:text-lime-300 hover:border-lime-300 cursor-pointer rounded-full md:px-10 leading-[6.5vw] uppercase'>fb</h1>
              <h1 className='md:h-25 h-10 md:w-40 w-20 px-5 md:pt-0 pt-3 text-white font-[font2] mt-10 md:border-4 border-2 border-white hover:text-lime-300 hover:border-lime-300 cursor-pointer rounded-full md:px-10 leading-[6.5vw] uppercase'>ig</h1>
              <h1 className='md:h-25 h-10 md:w-40 w-20 px-5 md:pt-0 pt-3 text-white font-[font2] mt-10 md:border-4 border-2 border-white hover:text-lime-300 hover:border-lime-300 cursor-pointer rounded-full md:px-10 leading-[6.5vw] uppercase'>in</h1>
              <h1 className='md:h-25 h-10 md:w-40 w-20 px-5 md:pt-0 pt-3 text-white font-[font2] mt-10 md:border-4 border-2 border-white hover:text-lime-300 hover:border-lime-300 cursor-pointer rounded-full md:px-10 leading-[6.5vw] uppercase'>be</h1>

              </div>
              <h1 className='md:h-25 h-10 text-white text-center font-[font2] md:mt-10 md:mr-5 mr-20 md:ml-0 ml-20 md:text-[5vw] text-3xl md:border-4 border-2 border-white hover:text-lime-300 hover:border-lime-300 cursor-pointer rounded-full px-10 leading-[6.5vw] uppercase'>Contact</h1>
          </div>
   <div className="font-[font2] w-full flex flex-col md:flex-row justify-center items-center gap-6 absolute top-1/10 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
  <h1 id="leftText1" className="text-lime-400 text-4xl md:text-7xl font-bold uppercase">
    Claire
  </h1>
  <h1 id="rightText1" className="text-lime-400 text-4xl md:text-7xl font-bold uppercase">
    Robert
  </h1>
</div>

<div className="font-[font2] w-full flex flex-col md:flex-row justify-center items-center gap-6 absolute top-1/4 left-1/2 -translate-x-1/2 z-20">
  <h1 id="leftText2" className="text-lime-400 text-4xl md:text-7xl font-bold uppercase">
    Hugo
  </h1>
  <h1 id="rightText2" className="text-lime-400 text-4xl md:text-7xl font-bold uppercase">
    Joseph
  </h1>
</div>

<div className="absolute w-full flex justify-center top-[45%] z-20">
  <h1 className="text-white text-4xl md:text-7xl font-bold text-center">Lamajeure</h1>
</div>

<div className="absolute w-full flex justify-center top-[70%] z-20">
  <h1 className="text-white text-4xl md:text-7xl font-bold text-center">Crisis24</h1>
</div>

      </div>


      </div>
    </div>
  )
}

export default Agence

