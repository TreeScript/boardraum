import type { MemberDetailDto, MemberListItemDto } from "@/features/member/dto"
import type { MemberWithAccessRecord } from "@/features/member/repository/memberRepository"

const getUniquePermissions = (member: MemberWithAccessRecord) => {
    const permissionMap = new Map<
        string, 
        {
            code: string
            resource: string
            action: string
        }
        >()

    for(const memberRole of member.memberRoles) {
        for(const rolePermission of memberRole.role.rolePermissions) {
            const permission = rolePermission.permission

            permissionMap.set(
                permission.code,
                {
                    code: permission.code,
                    resource: permission.resource,
                    action: permission.action
                }
            )
        }
    }

    return Array.from(permissionMap.values())
}

export const mapMemberToListItemDto = (member: MemberWithAccessRecord): MemberListItemDto => {
    return {
        id: member.id,
        nickname: member.nickname,
        status: member.status,
        joinedAt: member.joinedAt.toISOString(),
        approvedAt: member.approvedAt?.toISOString() ?? null,
        participationCount: 0 // 도메인 연결 시 실제 값으로 교체
    }
}

export const mapMemberToDetailDto = (member: MemberWithAccessRecord): MemberDetailDto => {
    return {
        id: member.id,
        nickname: member.nickname,
        email: member.email,
        profileImage: member.profileImage,
        status: member.status,
        joinedAt: member.joinedAt.toISOString(),
        approvedAt: member.approvedAt?.toISOString() ?? null,
        rejectedAt: member.rejectedAt?.toISOString() ?? null,
        rejectedReason: member.rejectedReason,
        roles: member.memberRoles.map(
            memberRole => ({
                code: memberRole.role.code,
                name: memberRole.role.name,
                level: memberRole.role.level
            })
        ),
        permissions: getUniquePermissions(member),
        createdAt: member.createdAt.toISOString(),
        updatedAt: member.updatedAt.toISOString()
    }
}