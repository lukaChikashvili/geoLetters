import { UserContext } from '@/context/UserContext';
import React, { useContext } from 'react'

const Sidebar = ({ setSelectedLetter }) => {

    const { selectedLetter } = useContext(UserContext);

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

       
    ];

  return (
    <div className='p-4 flex flex-col gap-4 '>
        <p className='uppercase text-gray-600'>All 33 letters</p>

        <div className='flex flex-wrap gap-2'>
            {letters.map((value) => (
                <div key={value.id}>
                    <button
  onClick={() => setSelectedLetter(value.title)}
  className={`text-xl px-5 py-4 border-2 cursor-pointer rounded-lg transition-all duration-300 ease-in
    hover:border-[#D4AF37] hover:bg-gray-100
    ${selectedLetter === value.title ? "bg-green-500 text-white border-green-500" : "border-gray-200"}
  `}
>
  {value.title}
</button>
                </div>
            ))}
        </div>

        <p className='uppercase text-gray-600'>your progress</p>

        <div className="w-full bg-gray-200 rounded-full h-4">
  <div className="bg-[#D4AF37] h-4 rounded-full" style={{ width: '60%' }}></div>

  <p className='mt-4'>8 of 33 mastered</p>
       </div>
    </div>
  )
}

export default Sidebar
