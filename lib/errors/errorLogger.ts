interface ErrorLogContext {
    method?: string
    pathname?: string
    memberId?: string
    requestId?: string
}

export const logServerError = (
    error: unknown,
    context: ErrorLogContext = {}
): void => {
    console.error("[BOARDLAUM_SERVER_ERROR]", {
        ...context,
        error
    })
}