import { useState } from 'react'

import './App.css'
import Card from "../components/Card"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className="text-3xl font-bold underline bg-green-400"> Hello world!</h1>
      <Card userName="Parveen" details={{lastName : "Kumar", age : 21}} myArr={[1,2,3,4,5,6,7]}/>
      <Card userName="Gayatri Rana "/>
      
     
    </>
  )
}

export default App
