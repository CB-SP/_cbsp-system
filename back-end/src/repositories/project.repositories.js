import pool from "../database/db.js"

export const create = async (id, project_name, start_date, end_date, category, description, status, created_by, updated_by) => {
    const [project] = await pool.execute(
        "INSERT INTO projects (id, project_name, start_date, end_date, category, description, status, created_by, updated_by) VALUES (uuid_to_bin(?), ?, ?, ?, ?, ?, ?, uuid_to_bin(?), uuid_to_bin(?))",
        [id, project_name, start_date, end_date, category, description, status, created_by, updated_by]
    )

    return project.affectedRows
}

export const getAll = async () => {
    const [projects] = await pool.execute(
        "SELECT bin_to_uuid(id) AS id, project_name, registered_at, start_date, end_date, category, description FROM projects ORDER BY 'project_name'"
    )

    return projects
}

export const update = async (project_name, start_date, end_date, category, description, id, user_id) => {
    const [project] = await pool.execute(
        "UPDATE projects SET project_name = ?, start_date = ?, end_date = ?, category = ?, description = ?, updated_by = uuid_to_bin(?) WHERE id = uuid_to_bin(?) LIMIT 1",
        [project_name, start_date, end_date, category, description, user_id, id]
    )

    return project.affectedRows
}

export const drop = async (date, id) => {
    const [project] = await pool.execute(
        "UPDATE projects SET deleted_at = ? WHERE id = uuid_to_bin(?) LIMIT 1",
        [date, id]
    )

    return project.affectedRows
}

export const status_update = async (status, project_id, user_id) => {
    const [project] = await pool.execute(
        "UPDATE projects SET status = ?, updated_by = uuid_to_bin(?) WHERE id = uuid_to_bin(?) LIMIT 1",
        [status, user_id, project_id]
    )

    return project.affectedRows
}

export const getCompletedProjects = async () => {
    const [completed_projects] = await pool.execute(
        "SELECT bin_to_uuid(id) AS id, project_name, registered_at, start_date, end_date, category, description FROM projects WHERE status = 'completed' ORDER BY 'project_name'"
    )

    return completed_projects
}