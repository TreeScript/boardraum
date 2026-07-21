export const COOKIE_CONFIG = {
    accessTokenName: "boardraum_access_token",
    refreshTokenName: "boardraum_refresh_token",

    path: "/",
    sameSite: "lax" as const,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production"
} as const