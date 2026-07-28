import { z } from "zod"

import type { LoginRequestDto } from "@/features/auth/dto"
import { AppError } from "@/lib/errors/AppError"
import { ERROR_CODES } from "@/lib/constants/codes/errorCode"

const loginRequestSchema = z.object({
    loginId: z
        .string({ error: "로그인 아이디를 입력해주세요." })
        .trim()
        .min(1, "로그인 아이디를 입력해주세요.")
        .max(20, "아이디는 20자 이하여야 합니다."),

    password: z
        .string({ error: "비밀번호를 입력해주세요." })
        .min(1, "비밀번호를 입력해주세요.")
        .max(72, "비밀번호는 72자 이하여야 합니다.")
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
            statusCode: 400,
            details: mapValidationDetails(result.error)
        })
    }

    return result.data
}