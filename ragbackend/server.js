import dotenv from "dotenv"
import cors from "cors"
import express from "express"
import connectDB from "./config/db.js"
import documentRoutes from "./routes/documentRoutes.js"

dotenv.config()
const app = express()

app.use(cors({
    origin : process.env.RAG_CLIENT_URL

}))

app.use(express.json())

//PDF chatbot APIs
app.use("/api/documents", documentRoutes)

const PORT = process.env.PORT || 5000

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    })
})