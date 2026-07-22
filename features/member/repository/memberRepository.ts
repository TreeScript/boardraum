import { Prisma } from "@prisma/client"
import { prisma } from "@/lib/prisma/prisma"

const memberWithAccessArgs = Prisma.validator<Prisma.MemberDefaultArgs>()({
    include: {
        memberRoles: {
            include: {
                role: {
                    include: {
                        rolePermissions: {
                            include: {
                                permission: true
                            }
                        }
                    }
                }
            }
        }
    }
})

export type MemberWithAccessRecord = Prisma.MemberGetPayload<typeof memberWithAccessArgs>

export interface MemberListQuery {
    page: number
    pageSize: number
    nickname?: string
    status?: Prisma.EnumMemberStatusFilter
}

export interface MemberListResult {
    members: MemberWithAccessRecord[]
    totalCount: number
}

export const findMemberById = async (memberId: string): Promise<MemberWithAccessRecord | null> => {
    return prisma.member.findUnique({
        where: {
            id: memberId
        },
        ...memberWithAccessArgs
    })
}

export const findMemberByNickname = async (nickname: string): Promise<MemberWithAccessRecord | null> => {
    return prisma.member.findUnique({
        where: {
            nickname
        },
        ...memberWithAccessArgs
    })
}

export const findMemberByEmail = async (email: string): Promise<MemberWithAccessRecord | null> => {
    return prisma.member.findUnique({
        where: {
            email
        },
        ...memberWithAccessArgs
    })
}

export const findMembers = async ({
    page,
    pageSize,
    nickname,
    status
}: MemberListQuery): Promise<MemberListResult> => {
    const skip = (page - 1) * pageSize

    const where: Prisma.MemberWhereInput = {
        ...(nickname
            ? {
                nickname: {
                    contains: nickname,
                    mode: "insensitive"
                }
            }
            : {}),
        ...(status
            ? {
                status
            }
            : {})
    }

    const [members, totalCount] = await prisma.$transaction([
        prisma.member.findMany({
            where,
            skip,
            take: pageSize,
            orderBy: [
                {
                    joinedAt: "desc"
                },
                {
                    id: "desc"
                }
            ],
            ...memberWithAccessArgs
        }),

        prisma.member.count({ where })
    ])

    return {
        members,
        totalCount
    }
}

export const existMemberByNickname = async (nickname: string): Promise<boolean> => {
    const member = await prisma.member.findUnique({
        where: {
            nickname
        },
        select: {
            id: true
        }
    })

    return member !== null
}

export const existMemberByEmail = async (email: string): Promise<boolean> => {
    const member = await prisma.member.findUnique({
        where: {
            email
        },
        select: {
            id: true
        }
    })

    return member !== null
}