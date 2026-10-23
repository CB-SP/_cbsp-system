import jwt from "jsonwebtoken"
import AppError from "../errors/AppError.js"
import { JWT_SECRET } from "../config/config.js"

const authenticationMiddleware = (req, res, next) => {
    const authorization = req.headers.authorization

    if (!authorization) {
        throw new AppError("Header inexistente", 401)
    }

    const token = authorization.split(" ")[1]

    if (!token) {
        throw new AppError("Token inválido", 401)
    }

    try {
        const user = jwt.verify(token, JWT_SECRET)
        req.user = user
    } catch (error) {
        throw new AppError(`Token inválido: ${error.message}`, 401)
    }

    next()
}

export default authenticationMiddleware