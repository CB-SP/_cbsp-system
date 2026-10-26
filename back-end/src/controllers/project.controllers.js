import { createProjectDto, updateProjectDto, status_update_dto } from "../dtos/dtos.js"
import { createProjectsSchema, updateProjectsSchema, status_update_schema } from "../validations/validations.js"
import validationError from "../errors/validationError.js"
import * as services from "../services/project.services.js"

export const create = async (req, res) => {
    const creationData = createProjectDto(req.body)
    const creationValidateData = validationError(createProjectsSchema, creationData)

    const project = await services.create(creationValidateData, req.user.id)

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
    const dataUpdate = updateProjectDto(req.body)
    const dataUpdateValidated = validationError(updateProjectsSchema, dataUpdate)

    const project = await services.update(dataUpdateValidated, req.params.id, req.user.id)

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

export const status_update = async (req, res) => {
    const statusDto = status_update_dto(req.body)
    const statusValidated = validationError(status_update_schema, statusDto)

    const project_status_update = await services.status_update(statusValidated, req.params.id, req.user.id)

    res.status(200).json({
        "success": true,
        "message": `Projecto actualizado para o status ${project_status_update.status}`,
        "data": project_status_update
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