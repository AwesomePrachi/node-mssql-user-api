import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.config.js";
import User from "./models/user.model.js";
import userRouter from "./routes/user.route.js";

dotenv.config()

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
    res.send("Server is running")
})

app.use("/api", userRouter)

const PORT = process.env.PORT || 8000

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
})
