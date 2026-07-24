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
import { findByEmail, findByNickname } from "@/features/application/repository/memberRepository"
import { AppError } from "@/lib/error/AppError"
import { ERROR_CODES } from "@/lib/error/errorCode"
import { findByLoginId } from "@/features/application/repository/authAccountRepository"
import { AuthProvider } from "@prisma/client"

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

    // 5. Transaction Start

    // 6. Member 생성
    
    // 7. AuthAccount 생성

    // 8. JoinApplication 생성

    // 9. 결과 반환 (응답)
}