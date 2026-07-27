import { NextRequest, NextResponse } from "next/server"
import { createJoinApplication } from "@/features/application/service/joinApplicationService"
import { createJoinApplicationSchema } from "@/features/application"
import { handleApiError } from "@/lib/errors/errorHandler"

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const dto = createJoinApplicationSchema.parse(body)
        const result = await createJoinApplication(dto)
    
        return NextResponse.json(
            {
                success: true,
                data: result
            },
            { status: 201 }
        )
    } catch (error) {
        return handleApiError(error, {
            method: request.method,
            pathname: request.nextUrl.pathname
        })
    }
}