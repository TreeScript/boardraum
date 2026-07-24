import type { Prisma, AuthProvider } from "@prisma/client"
import { prisma } from "@/lib/prisma/prisma"

export const findByLoginId = (provider: AuthProvider, loginId: string) => {
    return prisma.authAccount.findUnique({
        where: {
            provider_loginId: {
                provider, // 어떤 로그인 방식인가 → 회원가입, SNG 연동
                loginId
            }
        }
    })
}

export const create = (
    tx: Prisma.TransactionClient,
    data: Prisma.AuthAccountCreateInput
) => {
    return tx.authAccount.create({
        data
    })
}