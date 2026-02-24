
import {useState, useRef} from "react"

export default function Userref_timer(){

    let [count,setCount] = useState(0)
    let timerRef = useRef()
    function start(){
       timerRef.current = setInterval(()=>{
            setCount(prevCount =>prevCount+1)
        }, 1000)
    }

    function stop(){
        clearInterval(timerRef.current)
        timerRef.current = null
    }

    function reset(){
        clearInterval(timerRef.current)
        setCount(0)
    }


    return (
        <>
            <h1>Timer Count : {count}</h1>
            <button type="button" onClick={start}>Start</button>
            <button type="button" onClick={stop}>Stop</button>
            <button type="button" onClick={reset}>Reset</button>
        </>
    )

}