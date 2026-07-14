export const AUTH_CONFIG = {
    issuer: "boardraum",
    audience: "boardraum-web",

    accessTokenExpiresIn: "1h",
    refreshTokenExpiresIn: "30d",

    accessTokenMaxAge: 60 * 60,
    refreshTokenMaxAge: 60 * 60 * 24 * 30,

    bcryptSaltRounds: 12
} as const