import { getAccessTokenCookie } from "@/lib/auth/cookie"
import { verifyAccessToken } from "@/lib/auth/jwt"
import { AppError } from "@/lib/errors/AppError"
import { ERROR_CODES } from "@/lib/constants/codes/errorCode"
import type { VerifiedAccessToken } from "@/lib/auth/tokenTypes"

export const getCurrentSession = async (): Promise<VerifiedAccessToken | null> => {
    const accessToken = await getAccessTokenCookie()
    if(!accessToken) {
        return null
    }

    try {
        return await verifyAccessToken(accessToken)
    } catch {
        return null
    }
}

export const requireCurrentSession = async (): Promise<VerifiedAccessToken> => {
    const session = await getCurrentSession()
    if(!session) {
        throw new AppError({
            code: ERROR_CODES.UNAUTHORIZED,
            message: "로그인이 필요합니다.",
            statusCode: 401
        })
    }

    return session
}