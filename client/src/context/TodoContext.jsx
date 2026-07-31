import { useState } from "react"
import { createContext } from "react"
import { createTodo, getTodos,removeTodo,updateTodoApi } from "../services/todoService"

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

    const deleteTodo = async(id)=>{
        await removeTodo(id)
        setTodos((prev)=> prev.filter((todo)=> todo.id !== id))
    }

    const updateTodo = async(id,todoData)=>{
        const updatedTodo = await updateTodoApi(id,todoData)
        setTodos((prev)=> prev.map((todo)=> todo.id === id ? updatedTodo : todo))
    }
    

    return(
        <TodoContext.Provider value={{todos,fetchTodos,addTodo,deleteTodo,updateTodo}}>
            {children}
        </TodoContext.Provider>
    )
}

export default TodoContext