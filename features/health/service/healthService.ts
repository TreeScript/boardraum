import { checkDatabaseConnection } from "../repository/healthRepository"

interface HealthCheckResult {
    status: "ok"
    database: "connected"
    checkedAt: string
    databaseTime: string
}

export const getHealthStatus = async (): Promise<HealthCheckResult> => {
    const database = await checkDatabaseConnection()

    return {
        status: "ok",
        database: "connected",
        checkedAt: new Date().toISOString(),
        databaseTime: database.currentTime.toISOString()
    }
}