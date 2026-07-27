export interface MemberListItemDto {
    id: string
    nickname: string
    status: string
    joinedAt: string
    approvedAt: string | null
    participationCount: number
}