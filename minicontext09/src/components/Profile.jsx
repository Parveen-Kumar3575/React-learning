import React,{useContext} from "react"
import Usercontext from "../context/Usercontext"


export default function Profile(){

    let {data} = useContext(Usercontext)

    
        if(!data) return <h1>Please Login !</h1>;

        return  <h3> User is {data.username} , Password is {data.password}</h3>

        
    
}