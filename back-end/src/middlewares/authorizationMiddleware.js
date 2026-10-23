import AppError from "../errors/AppError.js"

const authorizationMiddleware = (roles) => (req, res, next) => {
    if (!req.user) {
        throw new AppError("Usuário não autenticado", 401)
    }

    if (!roles.includes(req.user.role)) {
        throw new AppError("Não possui autorização para acessar este recurso", 403)
    }

    next()
}

export default authorizationMiddleware