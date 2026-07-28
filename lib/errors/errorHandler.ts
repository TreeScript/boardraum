import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library"
import { createErrorResponse } from "../api/apiResponse"
import { ERROR_CODES } from "../constants/codes/errorCode"
import { isAppError } from "./isAppError"
import { logServerError } from "./errorLogger"
import { ZodError } from "zod"

interface ErrorHandlerContext {
    method?: string
    pathname?: string
    memberId?: string
    requestId?: string
}

const handlePrismaError = (error: PrismaClientKnownRequestError): Response => {
    switch (error.code) {
        case "P2002":
            return createErrorResponse(
                {
                    code: ERROR_CODES.CONFLICT,
                    message: "이미 등록된 데이터입니다.",
                    details: error.meta ?? null
                },
                409
            )
        
        case "P2025":
            return createErrorResponse(
                {
                    code: ERROR_CODES.NOT_FOUND,
                    message: "요청한 데이터를 찾을 수 없습니다.",
                    details: error.meta ?? null
                },
                404
            )
        
        default:
            return createErrorResponse(
                {
                    code: ERROR_CODES.DATABASE_ERROR,
                    message: "데이터베이스 처리 중 오류가 발생했습니다.",
                    details: null
                },
                500
            )
    }
}

export const handleApiError = (
    error: unknown,
    context: ErrorHandlerContext = {}
): Response => {
    if(isAppError(error)) {
        if(error.statusCode >= 500) {
            logServerError(error, context)
        }

        return createErrorResponse(
            {
                code: error.code,
                message: error.message,
                details: error.details
            },
            error.statusCode
        )
    }

    if(error instanceof ZodError) {

        const zodErrorResponse = {
            code: ERROR_CODES.VALIDATION_ERROR,
            message: "입력값이 올바르지 않습니다.",
            details: error.issues
        }

        return createErrorResponse(zodErrorResponse, 400)
    }

    if(
        error instanceof
        PrismaClientKnownRequestError
    ) {
        logServerError(error, context)

        return handlePrismaError(error)
    }

    logServerError(error, context)

    return createErrorResponse(
        {
            code: ERROR_CODES.INTERNAL_SERVER_ERROR,
            message: "서버 내부 오류가 발생했습니다.",
            details: null
        },
        500
    )
}