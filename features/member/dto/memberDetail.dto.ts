export interface MemberRoleDto {
    code: string
    name: string
    level: number
}

export interface MemberPermissionDto {
    code: string
    resource: string
    action: string
}

export interface MemberDetailDto {
    id: string
    nickname: string
    email: string | null
    profileImage: string | null
    status: string

    joinedAt: string
    approvedAt: string | null
    rejectedAt: string | null
    rejectedReason: string | null

    roles: MemberRoleDto[]
    permissions: MemberPermissionDto[]

    createdAt: string
    updatedAt: string
}