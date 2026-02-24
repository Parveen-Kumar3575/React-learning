import {useContext,createContext} from "react"

let TodoContext = createContext({
    todos : [
        {
            id : 1,
            todoMsg : "This is default message ",
            completed : false 
        }
    ],
    addTodo : (todo) => {},
    updateTodo : (id,todoMsg) =>{},
    deleteTodo : (id) => {},
    toggleComplete : (id) => {}

})

export let TodoProvider = TodoContext.Provider

export default function useTodo(){
    return useContext(TodoContext)
}