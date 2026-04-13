import { Float, Html, Text3D } from '@react-three/drei'
import React from 'react'

const Letter = ({ letter }) => {
    
    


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

         <meshBasicMaterial color = "#DD9E59"
        
        
      />
    </Text3D>
    </Float>
 
     </>
  )
}

export default Letter
