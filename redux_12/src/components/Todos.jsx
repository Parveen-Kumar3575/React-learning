import {useDispatch, useSelector} from "react-redux"
import {deleteTodo} from "../features/todoSlice"




export default function Todos(){

    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()



    return (
    <>
     <ul>
        {
            todos.map((todo)=>(
                <li key={todo.id}>
                    {todo.text}
                    <button type="button" onClick={() => dispatch(deleteTodo(todo.id))}>X</button>
                    
                </li>
            ))
        }
    </ul> 
    

    </>
    )
}