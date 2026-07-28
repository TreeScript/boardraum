import { z } from "zod"

const NICKNAME_PATTERN = /^[가-힣a-zA-Z0-9 _./-]+$/
const LOGIN_ID_PATTERN = /^[a-zA-Z0-9]+$/
const PASSWORD_LETTER_PATTERN = /[a-zA-Z]/
const PASSWORD_NUMBER_PATTERN = /[0-9]/
const PASSWORD_SPECIAL_PATTERN = /[^a-zA-Z0-9]/

export const createJoinApplicationSchema = z.object({
    nickname: z
        .string({ error: "닉네임을 입력해주세요." })
        .trim()
        .min(2, "닉네임은 2자 이상 입력해주세요.")
        .max(30, "닉네임은 30자 이하로 입력해주세요.")
        .regex(
            NICKNAME_PATTERN,
            "보드라움 동호회 활동명입니다. 이름/출생연도/지역 형식을 권장합니다."
        ),

    loginId: z
        .string({ error: "로그인 아이디를 입력해주세요." })
        .trim()
        .min(4, "로그인 아이디는 4자 이상 입력해주세요.")
        .max(20, "로그인 아이디는 20자 이하로 입력해주세요.")
        .regex(
            LOGIN_ID_PATTERN,
            "로그인 아이디는 영문과 숫자만 사용할 수 있습니다."
        )
        .transform(value => value.toLowerCase()),

    password: z
        .string({ error: "비밀번호를 입력해주세요." })
        .min(8, "비밀번호를 8자 이상 입력해주세요.")
        .max(72, "비밀번호는 72자 이하로 입력해주세요.")
        .refine(
            value => PASSWORD_LETTER_PATTERN.test(value),
            "비밀번호에 영문을 포함해주세요."
        )
        .refine(
            value => PASSWORD_NUMBER_PATTERN.test(value),
            "비밀번호에 숫자를 포함해주세요."
        )
        .refine(
            value => PASSWORD_SPECIAL_PATTERN.test(value),
            "비밀번호에 특수문자를 포함해주세요."
        ),
    
    email: z
        .string()
        .trim()
        .email("올바른 이메일 형식을 입력해주세요.")
        .max(100, "이메일은 100자 이하로 입력해주세요.")
        .transform(value => value.toLowerCase())
        .optional()
        .or(z.literal(""))
        .transform(value => value || undefined),

    introduction: z
        .string()
        .trim()
        .max(1000, "가입 인사는 1000자 이하로 입력해주세요.")
        .optional()
        .or(z.literal(""))
        .transform(value => value || undefined)
})

export type CreateJoinApplicationSchema = z.infer<typeof createJoinApplicationSchema>