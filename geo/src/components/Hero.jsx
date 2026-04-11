import React from 'react'

const Hero = () => {
  return (
    <div className='w-full flex flex-col gap-12 items-center justify-center mt-24 '>
        <div className='flex items-center gap-4 text-xl bg-[#F5E9D8] border-[0.5] border-amber-500 px-4 py-1 rounded-2xl'>
            <p>Georgian script</p>
            <p>33 letters</p>
            <p>Ancient alphabet</p>
        </div>

      

        <div className='w-1/2 text-center'>
            <h2 className='text-7xl leading-24'>
            Learn to read and write <span className='text-[#D4AF37] font-bold italic'>Georgian script</span> in weeks
            </h2>
        </div>

        <div className='w-1/2 text-center'>
            <p className='text-2xl'>
            The most beautiful alphabet in the world — now learnable with 3D letters, stroke animations, audio pronunciation, and drawing practice.
            </p>
        </div>

        <div className='flex items-center gap-12'>
        <button className='bg-transparent border px-4 text-xl rounded-md shadow-lg py-2'>Start Learning Free</button>
        <button className='bg-[#1A1A1A] text-[#FFFFFF] border px-4 text-xl rounded-md shadow-lg py-2'>Watch 2-min demo</button>
        </div>
    </div>
  )
}

export default Hero
