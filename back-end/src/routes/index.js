import { Router } from "express"
import user_routes from "./user.routes.js"
import project_routes from "./project.routes.js"

const router = Router()

router.use("/api/users", user_routes)
router.use("/api/projects", project_routes)

export default router