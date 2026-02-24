import { useState, useEffect } from 'react'
import {ThemeProvider} from "./context/theme"
import Card from "./components/Card"
import ThemeBtn from './components/ThemeBtn'


function App() {
 
  let [themeMode,setThemeMode] = useState("light")

  function lightMode(){
    setThemeMode("light")
  }

  function darkMode(){
    setThemeMode("dark")
  }

  useEffect(()=>{
    let html = document.querySelector("html").classList
    html.remove("light","dark")
    html.add(themeMode)
  },[themeMode])

  return (
    
            <ThemeProvider value={{themeMode,lightMode,darkMode}}>
              <div className="flex flex-wrap min-h-screen items-center">
                  <div className="w-full">
                      <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        
                          <ThemeBtn />
                      </div>

                      <div className="w-full max-w-sm mx-auto">
                          <Card />
                      </div>
                  </div>
              </div>
            </ThemeProvider>

  )
}

export default App
