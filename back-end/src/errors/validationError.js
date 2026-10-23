import AppError from "./AppError.js"

const validationError = (schema, data) => {
    const validation = schema.safeParse(data)

    if (!validation.success) {
        throw new AppError("Dados inválidos", 400)
    }

    return validation.data
}

export default validationError