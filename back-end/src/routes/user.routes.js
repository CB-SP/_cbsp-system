import { Router } from "express"
import asyncHandler from "../utils/async.handler.js"
import * as controllers from "../controllers/user.controllers.js"

const router = Router()

router.post("/login", asyncHandler(controllers.login))
//router.post("/register", async_handler(controllers.register))

export default router