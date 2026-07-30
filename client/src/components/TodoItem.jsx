import React from 'react'

function TodoItem({todo}) {
  return (
    <div>
        <p>{todo.title}</p>
        <button>Edit</button>
        <button>Delete</button>
    </div>
  )
}

export default TodoItem