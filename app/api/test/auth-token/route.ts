import {
    createAccessToken,
    createRefreshToken,
    verifyAccessToken,
    verifyRefreshToken
} from "@/lib/auth"
import {
    createSuccessResponse
} from "@/lib/api/apiResponse"
import {
    withApiHandler
} from "@/lib/api/routeHandler"

export const GET = withApiHandler(
    async () => {
        const accessToken = await createAccessToken({
            memberId:
                "11111111-1111-1111-1111-111111111111",
            sessionId:
                "22222222-2222-2222-2222-222222222222",
            roles: ["ADMIN"],
            permissions: [
                "member.read",
                "member.approve"
            ]
        })

        const refreshToken =
            await createRefreshToken({
                memberId:
                    "11111111-1111-1111-1111-111111111111",
                sessionId:
                    "22222222-2222-2222-2222-222222222222"
            })

        const accessPayload =
            await verifyAccessToken(
                accessToken
            )

        const refreshPayload =
            await verifyRefreshToken(
                refreshToken
            )

        return createSuccessResponse({
            accessPayload,
            refreshPayload
        })
    }
)