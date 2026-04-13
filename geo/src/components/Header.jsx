"use client"

import { Sun } from 'lucide-react';
import React from 'react'
import logo from '../assets/logo.png'
import Image from 'next/image';
import { useConvexAuth } from 'convex/react';
import { SignInButton, UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {

   const {isAuthenticated, isLoading } = useConvexAuth();

   const pathname = usePathname();
   const isLearn = pathname.startsWith("/learn");


    
    const defaultLinks = [
        {id: 1, link: "/learn", title: "Learn"},
        {id: 2, link: "/", title: "Pricing"},
        {id: 3, link: "/", title: "About"},
        {id: 4, link: "/", title: "3D environment"},
        {id: 5, link: "/blog", title: "Blog"},
    ];

    const learnLinks = [
      { id: 1, link: "/learn", title: "3D viewer" },
      { id: 2, link: "/learn/animation", title: "Stoke Animation" },
      { id: 3, link: "/learn/practice", title: "Draw Practice" },
      { id: 4, link: "/learn/quiz", title: "Quiz" },
    ];

    const links = isLearn ? learnLinks : defaultLinks;

  return (
    <div className='w-full flex items-center justify-between px-12 py-4 border-b border-gray-300'>
       <div >
          <Image  src = {logo } width = "150" height="150" alt = "logo" />
       </div>
       <div className='flex items-center gap-12'>
        {links.map((value) => (
          <div key={value.id}>
            {!isLearn && value.id === 1 && !isAuthenticated ? (
              <SignInButton mode="modal">
                <button className='text-2xl'>Learn</button>
              </SignInButton>
            ) : (
              <Link
                href={value.link}
                className={`text-2xl ${pathname === value.link ? ' ' : ''}`}
              >
                {value.title}
              </Link>
            )}
          </div>
        ))}
      </div>

       <div className='flex items-center gap-6'>
        <div>
          <Sun />
          </div>

         
          {!isAuthenticated && !isLoading && (
             <>
               <SignInButton mode = "modal">
                  <button className='Btn'>Start Free</button>
               </SignInButton>

               
             </>
          )}
     
          {isAuthenticated && !isLoading && (
             <UserButton afterSwitchSessionUrl='/'/>
          )}
       </div>


    </div>
  )
}

export default Header
