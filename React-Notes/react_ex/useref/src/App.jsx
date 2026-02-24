import { useState,useRef } from 'react'
import Userref_timer from './component/Userref_timer';

function App() {
  
  let val = useRef(1);
  let colorRef = useRef()

  let [count,setCounter] = useState(0)

  let handleClick = ()=>{
    val.current = val.current+1
    console.log(val.current)
    setCounter(count+1)
  
  }

  let changeColor = () =>{
    colorRef.current.style.backgroundColor = "red"
  }

  return (
    <>
      <button type="button" onClick = {handleClick} ref={colorRef}>Counter it : {count}</button>  
      <button type="button" onClick={changeColor}>Change Color </button>

      <Userref_timer />
    </>
  )
}

// first button : persistence 
// second button : changeColor by using reference 



export default App
