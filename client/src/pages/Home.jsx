import React, { useEffect, useState } from "react";
import useTodo from "../hooks/useTodo";

function Home() {
    const { todos, fetchTodos, addTodo ,deleteTodo,updateTodo} = useTodo();
    const [input, setInput] = useState("");
    const[editingId,setEditingId] = useState(null)

    useEffect(() => {
        fetchTodos();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const title = input.trim();

        if (!title) return;

        try {
            if(editingId !== null){
                await updateTodo(editingId,{title})
                setEditingId(null)
                setInput("");
            }else{
                await addTodo({ title });
                setInput("");
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async(id)=>{
        await deleteTodo(id)
    }

    const handleEdit = (todoData)=>{
        setInput(todoData.title)
        setEditingId(todoData.id)
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter a todo"
                />
                <button type="submit">
                    {
                        editingId !== null ? "update" : "Add"
                    }
                </button>
            </form>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <p>{todo.title}</p>
                        <button onClick={()=> handleDelete(todo.id)}>delete</button>
                        <button onClick={()=> handleEdit(todo)}>Edit</button>

                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Home;