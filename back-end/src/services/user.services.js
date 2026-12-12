import AppError from "../errors/AppError.js"
import * as repositories from "../repositories/user.repositories.js"
import bcrypt from "bcrypt"
import { randomUUID } from "node:crypto"
import jwt from "jsonwebtoken"
import { JWT_SECRET } from "../config/config.js"

export const login = async (credentials) => {
    const { email, password } = credentials

    const user = await repositories.findByEmail(email)

    if (!user) {
        throw new AppError("Usuário não encontrado", 400)
    }

    const { id, name, role, hash } = user[0]

    const is_password_valid = await bcrypt.compare(password, hash)

    if (!is_password_valid) {
        throw new AppError("Usuário ou password incorrecta", 401)
    }

    const token = jwt.sign(
        { id, name, role },
        JWT_SECRET,
        { expiresIn: "15m"}
    )

    return token
}

export const register = async (data) => {
    const { name, surname, email, password, role, type } = data
    const id = randomUUID()

    const hash = await bcrypt.hash(password, 10)

    const user = await repositories.register(id, name, surname, email, hash, role, type)

    return user
}

export const getAll = async () => {
    const users = await repositories.getAll()

    console.log(users[0])

    return users[0]
}