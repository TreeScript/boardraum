import { prisma } from "@/lib/prisma/prisma"

interface DatabaseHealthResult {
    currentTime: Date
}

export const checkDatabaseConnection = async (): Promise<DatabaseHealthResult> => {
    const result = await prisma.$queryRaw<
        Array<{
            current_time: Date
        }>
    >`
        SELECT NOW() AS current_time
    `

    return {
        currentTime: result[0].current_time
    }
}