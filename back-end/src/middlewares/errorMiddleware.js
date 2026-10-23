import AppError from "../errors/AppError.js"

const errorMiddleware = (error, req, res, next) => {
    const status = error instanceof AppError ? error.statusCode : 500
    const message = error instanceof AppError ? error.message : "Erro interno do servidor"

    console.log(error)

    return res.status(status).json({
        "success": false,
        "message": message,
        "status": status
    })
}

export default errorMiddleware