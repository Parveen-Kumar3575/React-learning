
import { useNavigate } from "react-router"

export default function Home(){

    let navigate = useNavigate()

    function handleClick(){
        navigate("/about")
    }

    return (
        <>
            <h1> This is home page </h1>
            <button type="button" onClick={handleClick}>Move to about page .</button>
        </>
        
    )
}