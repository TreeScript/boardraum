import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { ToastState, ToastType, UiState } from "@/features/ui/model/uiTypes"

const initialToastState: ToastState = {
    isOpen: false,
    type: "info",
    message: ""
}

const initialState: UiState = {
    isGlobalLoading: false,
    toast: initialToastState
}

interface ShowToastPayload {
    type: ToastType
    message: string
}

const uiSlice = createSlice({
    name: "ui",
    initialState,
    reducers: {
        startGlobalLoading: state => {
            state.isGlobalLoading = true
        },

        stopGlobalLoading: state => {
            state.isGlobalLoading = false
        },

        showToast: (state, action: PayloadAction<ShowToastPayload>) => {
            state.toast = {
                isOpen: true,
                type: action.payload.type,
                message: action.payload.message
            }
        },

        hideToast: state => {
            state.toast = {
                ...initialToastState
            }
        }
    }
})

export const {
    startGlobalLoading,
    stopGlobalLoading,
    showToast,
    hideToast
} = uiSlice.actions

export default uiSlice.reducer