import React from 'react'

const Features = () => {
     
    const features = [
        {id: 1, icon: "⬡", title: "3D letter viewer", desc: "Rotate every letter in 3D space. See its form from every angle before you write it."},
        {id: 2, icon: "✦", title: "Stroke animation", desc: "Watch each letter draw itself stroke by stroke, exactly how native writers form it."},
        {id: 3, icon: "◎", title: "Drawing practice", desc: "Draw letters on a canvas and get instant feedback. Your handwriting scored in real-time."},
        {id: 4, icon: "◈", title: "Native audio", desc: "Every letter and word recorded by native Georgian speakers. Hear the real pronunciation."},
        {id: 5, icon: "◇", title: "Spaced repetition", desc: "The same algorithm used by Anki — letters you struggle with come back more often."},
        {id: 6, icon: "⬘", title: "Vocabulary + sentences", desc: "500+ words and real Georgian sentences to read once your letters are solid."},
    ];

  return (
    <div className='w-full  h-screen  py-12 mt-56  border-gray-300 flex flex-col  items-center justify-center gap-12'>
        <div className='flex flex-col items-center gap-6'>
            <h1 className='text-4xl' >Everything you need to master the script</h1>
            <p className='text-2xl text-[#D4AF37]'>Built by a native Georgian speaker, for the rest of the world</p>
        </div>

        <div className='grid grid-cols-2 gap-8 content-center  '>
            {features.map((value) => (
                <div key={value.id} className='w-112.5 bg-[#EEEEEE] flex flex-col gap-4 border-2 border-gray-200 rounded-lg p-8 shadow-lg'>
                    <span className='text-4xl'>{value.icon}</span>
                    <h2 className='text-2xl '>{value.title}</h2>
                    <p className='text-xl text-gray-500'>{value.desc}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Features
