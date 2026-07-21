import {
    createAccessToken,
    createRefreshToken,
    setAuthCookies
} from "@/lib/auth"
import { createSuccessResponse } from "@/lib/api/apiResponse"
import { withApiHandler } from "@/lib/api/routeHandler"

export const POST = withApiHandler(async () => {
    const memberId = "11111111-1111-1111-1111-111111111111"
    const sessionId = "22222222-2222-2222-2222-222222222222"

    const accessToken = await createAccessToken({
        memberId,
        sessionId,
        roles: ["ADMIN"],
        permissions: ["member.read"]
    })

    const refreshToken = await createRefreshToken({ memberId, sessionId })

    await setAuthCookies(accessToken, refreshToken)

    return createSuccessResponse({
        message: "인증 쿠키가 저장되었습니다."
    })
})