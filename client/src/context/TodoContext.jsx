import { useState } from "react"
import { createContext } from "react"
import { createTodo, getTodos } from "../services/todoService"

const TodoContext = createContext()

export const TodoProvider= ({children})=>{
    const [todos,setTodos] = useState([])

    const fetchTodos =async ()=>{
        const data = await getTodos()
        setTodos(data)
    }

    const addTodo = async(todo)=>{
       const newTodo = await createTodo(todo)
        setTodos(prev=> [...prev,newTodo])
    }

    return(
        <TodoContext.Provider value={{todos,fetchTodos,addTodo}}>
            {children}
        </TodoContext.Provider>
    )
}

export default TodoContext