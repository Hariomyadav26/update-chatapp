import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
dotenv.config()
import cors from "cors"
import userRouter from "./routes/user.routes.js"
import messageRouter from "./routes/message.routes.js"
import { app, server } from "./socket/socket.js"

const port = process.env.PORT || 8000
const allowedOrigins = (process.env.FRONTEND_URL || "https://update-chatapp.onrender.com")
  .split(",")
  .map((origin) => origin.trim())

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true)
        }
        return callback(new Error("Origin not allowed by CORS"))
    },
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/message",messageRouter)
app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }))

const startServer = async () => {
    await connectDb()
    server.listen(port, () => {
        console.log(`server started on port ${port}`)
    })
}

startServer()
