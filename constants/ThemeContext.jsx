import { View, Text, Appearance } from 'react-native'
import React, { createContext, useState } from 'react'
import { Colors } from '@/constants/theme'

export const ThemeContext=createContext({})

export const ThemeProvider = ({children}) => {
    const [colorScheme, setColorScheme] = useState(Appearance.getColorScheme)

    const theme=colorScheme =='dark' ? Colors.dark : Colors.light
  return (
    <ThemeContext.Provider value={{colorScheme,setColorScheme, theme}}>
            {children}
        </ThemeContext.Provider>
  )
}

