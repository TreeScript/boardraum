import { jwtVerify, SignJWT, type JWTPayload } from "jose"
import { AUTH_CONFIG } from "@/config/auth"
import { env } from "@/lib/env/env"
import { AppError } from "@/lib/errors/AppError"
import type {
    AccessTokenPayload,
    RefreshTokenPayload,
    VerifiedAccessToken,
    VerifiedRefreshToken,
} from "@/lib/auth/tokenTypes"
import { ERROR_CODES } from "../constants/codes/errorCode"

const textEncoder = new TextEncoder()

const accessTokenSecret = textEncoder.encode(env.jwtAccessSecret)
const refreshTokenSecret = textEncoder.encode(env.jwtRefreshSecret)

const createBaseToken = (payload: JWTPayload): SignJWT => {

    return new SignJWT(payload)
        .setProtectedHeader({
            alg: "HS256",
            typ: "JWT"
        })
        .setIssuer(AUTH_CONFIG.issuer)
        .setAudience(AUTH_CONFIG.audience)
        .setIssuedAt()
}

export const createAccessToken = async (payload: Omit<AccessTokenPayload, "tokenType">): Promise<string> => {
    return createBaseToken({
        ...payload,
        tokenType: "access"
    })
        .setSubject(payload.memberId)
        .setExpirationTime(
            AUTH_CONFIG.accessTokenExpiresIn
        )
        .sign(accessTokenSecret)
}

export const createRefreshToken = async (payload: Omit<RefreshTokenPayload, "tokenType">): Promise<string> => {
    return createBaseToken({
        ...payload,
        tokenType: "refresh"
    })
        .setSubject(payload.memberId)
        .setExpirationTime(
            AUTH_CONFIG.refreshTokenExpiresIn
        )
        .sign(refreshTokenSecret)
}

const validateStringClaim = (value: unknown, ClaimName: string): string => {
    if(typeof value !== "string" || value.length === 0) {
        throw new AppError({
            code: ERROR_CODES.UNAUTHORIZED,
            message: "유효하지 않은 인증 토큰입니다.",
            statusCode: 401,
            details: { claim: ClaimName }
        })
    }

    return value
}

const validateStringArrayClaim = (value: unknown, ClaimName: string): string[] => {
    if(!Array.isArray(value) || !value.every(item => typeof item === "string")) {
        throw new AppError({
            code: ERROR_CODES.UNAUTHORIZED,
            message: "유효하지 않은 인증 토큰입니다.",
            statusCode: 401,
            details: { claim: ClaimName }
        })
    }

    return value
}

export const verifyAccessToken = async (token: string): Promise<VerifiedAccessToken> => {
    try {
        const { payload } = await jwtVerify(
            token,
            accessTokenSecret,
            {
                issuer: AUTH_CONFIG.issuer,
                audience: AUTH_CONFIG.audience,
                algorithms: ["HS256"]
            }
        )
        if(payload.tokenType !== "access") {
            throw new Error("Invalid token type")
        }

        return {
            memberId: validateStringClaim(payload.memberId, "memberId"),
            sessionId: validateStringClaim(payload.sessionId, "sessionId"),
            roles: validateStringArrayClaim(payload.roles, "roles"),
            permissions: validateStringArrayClaim(payload.permissions, "permission") 
        }
    } catch {
        throw new AppError({
            code: ERROR_CODES.UNAUTHORIZED,
            message: "로그인이 필요합니다.",
            statusCode: 401
        })
    }
}

export const verifyRefreshToken = async (token: string): Promise<VerifiedRefreshToken> => {
    try {
        const { payload } = await jwtVerify(
            token,
            refreshTokenSecret,
            {
                issuer: AUTH_CONFIG.issuer,
                audience: AUTH_CONFIG.audience,
                algorithms: ["HS256"]
            }
        )
        if(payload.tokenType !== "refresh") {
            throw new Error(`Invalid refresh token type: ${String(payload.tokenType)}`)
        }

        return {
            memberId: validateStringClaim(payload.memberId, "memberId"),
            sessionId: validateStringClaim(payload.sessionId, "sessionId"),
        }
    } catch(error) {
        console.error("[AUTH_REFRESH_TOKEN_VERIFY_ERROR]", error)
        throw new AppError({
            code: ERROR_CODES.UNAUTHORIZED,
            message: "인증 정보가 만료되었습니다.",
            statusCode: 401
        })
    }
}