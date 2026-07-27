import type { CreateJoinApplicationSchema } from "../validator/createJoinApplication.schema"

export type CreateJoinApplicationDto = CreateJoinApplicationSchema
export interface CreateJoinApplicationResultDto {
    applicationId: string
    memberId: string
    status: "PENDING"
}