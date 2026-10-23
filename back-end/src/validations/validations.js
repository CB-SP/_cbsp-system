import { optional, z } from "zod"

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().trim().min(8)
}).strict()

/*export const registerSchema = z.object({
    name: z.string().trim(),
    surname: z.string().trim(),
    email: z.email(),
    password: z.string().trim().min(8),
    role: z.enum(["admin", "technical", "financial", "administrative", "commercial", "marketer"]),
    type: z.enum(["co-founder", "employee"])
})*/

export const createProjectsSchema = z.object({
    project_name: z.string().trim().min(3),
    start_date: z.iso.date().nullable().optional(),
    end_date: z.iso.date().nullable().optional(),
    category: z.enum(["networks", "development", "technical"]),
    description: z.string().trim().min(20),
    status: z.enum(["queued", "under negotiation", "closed", "in development", "completed", "out for delivery", "delivered", "on hold", "cancelled"]).default("queued").optional()
})

export const updateProjectsSchema = z.object({
    project_name: z.string().trim().min(3),
    start_date: z.iso.date().nullable().optional(),
    end_date: z.iso.date().nullable().optional(),
    category: z.enum(["networks", "development", "techinal"]),
    description: z.string().trim().min(20)
})

export const status_update_schema = z.object({
    status: z.enum(["queued", "under negotiation", "closed", "in development", "completed", "out for delivery", "delivered", "on hold", "cancelled"])
})