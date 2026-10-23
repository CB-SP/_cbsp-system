import "dotenv/config"
import express from "express"
import router from "./routes/index.js"
import errorMiddleware from "./middlewares/errorMiddleware.js"

const app = express()

app.use(express.json())

app.use(router)

app.use(errorMiddleware)

export default app