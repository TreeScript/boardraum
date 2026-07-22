import { MemberStatus } from "@prisma/client"

export const ACTIVE_MEMBER_STATUSES: readonly MemberStatus[] = [
    MemberStatus.APPROVED
] as const

export const INACTIVE_MEMBER_STATUSES: readonly MemberStatus[] = [
    MemberStatus.REJECTED,
    MemberStatus.SUSPENDED,
    MemberStatus.WITHDRAWN
] as const

export const DEFAULT_MEMBER_LIST_PAGE_SIZE = 20
export const MAX_MEMBER_LIST_PAGE_SIZE = 100