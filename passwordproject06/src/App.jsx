import { useState,useCallback,useEffect, useRef} from 'react'


function App() {
  
  let [length,setLength] = useState(8)
  let [character,setCharacter] = useState(false)
  let [number,setNumber] = useState(false)
  let [password,setPassword] = useState("")
  let selectPasswordValue = useRef(null)


// useCallback hook is for function optimization 
  const passwordGenerator = useCallback(()=>{
    let char = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let randChar;
    let newPassword = ""

    if(character) char += "!@#$%^&*_+"
    if(number) char += "1234567890"

    for(let i =0; i<=length; i++){
        randChar = Math.floor(Math.random()* char.length +1)
        newPassword += char.charAt(randChar)   
    } 
    setPassword(newPassword)
  },[length,character,number,setPassword])
  
let selectPassword = useCallback(()=>{
  window.navigator.clipboard.writeText(password)
  selectPasswordValue.current.select()
  // selectPasswordValue.current.setSelectionRange(0,3)
}, [password])


// UseEffect function to run on every change 
  useEffect(()=>{          
    passwordGenerator()
  },[length,character,number,setPassword])

  

  return (
    <div className=' '>
      <h1 className='text-center font-semibold text-2xl text-white mt-11'>Password Generator </h1>
      <div className='w-[95%] md:w-[55%] lg:[50%] bg-black rounded-lg p-8 flex flex-col gap-8 text-white mx-auto mt-9 text-md font-semibold'>
        <div className='flex gap-4 items-center'>
          <label htmlFor="password">Password : </label>
          <input type="text"  id="password" value={password} readOnly className='text-black p-2 rounded-md' ref={selectPasswordValue}/>
          <button type="button" className='bg-blue-500 text-white p-2 rounded-md' onClick={selectPassword}>Copy</button>
        </div>

        <div className='flex flex-col gap-7 '>
          <div className='flex gap-8'>
            <label htmlFor="length">Length : {length} </label>
            <input type="range" max={100} min={8} id="length" onChange={(e) => setLength(e.target.value)}/>
          </div>
          <div className='flex gap-8'>
            <label htmlFor="character">Character </label>
            <input type="checkbox"  id="character" onChange={() => setCharacter(prev => !prev)}/>
          </div>
          <div className='flex gap-8'>
            <label htmlFor="number">Number </label>
            <input type="checkbox"  id="number" onChange={() => setNumber(prev => !prev)}/>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App
