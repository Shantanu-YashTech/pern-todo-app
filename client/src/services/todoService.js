import axios from 'axios'

const api = axios.create(
    {baseURL:"http://localhost:5000"}
)

export const getTodos = async()=>{
    const result = await api.get("/todo")
    return result.data
}

export const createTodo = async(todoData)=>{
    const result =await api.post("/todo",todoData)
    return result.data
}

export const removeTodo = async(id)=>{
   const result= await api.delete(`/todo/${id}`)
   return result.data
}

export const updateTodoApi = async(id,todoData)=>{
    const result = await api.put(`/todo/${id}`,todoData)
    return result.data
}
