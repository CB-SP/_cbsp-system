//########## USER DTOS ##########

export const loginDto = (data) => {
    const { email, password } = data

    return {
        "email": email,
        "password": password
    }
}

/*export const registerDto = (data) => {
    const { name, surname, email, password, role, type } = data

    return {
        "name": name,
        "surname": surname,
        "email": email,
        "password": password,
        "role": role,
        "type": type
    }
}*/

//########## PROJECT DTOS ##########

export const createProjectDto = (data) => {
    const { project_name, start_date, end_date, category, description, status } = data

    return {
        "project_name": project_name,
        "start_date": start_date,
        "end_date": end_date,
        "category": category,
        "description": description,
        "status": status
    }
}

export const updateProjectDto = (data) => {
    const { project_name, start_date, end_date, category, description } = data

    return {
        "project_name": project_name,
        "start_date": start_date,
        "end_date": end_date,
        "category": category,
        "description": description
    }
}

export const statusUpdateDto = (data) => {
    const { status } = data

    return {
        "status": status
    }
}