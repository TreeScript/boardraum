import type { VerifiedAccessToken } from "@/lib/auth/tokenTypes"
import { AppError } from "@/lib/errors/AppError"
import { ERROR_CODES } from "@/lib/constants/codes/errorCode"

export const hasRole = (session: VerifiedAccessToken, roleCode: string): boolean => {
    return session.roles.includes(roleCode)
}

export const hasPermssion = (session: VerifiedAccessToken, permissionCode: string): boolean => {
    return session.permissions.includes(permissionCode)
}

export const hasAnyPermission = (session: VerifiedAccessToken, permissionCode: string[]): boolean => {
    return permissionCode.some(
        permissionCode =>
            hasPermssion(session, permissionCode)
    )
}

export const hasAllPermissions = (session: VerifiedAccessToken, permissionCode: string[]): boolean => {
    return permissionCode.every(
        permissionCode =>
            hasPermssion(session, permissionCode)
    )
}

export const requirePermission = (session: VerifiedAccessToken, permissionCode: string): void => {
    if(hasPermssion(session, permissionCode)) {
        return
    }

    throw new AppError({
        code: ERROR_CODES.FORBIDDEN,
        message: "해당 기능을 사용할 권한이 없습니다.",
        statusCode: 403,
        details: { requirePermission: permissionCode }
    })
}

export const requireRole = (session: VerifiedAccessToken, roleCode: string): void => {
    if(hasRole(session, roleCode)) {
        return
    }

    throw new AppError({
        code: ERROR_CODES.FORBIDDEN,
        message: "해당 페이지에 접근할 권한이 없습니다.",
        statusCode: 403,
        details: { requireRole: roleCode }
    })
}