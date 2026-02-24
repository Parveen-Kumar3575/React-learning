import { useState } from 'react'

// import './App.css'

function App() {
  
  let [color, setColor] = useState("white")

  return (
   
    <div className='w-screen h-screen bg-yellow-400 p-5' style={{backgroundColor : color}}>
        <div className='bg-gray-100 flex justify-between rounded-xl p-4 border-4 border-black' >
          <button type="button" className='text-white rounded-lg p-2 bg-red-600 border-black border-2' onClick={()=> setColor("red")}>Red</button>
          <button type="button" className='text-white rounded-lg p-2 bg-green-600 border-2' onClick={()=> setColor("green")}>Green</button>
          <button type="button" className='text-white rounded-lg p-2 bg-blue-600 border-2' onClick={()=> setColor("blue")}>Blue</button>
          <button type="button" className='text-white rounded-lg p-2 bg-yellow-200 border-2' onClick={()=> setColor("yellow")}>Yellow</button>
          <button type="button" className='text-white rounded-lg p-2 bg-black border-2' onClick={()=> setColor("black")}>Black</button>
          <button type="button" className='text-white rounded-lg p-2 bg-violet-500 border-2' onClick={()=> setColor("violet")}>Violet</button>
          <button type="button" className='text-white rounded-lg p-2 bg-pink-600 border-2' onClick={()=> setColor("pink")}>Pink</button>
          <button type="button" className='text-white rounded-lg p-2 bg-orange-500 border-2' onClick={()=> setColor("orange")}>Orange</button>
        </div>
    </div>
    
  )
}

export default App
