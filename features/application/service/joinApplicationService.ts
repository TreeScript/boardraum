/*
DTO
닉네임 중복 검사
LoingId 중복 검사
eamil 중복 검사 (옵션)
bcrypt hash
Transaction
    Member 생성
    AuthAccount 생성
    JoinApplication 생성
Response


memberRepository.findByNickname()
authAccountRepository.findByLoginId()
memberRepository.create()
authAccountRepository.create()
joinApplicationRepository.create()

Service에서는 Repository를 사용
*/

import { CreateJoinApplicationDto } from "@/features/application/dto/createJoinApplication.dto"
import { findByEmail, findByNickname, create as createMember } from "@/features/application/repository/memberRepository"
import { AppError } from "@/lib/errors/AppError"
import { ERROR_CODES, DEFINE_CODES } from "@/lib/constants/codes"
import { create as createAuthAccount, findByLoginId } from "@/features/application/repository/authAccountRepository"
import { ApplicationStatus, AuthProvider } from "@prisma/client"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma/prisma"
import { Prisma } from "@prisma/client"
import { create as createJoinApplicationRecord } from "@/features/application/repository/joinApplicationRepository"

export async function createJoinApplication(dto: CreateJoinApplicationDto) {
    // 1. 닉네임 중복 검사
    const existingMember = await findByNickname(dto.nickname)
    if(existingMember) {
        throw new AppError({
            code: ERROR_CODES.MEMBER_NICKNAME_ALREADY_EXISTS,
            message: "중복된 닉네임입니다.",
            statusCode: 409 // Conflict
        })
    }

    // 2. 로그인 아이디 중복 확인
    const existingAuthAccount = await findByLoginId(AuthProvider.LOCAL, dto.loginId)
    if(existingAuthAccount) {
        throw new AppError({
            code: ERROR_CODES.MEMBER_LOGINID_ALREADY_EXISTS,
            message: "이미 사용 중인 로그인 아이디입니다.",
            statusCode: 409
        })
    }

    // 3. 이메일 중복 확인 (option)
    if(dto.email) {
        const existingEmail = await findByEmail(dto.email)
        if(existingEmail) {
            throw new AppError({
                code: ERROR_CODES.MEMBER_EMAIL_ALREADY_EXISTS,
                message: "이미 사용 중인 이메일입니다.",
                statusCode: 409
            })
        }
    }

    // 4. 비밀번호 암호화
    const passwordHash = await bcrypt.hash(dto.password, DEFINE_CODES.BCRYPT_SALT_ROUNDS)

    // 5. Transaction Start
    // tx : Transaction 전용 Prisma 클라이언트
    // Transaction 안에서는 일반 prisma 대신 tx를 Repository에 넘겨서 사용해야 함
    // ex) await memberRepository.create(tx, ...)
    const result = await prisma.$transaction(async (tx) => {
        // 6. Member 생성
        const memberData: Prisma.MemberCreateInput = {
            nickname: dto.nickname,
            email: dto.email,
        }
    
        const member = await createMember(tx, memberData)

        // 7. AuthAccount 생성
        const authAccountData: Prisma.AuthAccountCreateInput = {
            member: {
                connect: {
                    id: member.id
                }
            },
            provider: AuthProvider.LOCAL,
            loginId: dto.loginId,
            email: dto.email ?? null,
            passwordHash,
            isPrimary: true
        }

        const authAccount = await createAuthAccount(tx, authAccountData)

        // 8. JoinApplication 생성
        const joinApplicationData: Prisma.JoinApplicationCreateInput = {
            member: {
                connect: {
                    id: member.id
                }
            },
            nickname: dto.nickname,
            email: dto.email ?? null,
            introduction: dto.introduction ?? null,
            status: ApplicationStatus.PENDING
        }

        const joinApplication = await createJoinApplicationRecord(tx, joinApplicationData)

        // 9. 결과 반환 (응답)
        return { member, authAccount, joinApplication }
    })

    return result
}