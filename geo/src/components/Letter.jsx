import { UserContext } from '@/context/UserContext'
import { Float, Html, Text3D } from '@react-three/drei'
import React, { useContext } from 'react'

const Letter = ({ letter }) => {
    
    const { color } = useContext(UserContext);


  return (
     <>
     <Float>
        <Text3D  font="/geo.json" size={6.2}
      height={0.25}
      curveSegments={12}
      bevelEnabled
      bevelThickness={0.7}
      bevelSize={0.02}
      bevelSegments={5} position = {[-3, -2.5, -2]} >
         { letter }

         <meshBasicMaterial color = {color}
        
        
      />
    </Text3D>
    </Float>
 
     </>
  )
}

export default Letter
