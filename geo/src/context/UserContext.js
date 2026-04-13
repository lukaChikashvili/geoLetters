"use client"

const { createContext, useState } = require("react");


export const UserContext = createContext();


export const UserProvider = ({ children }) => {
    const [selectedLetter, setSelectedLetter] = useState("ა");
    const [color, setColor] = useState('#DD9E59');


    const changeColor = (color) => {
         setColor(color);
    } 
  
    return (
      <UserContext.Provider value={{changeColor, color, setColor,  selectedLetter, setSelectedLetter }}>
        {children}
      </UserContext.Provider>
    )
  }