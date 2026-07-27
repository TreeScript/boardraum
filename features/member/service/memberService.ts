import { mapMemberToDetailDto, mapMemberToListItemDto } from "@/features/member/mapper/memberMapper"
import { findMemberById, findMembers } from "@/features/member/repository/memberRepository"
import type { MemberDetailDto, MemberListItemDto } from "@/features/member/dto"
import { AppError } from "@/lib/errors/AppError"
import { ERROR_CODES } from "@/lib/constants/codes/errorCode"

interface GetMemberListInput {
    page: number
    pageSize: number
    nickname?: string
}

interface GetMemberListResult {
    members: MemberListItemDto[]
    totalCount: number
}

export const getMemberDetail = async (memberId: string): Promise<MemberDetailDto> => {
    const member = await findMemberById(memberId)
    if(!member) {
        throw new AppError({
            code: ERROR_CODES.MEMBER_NOT_FOUND,
            message: "회원을 찾을 수 없습니다.",
            statusCode: 404
        })
    }
    
    return mapMemberToDetailDto(member)
}

export const getMemberList = async({
    page,
    pageSize,
    nickname
}: GetMemberListInput): Promise<GetMemberListResult> => {
    const result = await findMembers({
        page,
        pageSize,
        nickname
    })

    return {
        members: result.members.map(mapMemberToListItemDto),
        totalCount: result.totalCount
    }
}