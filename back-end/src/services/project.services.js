import AppError from "../errors/AppError.js"
import compareDates from "../utils/compareProjectDates.js"
import * as repositories from "../repositories/project.repositories.js"
import { randomUUID } from "node:crypto"

export const create = async (project, user_id) => {
    const { project_name, start_date, end_date, category, description, status } = project

    if (!compareDates(start_date, end_date)) {
        throw new AppError("Datas inválidas", 400)
    }

    const id = randomUUID()

    const data = await repositories.create(id, project_name, start_date, end_date, category, description, status, user_id, user_id)

    if (!data) {
        throw new AppError("Falha ao criar projecto. Tente novamente mais tarde", 500)
    }

    return { 
        "id": id, 
        "project_name": project_name
    }
}

export const getAll = async () => {
    const projects = await repositories.getAll()

    return projects
}

export const update = async (project, id, user_id) => {
    const { project_name, start_date, end_date, category, description } = project

    if (!compareDates(start_date, end_date)) {
        throw new AppError("Datas inválidas", 400)
    }

    const project_updated = await repositories.update(project_name, start_date, end_date, category, description, id, user_id)

    if (!project_updated) {
        throw new AppError("Falha ao actualizar projecto. Tente novamente mais tarde", 500)
    }

    return {
        "id": id,
        "project_name": project_name
    }
}

export const drop = async (id) => {
    const date = new Date()

    const project = await repositories.drop(date, id)

    if (!project) {
        throw new AppError("Falha ao eliminar projecto. Tente novamente mais tarde", 500)       
    }

    return id
}

export const status_update = async (data, project_id, user_id) => {
    const { status } = data

    const project_status_update = await repositories.status_update(status, project_id, user_id)

    if (!project_status_update) {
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