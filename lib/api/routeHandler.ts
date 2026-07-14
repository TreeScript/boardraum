import type { NextRequest } from "next/server"
import { handleApiError } from "../error/errorHandler"

export type ApiRouteHandler<Context = Record<string, never>> = (
    request: NextRequest,
    context: Context
) => Promise<Response> 

export const withApiHandler = <Context = Record<string, never>>(handler: ApiRouteHandler<Context>) => {
    return async (
        request: NextRequest,
        context: Context
    ): Promise<Response> => {
        try {
            return await handler(request, context)
        }catch (error) {
            const url = new URL(request.url)

            return handleApiError(error, {
                method: request.method,
                pathname: url.pathname,
                requestId: request.headers.get("x-request-id") ?? undefined
            })
        }
    }
}