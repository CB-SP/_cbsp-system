import { loginDto } from "../dtos/dtos.js"
import { loginSchema } from "../validations/validations.js"
import validationError from "../errors/validation.error.js"
import * as services from "../services/user.services.js"

export const login = async (req, res) => {
    const credentials = validationError(loginSchema, loginDto(req.body))

    const token = await services.login(credentials)

    res.status(200).json({
        "success": true,
        "message": "Login efectuado com sucesso",
        "token": token
    })
}

/*export const register = async (req, res) => {
    const registerData = registerDto(req.body)
    const validateRegisterData = validationError(registerSchema, registerData)

    const user = await services.register(validateRegisterData)

    res.status(200).json({
        "success": true,
        "message": "Usuário criado com sucesso",
        "token": user
    })
}*/