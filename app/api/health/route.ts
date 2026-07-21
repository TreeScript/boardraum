import { createSuccessResponse } from "@/lib/api/apiResponse"
import { withApiHandler } from "@/lib/api/routeHandler"
import { getHealthStatus } from "@/features/health/service/healthService"

export const dynamic = "force-dynamic"

export const GET = withApiHandler(
    async () => {
        const health = await getHealthStatus()

        // console.log(health)
        return createSuccessResponse(health)
    }
)