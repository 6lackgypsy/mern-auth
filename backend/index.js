import cookieParser from "cookie-parser"
import dotenv from "dotenv"
import express from "express"
import path from "path"
import { fileURLToPath } from "url"
import { connectDB } from "./db/connectDB.js"
import authRoutes from "./routes/auth.route.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.resolve(__dirname, ".env") })

connectDB()

const app = express()
const PORT = process.env.PORT || 8000

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRoutes)

app.listen(PORT, () => console.log(`Server running on port: ${PORT}`))
