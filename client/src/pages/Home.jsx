import React from 'react'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'
import { useState } from 'react'
import { useEffect } from 'react'
import { getTodos } from '../services/todoService'

function Home() {
     const [input,setInput] = useState("")
     const [todos,setTodos] = useState([])

     const fetchTodos = async ()=>{
        const data = await getTodos()
        console.log(data)
        setTodos(data)
     }

     useEffect(()=>{
        fetchTodos()
     },[])
  return (
    <div>
        <TodoForm input={input} setInput={setInput}/>
        <TodoList todos={todos}/>
    </div>
  )
}

export default Home