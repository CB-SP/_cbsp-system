import "dotenv/config"
import express from "express"
import router from "./routes/index.js"
import cors from "cors"
import error_middleware from "./middlewares/error.middleware.js"

const app = express()

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true
}));

app.use(express.json())

app.use(router)

app.use(error_middleware)

export default app