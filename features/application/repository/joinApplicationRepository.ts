import type { Prisma } from "@prisma/client"

export const create = (
    tx: Prisma.TransactionClient,
    data: Prisma.JoinApplicationCreateInput
) => {
    return tx.joinApplication.create({
        data
    })
}