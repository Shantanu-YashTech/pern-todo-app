import React from 'react'
import { useState } from 'react'

function TodoForm({input,setInput}) {
   


  return (
    <div>
        <form>
            <input type="text" value={input} onChange={(e)=> setInput(e.target.value)} placeholder='Enter a Todo'/>
            <button>Add Todo</button>
        </form>
    </div>
  )
}

export default TodoForm