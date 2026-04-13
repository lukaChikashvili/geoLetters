"use client"
import Colors from '@/components/Colors'
import Letter from '@/components/Letter'
import Lights from '@/components/Lights'
import ProtectedRoutes from '@/components/ProtectedRoutes'
import RightBar from '@/components/RightBar'
import Sidebar from '@/components/Sidebar'
import { Environment, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React, { useState } from 'react'

const page = () => {
     const [selectedLetter, setSelectedLetter] = useState('ა');

  return (
    <ProtectedRoutes>
    <div className="flex h-screen">

    
    <div className="w-89 border-r border-r-gray-300">
      <Sidebar setSelectedLetter={setSelectedLetter} />
    </div>

 
    <div className="flex-1 flex items-center justify-center ">
         <Canvas className='' >
            <OrbitControls />
            <Lights />
           
               <Letter  letter={selectedLetter}  />
         </Canvas>

         <Colors />
    </div>

   
    <div className="w-72 border-l border-l-gray-300">
      <RightBar />
    </div>

  </div>
  </ProtectedRoutes>
  )
}

export default page
