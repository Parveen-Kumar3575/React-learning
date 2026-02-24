import Usercontext from "./Usercontext"
import {useState} from "react"

const  UserContextProvider = ({children}) => {

    let [data,setData] = useState("")

    return (
        <>
            <Usercontext.Provider value={{data,setData}}>
                {children}
            </Usercontext.Provider>
        </>
    )
}

export default UserContextProvider