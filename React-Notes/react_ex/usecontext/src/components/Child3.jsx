
import { useContext } from "react"
import {UserContext} from "../App"


export default function Child3(props){

    let user = useContext(UserContext)

    return (
        <>
            This is child 3 component. Value from App: {props.value}
            <h1> This is from Child 3: {user}</h1>
            <h1>This</h1>
        </>
    )
}