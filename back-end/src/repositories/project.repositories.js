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
        "SELECT bin_to_uuid(id) AS id, project_name, registered_at, start_date, end_date, category, description, status FROM projects WHERE status != 'completed' ORDER BY project_name"
    )

    return projects
}

export const update = async (project_name, start_date, end_date, category, description, project_id, updated_by) => {
    const [project] = await pool.execute(
        "UPDATE projects SET project_name = ?, start_date = ?, end_date = ?, category = ?, description = ?, updated_by = uuid_to_bin(?) WHERE id = uuid_to_bin(?) LIMIT 1",
        [project_name, start_date, end_date, category, description, updated_by, project_id]
    )

    return project.affectedRows
}

export const drop = async (current_date, project_id) => {
    const [project] = await pool.execute(
        "UPDATE projects SET deleted_at = ? WHERE id = uuid_to_bin(?) LIMIT 1",
        [current_date, project_id]
    )

    return project.affectedRows
}

export const statusUpdate = async (project_status, project_id, updated_by) => {
    const [project] = await pool.execute(
        "UPDATE projects SET status = ?, updated_by = uuid_to_bin(?) WHERE id = uuid_to_bin(?) LIMIT 1",
        [project_status, updated_by, project_id]
    )

    return project.affectedRows
}

export const getCompletedProjects = async () => {
    const [completed_projects] = await pool.execute(
        "SELECT bin_to_uuid(id) AS id, project_name, registered_at, start_date, end_date, category, description FROM projects WHERE status = 'completed' ORDER BY 'project_name'"
    )

    return completed_projects
}