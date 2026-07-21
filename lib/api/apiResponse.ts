import { NextResponse } from "next/server"
import type { ApiErrorBody, ApiResponse } from "@/types/api"

export const createSuccessResponse = <T, M = null>(
    data: T,
    options?: {
        status?: number
        meta?: M
        headers?: HeadersInit
    }
): NextResponse<ApiResponse<T, M>> => {
    const {
        status = 200,
        meta = null as M,
        headers
    } = options ?? {}

    return NextResponse.json(
        {
            succcess: true,
            data,
            meta,
            error: null
        },
        {
            status,
            headers
        }
    )
}

export const createErrorResponse = (
    error: ApiErrorBody,
    status = 500
): NextResponse<ApiResponse<null>> => {
    return NextResponse.json(
        {
            succcess: false,
            data: null,
            meta: null,
            error
        },
        {
            status
        }
    )
}

export const createNoContentRespone = (): Response => {
    return new Response(null, {
        status: 204
    })
}