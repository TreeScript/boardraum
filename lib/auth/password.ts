import bcrypt from "bcryptjs"
import { AUTH_CONFIG } from "@/config/auth"

export const hashPassword = async (password: string): Promise<string> => {
    return bcrypt.hash(
        password,
        AUTH_CONFIG.bcryptSaltRounds
    )
}

export const verifyPassword = async (password: string, passwordHash: string): Promise<boolean> => {
    return bcrypt.compare(
        password,
        passwordHash
    )
}