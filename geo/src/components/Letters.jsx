import React from 'react'

const Letters = () => {

  
   
    const letters = [
        {id: 1, title: "ა"},
        {id: 2, title: "ბ"},
        {id: 3, title: "გ"},
        {id: 4, title: "დ"},
        {id: 5, title: "ე"},
        {id: 6, title: "ვ"},
        {id: 7, title: "ზ"},
        {id: 8, title: "თ"},
        {id: 9, title: "ი"},
        {id: 10, title: "კ"},
        {id: 11, title: "ლ"},
        {id: 12, title: "მ"},
        {id: 13, title: "ნ"},
        {id: 14, title: "ო"},
        {id: 15, title: "პ"},
        {id: 16, title: "ჟ"},
        {id: 17, title: "რ"},
        {id: 18, title: "ს"},
        {id: 19, title: "ტ"},
        {id: 20, title: "უ"},
        {id: 21, title: "ფ"},
        {id: 22, title: "ქ"},
        {id: 23, title: "ღ"},
        {id: 24, title: "ყ"},
        {id: 25, title: "შ"},

        {id: 26, title: "ჩ"}, 
        {id: 27, title: "ც"},
        {id: 28, title: "ძ"},
        {id: 29, title: "წ"},
        {id: 30, title: "ჭ"},
        {id: 31, title: "ხ"},
        {id: 32, title: "ჯ"},
        {id: 33, title: "ჰ"},
    ];



  return (
    <div className='w-full h-screen  mt-24 border-t-[0.5] border-gray-300 flex flex-col  items-center justify-center'>
       <div className='w-3/4 flex flex-wrap items-center gap-10 px-24 py-64 justify-center -mt-52'>

          {letters.map((letter) => (
             <div key={letter.id} className='flex'>
               
                 <h1  className="
    text-4xl cursor-pointer p-4 rounded-lg
    border border-transparent leading-px

    transition-all duration-300 ease-out

    hover:border-amber-500 hover:bg-[#F5E9D8]
    hover:text-black
    hover:scale-110
    hover:shadow-lg
  ">{letter.title}</h1>
             </div>
          ))}
       </div>

       <div className='flex w-3/4 rounded-xl shadow-lg items-center justify-between border border-gray-300 divide-x divide-gray-300 -mt-36'>

<div className='flex-1 text-center py-8 flex flex-col gap-4'>
  <h1 className='text-6xl text-[#D4AF37] font-bold'>33</h1>
  <p className='text-xl text-gray-500'>unique letters</p>
</div>

<div className='flex-1 text-center py-8 flex flex-col gap-4'>
  <h1 className='text-6xl text-[#D4AF37] font-bold'>2000+</h1>
  <p className='text-xl text-gray-500'>years of history</p>
</div>

<div className='flex-1 text-center py-8 flex flex-col gap-4'>
  <h1 className='text-6xl text-[#D4AF37] font-bold'>3</h1>
  <p className='text-xl text-gray-500'>weeks to fluency</p>
</div>

</div>
    </div>
  )
}

export default Letters
