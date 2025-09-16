import React from 'react'
import { RiArchive2Line, RiAccountCircleLine } from "react-icons/ri";


const NavBar = () => {
  return (
    <div className='flex flex-col md:flex-row justify-around items-center h-auto mb-10 space-y-4 px-4'>

        <div className='flex items-center gap-3'>
            <RiArchive2Line className='text-white text-5xl'/>
            <h1 className='text-blue-500 text-4xl font-extrabold'>Portafolio</h1>
        </div>

        <div>
            <button className='mt-16 border border-blue-500 h-10 w-28 rounded-lg bg-blue-500 text-white transition-all hover:h-14 hover:w-32'>
                Descargar CV
            </button>
        </div>

        <div className='flex items-center gap-3'>
            <RiAccountCircleLine className='text-white text-5xl'/>
            <h3 className='text-white text-3xl font-serif'>Lucas Barcelo</h3>
        </div>

    </div>
  )
}

export default NavBar