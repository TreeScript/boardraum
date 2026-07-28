import { Prisma } from "@prisma/client"

export type createSessionParams = {
    id: string
    memberId: string
    refreshTokenHash: string
    expiresAt: Date
    userAgent?: string
    ipAddress?: string
}

export const createSession = (tx: Prisma.TransactionClient, params: createSessionParams) => {

const { id, memberId, refreshTokenHash, expiresAt, userAgent, ipAddress } = params
const createSessionData: createSessionParams = {
    id,
    memberId,
    refreshTokenHash,
    expiresAt,
    userAgent,
    ipAddress
}

    return tx.session.create({
        data: createSessionData,
        select: { id: true }
    })
}