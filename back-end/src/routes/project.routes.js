import { Router } from "express"
import asyncHandler from "../utils/async.handler.js"
import * as controllers from "../controllers/project.controllers.js"
import authenticationMiddlware from "../middlewares/authentication.middleware.js"
import authorizationMiddleware from "../middlewares/authorization.middleware.js"

const router = Router()

router.post("/create", authenticationMiddlware, authorizationMiddleware(["admin", "technical"]),  asyncHandler(controllers.create))
router.get("/all", authenticationMiddlware, authorizationMiddleware(["admin", "techinal"]), asyncHandler(controllers.getAll))
router.patch("/update/:id", authenticationMiddlware, authorizationMiddleware(["admin", "techinal"]), asyncHandler(controllers.update))
router.delete("/delete/:id", authenticationMiddlware, authorizationMiddleware(["admin", "techinal"]), asyncHandler(controllers.drop))
router.put("/status-update/:id", authenticationMiddlware, authorizationMiddleware(["admin", "techinal"]), asyncHandler(controllers.statusUpdate))
router.get("/completed-projects", authenticationMiddlware, authorizationMiddleware(["admin", "techinal"]), asyncHandler(controllers.getCompletedProjects))

export default router