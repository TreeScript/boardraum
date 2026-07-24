import type { Prisma } from "@prisma/client"
import { prisma } from "@/lib/prisma/prisma"

export const findByNickname = async (nickname: string) => {
    return prisma.member.findUnique({
        where: {
            nickname
        }
    })
    // 멤버 객체 반환 → 받을 때에도 member로 네이밍해서 받아야 한다.
}

export const findByEmail = async (email: string) => {
    return prisma.member.findUnique({
        where: {
            email
        }
    })
}

export const create = (
    tx: Prisma.TransactionClient,
    data: Prisma.MemberCreateInput
) => {
    return tx.member.create({
        data
    })
}