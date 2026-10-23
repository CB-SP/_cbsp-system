import "dotenv/config"
import express from "express"
import router from "./routes/index.js"
import cors from "cors"
import errorMiddleware from "./middlewares/errorMiddleware.js"

const app = express()

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true
}));

app.use(express.json())

app.use(router)

app.use(errorMiddleware)

export default app