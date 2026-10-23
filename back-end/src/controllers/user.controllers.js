import { loginDto } from "../dtos/dtos.js"
import { loginSchema } from "../validations/validations.js"
import validationError from "../errors/validationError.js"
import * as services from "../services/user.services.js"

export const login = async (req, res) => {
    const loginData = loginDto(req.body)
    const validateLoginData = validationError(loginSchema, loginData)

    const token = await services.login(validateLoginData)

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