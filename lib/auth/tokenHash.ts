import { createHash } from "crypto"

export const hashRefreshToken = (refreshToken: string): string => {
    return createHash("sha256")
        .update(refreshToken)
        .digest("hex")
}