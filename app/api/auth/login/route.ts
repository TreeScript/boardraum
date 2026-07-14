import { createSuccessResponse } from "@/lib/api/apiResponse"
import { parseJsonBody } from "@/lib/api/requestBody"
import { withApiHandler } from "@/lib/api/routeHandler"
import { validateLoginRequest } from "@/features/auth/validator/loginValidator"

export const POST = withApiHandler(
    async request => {
        const body = await parseJsonBody(request)
        const input = validateLoginRequest(body)

        return createSuccessResponse({
            message: "로그인 요청 검증 성공",
            loginId: input.loginId
        })
    }
)