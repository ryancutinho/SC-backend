import express from 'express'
import mongoConnection from './db.js'
import cors from 'cors'
import dotenv from 'dotenv'
import userRoutes from './routes/authRoutes.js'
import postRoutes from './routes/postRoutes.js'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

dotenv.config()

// Get current directory for ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.use(express.json()) 

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true })
}

// Serve static files from uploads directory
app.use('/uploads', express.static(uploadsDir))

mongoConnection();
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}))

const PORT = process.env.PORT || 5000

//test Api(optional)
app.get("/test",(req,res)=>{
    res.send("hello world")
})

app.use('/auth', userRoutes)
app.use('/post', postRoutes)

app.listen(PORT,()=>{
    console.log("My new server running on "+PORT)
})
