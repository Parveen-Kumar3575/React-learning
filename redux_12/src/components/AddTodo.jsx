import {useDispatch, useSelector} from "react-redux"
import {useState} from "react"
import {addTodo} from "../features/todoSlice"


export default function AddTodo(){

    let [input,setInput] = useState("")
    // const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()
    

    const handleSubmit = (e)=>{
        e.preventDefault()
        dispatch(addTodo(input))
        setInput("")
    }

    // const show = () =>{
    //     console.log(todos)
    // }

    return (
        <>
        <form onSubmit={handleSubmit}>
            <h3> Add Todo from here : </h3>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
            <button type="submit" >Add </button>
            {/* <button type="button" onClick={show}>Show</button> */}
        </form>
        </>
    )
}