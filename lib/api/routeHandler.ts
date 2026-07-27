import type { NextRequest } from "next/server"
import { handleApiError } from "../errors/errorHandler"

export interface ApiRouteContext<Params = unknown> {
    params: Promise<Params>
}

export type ApiRouteHandler<Params = unknown> = (
    request: NextRequest,
    context: ApiRouteContext<Params>
) => Promise<Response> 

export const withApiHandler = <Params = unknown>(handler: ApiRouteHandler<Params>) => {
    return async (
        request: NextRequest,
        context: ApiRouteContext<Params>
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