export const DEFINE_CODES = {
    BCRYPT_SALT_ROUNDS: 10
} as const

export type DEFINE_CODES = typeof DEFINE_CODES[keyof typeof DEFINE_CODES]