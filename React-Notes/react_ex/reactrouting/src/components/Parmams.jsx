
import { useParams } from "react-router"
export default function Parmams(){
    let {id} = useParams()
    return <h1>Params is {id}</h1>
}