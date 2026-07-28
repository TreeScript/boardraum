import { AuthProvider, Prisma } from "@prisma/client"
import { prisma } from "@/lib/prisma/prisma"


const rolePermissionSelect = {
    role: {
        select: {
            code: true,
            rolePermissions: {
                select: {
                    permission: {
                        select: {
                            code: true
                        }
                    }
                }
            }
        }
    }
}

const memberRoleWhere = {
    where: {
        OR: [
            {
                expiresAt: null
            },
            {
                expiresAt: {
                    gt: new Date()
                }
            }
        ]
    },
    select: rolePermissionSelect
}

const loginAccountSelect = {
    id: true,
    memberId: true,
    passwordHash: true,

    member: {
        select: {
            id: true,
            nickname: true,
            status: true,

            memberRoles: {
                where: {
                    OR: [
                        {
                            expiresAt: null
                        },
                        {
                            expiresAt: {
                                gt: new Date()
                            }
                        }
                    ]
                },
                select: rolePermissionSelect
            }
        }
    }
} satisfies Prisma.AuthAccountSelect

export const findLocalAccountByLoginId = (loginId: string) => {
    return prisma.authAccount.findUnique({
        where: {
            provider_loginId: {
                provider: AuthProvider.LOCAL,
                loginId
            }
        },
        select: loginAccountSelect
    })
}

export type loginAccountRecord = Prisma.AuthAccountGetPayload<{select: typeof loginAccountSelect}>