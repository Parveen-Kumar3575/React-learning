import useTodo from "../context/context";
import {useState} from "react"


function TodoForm() {
    let {addTodo} = useTodo()
    let [todo,setTodo] = useState("")
 
    const handleSubmit = (e) => {
        e.preventDefault()

        if(!todo) return 

        addTodo({todo,completed : false})
    }

    return (
        <form  className="flex">
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
            />
            <button type="submit" onClick={handleSubmit} className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
    );
}

export default TodoForm;

