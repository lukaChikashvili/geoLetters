import { Sun } from 'lucide-react';
import React from 'react'
import logo from '../assets/logo.png'
import Image from 'next/image';
import Link from 'next/link';

const Header = () => {
    
    const links = [
        {id: 1, link: "/", title: "Learn"},
        {id: 2, link: "/", title: "Pricing"},
        {id: 3, link: "/", title: "About"},
        {id: 4, link: "/", title: "3D environment"},
    ];


  return (
    <div className='w-full flex items-center justify-between px-12 py-4 border-b border-gray-300'>
       <div>
          <Image src = {logo } width = "150" height="150" alt = "logo" />
       </div>

       <div className='flex items-center gap-12'>
          {links.map((value) => (
             <div key={value.id}>
               
                <h2 className='text-2xl'> {value.title} </h2>
             </div>
          ))}
       </div>

       <div className='flex items-center gap-6'>
        <div>
          <Sun />
          </div>

          <div>
             <Link href = "/auth/sign-up" className='Btn'>Start free</Link>
          </div>
       </div>


    </div>
  )
}

export default Header
