export type TokenType = | "access" | "refresh"

export interface BaseTokenPayload {
    memberId: string
    sessionId: string
    tokenType: TokenType
}

export interface AccessTokenPayload extends BaseTokenPayload {
    tokenType: "access"
    roles: string[]
    permissions: string[]
}

export interface RefreshTokenPayload extends BaseTokenPayload {
    tokenType: "refresh"
}

export interface VerifiedAccessToken {
    memberId: string
    sessionId: string
    roles: string[]
    permissions: string[]
}

export interface VerifiedRefreshToken {
    memberId: string
    sessionId: string
}

// 토큰에는 이메일, 비밀번호 등 개인정보 넣지 않음
// JWT Payload => 암호화된 데이터가 아닌 서명된 데이터
// 브라우저에서 확인이 가능하므로 개인정보 X