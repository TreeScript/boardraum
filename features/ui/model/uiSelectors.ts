import type { RootState } from "@/store/store"


export const selectGlobalLoading = (state: RootState): boolean => {
    return state.ui.isGlobalLoading
}

export const selectToast = (state: RootState) => {
    return state.ui.toast
}