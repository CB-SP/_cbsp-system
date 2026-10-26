import { createProjectDto, updateProjectDto, statusUpdateDto } from "../dtos/dtos.js"
import { createProjectSchema, updateProjectSchema, statusUpdateSchema } from "../validations/validations.js"
import validationError from "../errors/validation.error.js"
import * as services from "../services/project.services.js"

export const create = async (req, res) => {
    const project_data = validationError(createProjectSchema, createProjectDto(req.body))

    const project = await services.create(project_data, req.user.id, req.user.id)

    res.status(200).json({
        "success": true,
        "message": "Projecto criado com sucesso",
        "data": project
    })
}

export const getAll = async (req, res) => {
    const projects = await services.getAll()

    res.status(200).json({
        "success": true,
        "message": "Lista de projectos",
        "data": projects
    })
}

export const update = async (req, res) => {
    const project_data = validationError(updateProjectSchema, updateProjectDto(req.body))

    const project = await services.update(project_data, req.params.id, req.user.id)

    res.status(200).json({
        "success": true,
        "message": "Projecto actualizado com sucesso",
        "data": project
    })
}

export const drop = async (req, res) => {
    const project = await services.drop(req.params.id)
    
    res.status(200).json({
        "success": true,
        "message": "Projecto eliminado com sucesso",
        "data": project
    })
}

export const statusUpdate = async (req, res) => {
    const project_status = validationError(statusUpdateSchema, statusUpdateDto(req.body))

    const project_status_updated = await services.statusUpdate(project_status, req.params.id, req.user.id)

    res.status(200).json({
        "success": true,
        "message": `Projecto actualizado para o status ${project_status_updated.status}`,
        "data": project_status_updated
    })
}

export const getCompletedProjects = async (req, res) => {
    const completed_projects = await services.getCompletedProjects()

    res.status(200).json({
        "success": true,
        "message": "Todos os projectos concluídos",
        "data": completed_projects
    })
}