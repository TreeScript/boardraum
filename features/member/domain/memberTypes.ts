import type { MemberStatus } from "@prisma/client"

export interface MemberRoleInfo {
    code: string
    name: string
    level: number
}

export interface MemberPermissionInfo {
    code: string
    resource: string
    action: string
}

export interface MemberDomain {
    id: string
    ninkname: string
    email: string | null
    profileImage: string | null
    status: MemberStatus
    joinedAt: Date
    approvedAt: Date | null
    rejectedAt: Date | null
    rejectedReason: string | null
    createdAt: Date
    updatedAt: Date
}

export interface MemberWithAccessDomain extends MemberDomain {
    roles: MemberRoleInfo[]
    permissions: MemberPermissionInfo[]
}