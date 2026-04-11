import React from 'react'

const RightBar = () => {
  return (
    <div className=' p-4 flex flex-col gap-4 '>
        <div>
         <p className='uppercase text-gray-600'>current letter</p>

         <h1 className='text-4xl'>ა — An</h1>
         <p className='text-gray-600 text-xl'>/a/ · like "a" in father</p>
         </div>

         <div className='flex flex-col gap-4'>
         <p className='uppercase text-gray-600'>example words</p>
         <div className='flex flex-col gap-4'>
         <p className='bg-gray-300 p-3 border border-gray-400 rounded-lg text-[#D4A843] shadow-md font-bold'>ამინდი</p>
         <p className='bg-gray-300 p-3 border border-gray-400 rounded-lg text-[#D4A843] shadow-md font-bold'>ავტობუსი</p>
         <p className='bg-gray-300 p-3 border border-gray-400 rounded-lg text-[#D4A843] shadow-md font-bold'>აქლემი</p>
         </div>
         </div>
    </div>
  )
}

export default RightBar
