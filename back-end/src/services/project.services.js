import AppError from "../errors/AppError.js"
import compareDates from "../utils/compare.project.dates.js"
import * as repositories from "../repositories/project.repositories.js"
import { randomUUID } from "node:crypto"

export const create = async (project_data, created_by, updated_by) => {
    const { project_name, start_date, end_date, category, description, status } = project_data

    if (!compareDates(start_date, end_date)) {
        throw new AppError("Datas inválidas", 400)
    }

    const project_id = randomUUID()

    const project = await repositories.create(project_id, project_name, start_date, end_date, category, description, status, created_by, updated_by)

    if (!project) {
        throw new AppError("Falha ao criar projecto. Tente novamente mais tarde", 500)
    }

    return { 
        "id": project_id, 
        "project_name": project_name
    }
}

export const getAll = async () => {
    const projects = await repositories.getAll()

    return projects
}

export const update = async (project_data, project_id, updated_by) => {
    const { project_name, start_date, end_date, category, description } = project_data

    if (!compareDates(start_date, end_date)) {
        throw new AppError("Datas inválidas", 400)
    }

    const project = await repositories.update(project_name, start_date, end_date, category, description, project_id, updated_by)

    if (!project) {
        throw new AppError("Falha ao actualizar projecto. Tente novamente mais tarde", 500)
    }

    return {
        "id": project_id,
        "project_name": project_name
    }
}

export const drop = async (project_id) => {
    const current_date = new Date()

    const project = await repositories.drop(current_date, project_id)

    if (!project) {
        throw new AppError("Falha ao eliminar projecto. Tente novamente mais tarde", 500)       
    }

    return project_id
}

export const statusUpdate = async (project_status, project_id, updated_by) => {
    const { status } = project_status

    const project_status_updated = await repositories.statusUpdate(status, project_id, updated_by)

    if (!project_status_updated) {
        throw new AppError("Falha ao actualizar status do projecto. Tente novamente mais tarde", 500)
    }

    return {
        "id": project_id,
        "status": status
    }
}

export const getCompletedProjects = async () => {
    const completed_projects = await repositories.getCompletedProjects()

    return completed_projects
}