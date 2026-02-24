import { useState,useMemo } from 'react'


function App() {

  let [count,setCount] = useState(0)
  
  // ab jab b setCount hoga tab pura app component re-render hoga jisse loop fir se chlega aur slowly count increase hoga,
  // but agr hum square function useMemo me pas krde to uska result store hojega cache me aur pura func chalan ki jagah 
  // wo bas result de dega directly, jo chache me store hai uske
  function square(num){
    for(let i=0; i<=100000000; i++){}
    return num*num
  }

  // let doubleValue = square(2)
  let doubleValue = useMemo(()=>square(2),[])
  // iski dependecy me agr square function bej  dia  toh wo har component render krte hue naya function bnanata hai 

  return (
    <>
      <button type="button" onClick={()=>{ setCount(count+1)}}>Counter</button>
      <h4>Count : {count}</h4>

      <button type="button">Square number : {doubleValue}</button>      
    </>
  )
}

export default App
