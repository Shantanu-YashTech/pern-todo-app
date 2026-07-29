import { pool } from "../config/db.js"

export const createTodo = async (req, res) => {
    try {
        const { title } = req.body
        if(!title || title.trim() === "") {
            return res.status(400).json({ error: "Title is required" })
        }
        const newTodo = await pool.query("INSERT INTO todos(title) VALUES($1) RETURNING *", [title])

        res.status(201).json({
            message: "Todo created successfully",
            todo: newTodo.rows[0]
        });
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const getTodos = async (req,res)=>{
    try {
        const result = await pool.query("SELECT * FROM todos ORDER BY id ASC")

        res.status(200).json(result.rows)

    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const getSingleTodo = async(req,res)=>{
    try {
        const {id} = req.params

        const result = await pool.query("SELECT * FROM todos WHERE id = $1",[id])

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Todo not found",
            });
        }

        res.status(200).json(result.rows[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const updateTodo = async (req,res)=>{
    try {
        const {id} = req.params
        const {title,completed} = req.body

        const result = await pool.query("UPDATE todos SET title = $1, completed = $2, updated_at = NOW() WHERE id = $3 RETURNING *",[title,completed,id])

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Todo not found",
            });
        }

        res.status(200).json({
            message: "Todo updated successfully",
            todo: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const deleteTodo = async(req,res)=>{
    try {
        const {id} = req.params

        const result=await pool.query("DELETE FROM todos WHERE id = $1 RETURNING *",[id])

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Todo not found",
            });
        }

        res.status(200).json({
            message:"Todo deleted successfully"
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

//newTodo.rows[0] means that we are accessing the first row of the result set returned by the query. 
// The query returns an array of rows, 
// and since we are inserting a single todo, we expect only one row to be returned. 
// Therefore, we access the first element of the array using [0] to get the newly created todo item.