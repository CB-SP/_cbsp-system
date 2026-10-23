import mysql from "mysql2/promise"
import { HOST, USER, PASSWORD, DBNAME } from "../config/config.js"
import AppError from "../errors/AppError.js"

let pool

try {
    pool = mysql.createPool({
        host: HOST,
        user: USER,
        password: PASSWORD,
        database: DBNAME
    })

    console.log("Database connected")
} catch (error) {
    throw new AppError(`Falha na conexão com o banco de dados: ${error}`, 500)
}

export default pool