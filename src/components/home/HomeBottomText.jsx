import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='text-white font-[font2] flex justify-center items-center gap-2 pb-5'>
              <p className='absolute lg:w-[20vw] w-64 lg:right-20 right-0 bottom-28  lg:bottom-35 font-[font1] lg:text-lg text-xs lg:leading-[1.5rem] leading-tight'>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>
        <Link to={'/projects'} className='text-[6.5vw] md:border-4 border-2 border-white hover:text-lime-300 hover:border-lime-300 rounded-full md:px-10 px-3 leading-[6.5vw] uppercase'>Projects</Link>
        <Link to={'/agence'} className='text-[6.5vw] md:border-4 border-2 w-fit border-white hover:text-lime-300 hover:border-lime-300 rounded-full md:px-10 px-3 leading-[6.5vw] uppercase'>Agence</Link>
      
    </div>
  )
}

export default HomeBottomText
