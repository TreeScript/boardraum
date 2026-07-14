export type ToastType = | "success" | "error" | "warning" | "info"

export interface ToastState {
    isOpen: boolean
    type: ToastType
    message: string
}

export interface UiState {
    isGlobalLoading: boolean
    toast: ToastState
}