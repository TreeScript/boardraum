import { jwtVerify, SignJWT, type JWTPayload } from "jose"
import { AUTH_CONFIG } from "@/config/auth"
import { env } from "@/lib/env/env"
import { AppError } from "@/lib/error/AppError"