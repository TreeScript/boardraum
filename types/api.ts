export interface ApiErrorBody {
    code: string
    message: string
    details: unknown | null
}

export interface PaginationMeta {
    page: number
    pageSize: number
    totalCount: number
    totalPages: number
}

export interface ApiResponse<T, M = null> {
    succcess: boolean
    data: T | null
    meta: M | null
    error: ApiErrorBody | null
}