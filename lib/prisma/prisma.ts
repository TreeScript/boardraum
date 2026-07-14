import { PrismaClient } from "@prisma/client"

const createPrismaClient = (): PrismaClient => {
    return new PrismaClient({
        log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"]
    })
}

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()
if(process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma
}

//  함수 분리
/*
    Prisma 생성을 함수로 분리하면, 이후에 다음 설정을 추가하기 편하다.
    SSL 옵션
    연결 풀 설정
    쿼리 로깅
    테스트용 Prisma 대체
    개발 / 운영 환경 분리

*/