import { AppError } from "./AppError"

export const isAppError = (error: unknown): error is AppError => {
    return error instanceof AppError
}