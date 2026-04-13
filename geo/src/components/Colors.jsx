import React from 'react'

const Colors = () => {

    const colors = [
        {id: 1, color: "#102E50"},
        {id: 2, color: "#FF9B17"},
        {id: 3, color: "#FA5C5C"},
        {id: 4, color: "#2FA084"}
    ]
  return (
    <div className="flex gap-4 absolute bottom-12">
    {colors.map((value) => (
      <div key={value.id}>
        <div
          className="w-8 h-8 rounded-full cursor-pointer shadow-md hover:scale-110 transition"
          style={{ backgroundColor: value.color }}
        />
      </div>
    ))}
  </div>
  )
}

export default Colors
