import type { NextRequest } from "next/server"
import { AppError } from "@/lib/errors/AppError"
import { ERROR_CODES } from "@/lib/constants/codes/errorCode"

export const parseJsonBody = async (request: NextRequest): Promise<unknown> => {
    try {
        return await request.json()
    } catch {
        throw new AppError({
            code: ERROR_CODES.BAD_REQEUST,
            message: "올바른 JSON 요청이 아닙니다.",
            statusCode: 400
        })
    }
}