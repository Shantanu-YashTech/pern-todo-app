import React, { useEffect, useState } from "react";
import useTodo from "../hooks/useTodo";

function Home() {
    const { todos, fetchTodos, addTodo } = useTodo();
    const [input, setInput] = useState("");

    useEffect(() => {
        fetchTodos();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const title = input.trim();

        if (!title) return;

        try {
            await addTodo({ title });
            setInput("");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter a todo"
                />
                <button type="submit">Add Todo</button>
            </form>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <p>{todo.title}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Home;