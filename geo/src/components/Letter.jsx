import { Text3D } from '@react-three/drei'
import React from 'react'

const Letter = ({ letter }) => {
  return (
     <>
        <Text3D font="/geo.json">
         { letter }
        <meshNormalMaterial />
    </Text3D>
     </>
  )
}

export default Letter
