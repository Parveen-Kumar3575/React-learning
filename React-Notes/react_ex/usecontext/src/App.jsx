import { useState,createContext } from 'react'
import Child1 from './components/Child1';


  let UserContext = createContext()
function App() {
  

  return (
    <>
    <UserContext.Provider value={"Hello from App!"}>
      <Child1 />
    </ UserContext.Provider >
    </>
  )
}

export default App
export {UserContext}
