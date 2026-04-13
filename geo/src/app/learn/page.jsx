"use client"
import ProtectedRoutes from '@/components/ProtectedRoutes'
import RightBar from '@/components/RightBar'
import Sidebar from '@/components/Sidebar'
import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React from 'react'

const page = () => {
  return (
    <ProtectedRoutes>
    <div className="flex h-screen">

    
    <div className="w-89 border-r border-r-gray-300">
      <Sidebar />
    </div>

 
    <div className="flex-1 flex items-center justify-center ">
         <Canvas className=''>
            <OrbitControls />
             <mesh>
                 <boxGeometry />
             </mesh>
         </Canvas>
    </div>

   
    <div className="w-72 border-l border-l-gray-300">
      <RightBar />
    </div>

  </div>
  </ProtectedRoutes>
  )
}

export default page
