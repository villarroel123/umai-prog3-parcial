'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function AboutPage() {
  // PUNTO 4: PÁGINA ABOUT
  // Completar la presentación personal, la interacción de la imagen
  // y el listado de personajes favoritos solicitado en la consigna.
  const [showImage, setShowImage] = useState(false);

  const personajes = [
    {
      name:"Rick Sanchez",
      cantidad: 2
    },
    {
      name:"Morty Smith",
      cantidad:10
    },
    {
      name:"Jerry Smith",
      cantidad:5
    },
    {
      name:"Agency Director",
      cantidad: 7
    }
  ];

  return (
    <main className='mx-auto max-w-5xl px-6 py-16'>
      <div className='grid grid-cols-1 gap-10 md:grid-cols-2'>
        <section className='min-h-80 rounded-3xl border border-white/10 bg-panel/50 p-8'>
           <h2 className='text-2xl text-portal font-bold pb-5'>Sofia Villarroel</h2>
           <p className='pb-2'>Mi personaje seria un gato negro, que es del planeta tierra pero que tiene el poder de camuflarse en cualquier lugar.</p>
           <p className='font-bold'>Link de github:</p>
           <p className='text-portal cursor-pointer'>https://github.com/villarroel123</p>
          <div className='pt-2'>
            <h3 className='font-bold mb-2'>Personajes favoritos</h3>
             {
              personajes.filter((personaje)=> personaje.cantidad>3).map((personaje,index)=>{
                return <p key={index}>{`${personaje.name} visto ${personaje.cantidad} veces`}</p>
              })
             }
          </div>
        </section>
        <section className='rounded-3xl border border-white/10 bg-panel/50 p-8 flex items-center justify-center'>
        
        {showImage? 
          (
            <Image
              src="/artulenguita.jpg"
              width="250"
              height="250"
              alt=""
              className=''
            />
          )
          :(<button onClick={()=>setShowImage(true)} className='bg-portal p-2 rounded-3xl text-black'> Ver imagen</button>)
          }
        </section>
      </div>
    </main>
  );
}
