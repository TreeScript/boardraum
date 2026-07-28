import { cookies } from "next/headers"
import { AUTH_CONFIG } from "@/config/auth"
import { COOKIE_CONFIG } from "@/config/cookie"

const getCookieOptions = (maxAge: number) => {
    return {
        httpOnly: COOKIE_CONFIG.httpOnly,
        secure: COOKIE_CONFIG.secure,
        sameSite: COOKIE_CONFIG.sameSite,
        path: COOKIE_CONFIG.path,
        maxAge
    } as const
}

export const setAccessTokenCookie = async (token: string): Promise<void> => {
    const cookieStore = await cookies()

    cookieStore.set(
        COOKIE_CONFIG.accessTokenName,
        token,
        getCookieOptions(AUTH_CONFIG.accessTokenMaxAge)
    )
}

export const setRefreshTokenCookie = async (token: string): Promise<void> => {
    const cookieStore = await cookies()

    cookieStore.set(
        COOKIE_CONFIG.refreshTokenName,
        token,
        getCookieOptions(
            AUTH_CONFIG.refreshTokenMaxAge
        )
    )
}

export const setAuthCookies = async (accessToken: string, refreshToken: string): Promise<void> => {
    const cookieStore = await cookies()

    cookieStore.set(
        COOKIE_CONFIG.accessTokenName,
        accessToken,
        getCookieOptions(AUTH_CONFIG.accessTokenMaxAge)
    )

    cookieStore.set(
        COOKIE_CONFIG.refreshTokenName,
        refreshToken,
        getCookieOptions(AUTH_CONFIG.refreshTokenMaxAge)
    )
}

export const getAccessTokenCookie = async (): Promise<string | null> => {
    const cookieStore = await cookies()

    return (
        cookieStore.get(COOKIE_CONFIG.accessTokenName)?.value ?? null
    )
}

export const getRefreshTokenCookie = async (): Promise<string | null> => {
    const cookieStore = await cookies()

    return (
        cookieStore.get(COOKIE_CONFIG.refreshTokenName)?.value ?? null
    )
}

export const clearAuthCookies = async (): Promise<void> => {
    const cookieStore = await cookies()

    cookieStore.delete(COOKIE_CONFIG.accessTokenName)
    cookieStore.delete(COOKIE_CONFIG.refreshTokenName)
}