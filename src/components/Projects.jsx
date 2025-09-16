import React from 'react'
import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'
import img3 from '../assets/img3.png'

const projects = [
    {
        imagen: img1,
        parrafo: "Rick And Morty"
    },
    {
        imagen: img2,
        parrafo: "Calculadora"
    },
    {
        imagen: img3,
        parrafo: "Tienda de comida"
    },
    {
        imagen: img1,
        parrafo: "Rick And Morty"
    },
    
]

const Projects = () => {
  return (
    <div className='flex flex-col justify-center items-center bg-gray-700 w-full px-4'>

        <h3 className='text-white text-3xl font-extrabold mb-6 transition-all hover:text-blue-500'>Proyectos</h3>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {
                projects.map((item, index) => (
                    <div key={index} className='flex justify-center h-auto rounded-md'>

                        <div className='rounded-xl overflow-hidden'>

                            <img src={item.imagen} alt={item.parrafo} className='h-48 w-full object-cover' />

                            <div className='p-4 text-center bg-blue-500'>
                                <p className='text-lg font-semibold text-white'>{item.parrafo}</p>
                            </div>

                        </div>

                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default Projects