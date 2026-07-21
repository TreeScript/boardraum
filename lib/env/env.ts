const getRequiredEnv = (key: string): string => {
    const value = process.env[key]
    if(!value) {
        throw new Error(`필수 환경변수가 없습니다: ${key}`)
    }
    
    return value
}

export const env = {
    databaseUrl: getRequiredEnv("DATABASE_URL"),

    jwtAccessSecret: getRequiredEnv("JWT_ACCESS_SECRET"),
    jwtRefreshSecret: getRequiredEnv("JWT_REFRESH_SECRET"),

    nodeEnv: process.env.NODE_ENV ?? "development"
} as const

// 환경변수가 빠진 상태로 애플리케이션이 실행 되는 걸 초기에 막음