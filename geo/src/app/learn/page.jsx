import Sidebar from '@/components/Sidebar'
import React from 'react'

const page = () => {
  return (
    <div className="flex h-screen">

    
    <div className="w-68 border-r">
      <Sidebar />
    </div>

 
    <div className="flex-1 flex items-center justify-center bg-black">
      <h1 className="text-white">Canvas </h1>
    </div>

   
    <div className="w-64 border-l">
      rightbar
    </div>

  </div>
  )
}

export default page
