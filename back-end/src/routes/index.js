import { Router } from "express"
import userRoutes from "./user.routes.js"
import projectRoutes from "./project.routes.js"

const router = Router()

router.use("/api/users", userRoutes)
router.use("/api/projects", projectRoutes)

export default router