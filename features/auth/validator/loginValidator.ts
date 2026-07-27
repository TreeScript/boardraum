import { z } from "zod"

import type { LoginRequestDto } from "@/features/auth/dto"
import { AppError } from "@/lib/errors/AppError"
import { ERROR_CODES } from "@/lib/constants/codes/errorCode"

const loginRequestSchema = z.object({
    loginId: z
        .string()
        .trim()
        .min(4, "아이디는 4자 이상이어야 합니다.")
        .max(50, "아이디는 50자 이하여야 합니다."),

    password: z
        .string()
        .min(8, "비밀번호는 8자 이상이어야 합니다.")
        .max(100, "비밀번호는 100자 이하여야 합니다.")
})

const mapValidationDetails = (error: z.ZodError): Record<string, string[]> => {
    const details: Record<string, string[]> = {}

    for (const issue of error.issues) {
        const field = issue.path.join(".") || "root"
        if(!details[field]) {
            details[field] = []
        }

        details[field].push(issue.message)
    }

    return details
}

export const validateLoginRequest = (input: unknown): LoginRequestDto => {
    const result = loginRequestSchema.safeParse(input)
    if(!result.success) {
        throw new AppError({
            code: ERROR_CODES.VALIDATION_ERROR,
            message: "로그인 입력값을 확인해주세요.",
            statusCode: 422,
            details: mapValidationDetails(result.error)
        })
    }

    return result.data
}