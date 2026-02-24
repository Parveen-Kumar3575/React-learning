import { useCallback, useState } from 'react'
import Childbutton from "./components/button"

function App() {
  
  let [count,setCount] = useState(0)

  let handleClick = useCallback(() =>{
    console.log("This is handleClick function")
  },[])

  return (
    <>
      
      <button type="button" onClick={()=> setCount(count+1)}>Count : {count}</button>
      <Childbutton btnText="Click child" handleClick={handleClick}/>
    </>
  )
}

/* dekho ab jo child component hai jab me count button ko trigger krunga to setCount krunga to pura component re-render hoga,
   aur child component b bina faaltu me but agr me Childbutton function  ko React.memo k andr daaldu tab wo re-render nahi hoga
   jab tak props me kuch changes na ho 


   why useCallback after React.memo ?--------

    dekho ab function me kuch ni hora hai change handleClick me , but ye fir b child component ko re-render krdega,
    kyuki function hmesha apna adress(refernce) change krta hai, to jo child comp hai usko lgta hai prop change hua hai,
    islie wo re-render kr ra hai baar-baar 

    to React.memo function ni handle kr pa ra tha, islie useCallback aya taaki function ko freeze kia ja sake , uska adress same
    rahe baar-baar change na ho 

*/

export default App
