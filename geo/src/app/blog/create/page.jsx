"use client"
import ProtectedRoutes from '@/components/ProtectedRoutes'
import React from 'react'

const create = () => {
  return (
 
        <ProtectedRoutes>
               <div>
      create blog
      </div>
      </ProtectedRoutes>
    
  )
}

export default create
