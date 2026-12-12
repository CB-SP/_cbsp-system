import pool from "../database/db.js"

export const findByEmail = async (email) => {
    const [user] = await pool.execute(
        "SELECT BIN_TO_UUID(id) AS id, name, role, password AS hash FROM users WHERE email = ?",
        [email]
    )

    return user
}

export const register = async (id, name, surname, email, password, role, type) => {
    const [row] = await pool.execute(
        "INSERT INTO users (id, name, surname, email, password, role, type) VALUES (UUID_TO_BIN(?), ?, ?, ?, ?, ?, ?)",
        [id, name, surname, email, password, role, type]
    )

    return row
}

export const getAll = async () => {
    const [row] = await pool.execute(
        "SELECT * FROM users"
    )

    return row
}