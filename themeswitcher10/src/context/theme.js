import {createContext, useContext} from "react"

let ThemeContext = createContext({
    themeMode : "light",
    lightMode : () =>{},
    darkMode : () => {},
    
})

export let ThemeProvider = ThemeContext.Provider

export default function useTheme(){
    return useContext(ThemeContext)
}