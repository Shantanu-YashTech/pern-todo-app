import app from './app.js'
import { connectDB} from './config/db.js'

const startServer = async () => {
    try {
        await connectDB()

        const PORT = process.env.PORT
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error("❌ Failed to start the server");
    }
}

startServer()