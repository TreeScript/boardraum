import type { ErrorCode } from "../constants/codes/errorCode"

interface AppErrorOptions {
    code: ErrorCode
    message: string
    statusCode?: number
    details?: unknown
    cause?: unknown
}

export class AppError extends Error {
    public readonly code: ErrorCode
    public readonly statusCode: number
    public readonly details: unknown | null
    public override readonly cause?: unknown

    constructor({
        code,
        message,
        statusCode = 500,
        details = null,
        cause
    }: AppErrorOptions) {
        super(message)

        this.name = "AppError"
        this.code = code
        this.statusCode = statusCode
        this.details = details
        this.cause = cause

        Object.setPrototypeOf(this, AppError.prototype)
    }
}