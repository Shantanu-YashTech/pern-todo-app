import React from 'react'
import TodoItem from './TodoItem'

function TodoList({todos}) {
  return (
    <div>
        <ul>
            {todos.map((todo)=>(
            <TodoItem key={todo.id} todo={todo}/>
        ))}
        </ul>
    </div>
  )
}

export default TodoList