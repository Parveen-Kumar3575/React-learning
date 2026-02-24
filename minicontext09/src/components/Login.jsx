import {useState,useContext} from "react"
import Usercontext from "../context/Usercontext"

export default function Login(){
    let [username,setUsername] = useState("")
    let [password,setPassword] = useState("")

    let {setData} = useContext(Usercontext)

    let handleSubmit = (e)=>{
        e.preventDefault()
        setData({username,password})
    }

    return (
        <>
            <h1> This is Login Page</h1>
            <label>Enter your name : </label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />

            <br />

            <label>Enter your Password : </label> 
            <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} />

            <br />
            <button type="submit" onClick={handleSubmit}>Submit</button>
        </>
    )

}