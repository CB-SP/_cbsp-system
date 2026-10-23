import { Router } from "express"
import asyncHandler from "../utils/asyncHandler.js"
import * as controllers from "../controllers/user.controllers.js"

const router = Router()

router.post("/login", asyncHandler(controllers.login))
//router.post("/register", asyncHandler(controllers.register))

export default router