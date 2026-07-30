import express from 'express'
import todoRouter from './routes/todoRoutes.js'
import cors from 'cors'

const app = express()

app.use(cors())
app.use(express.json())
app.use('/todo',todoRouter)

export default app