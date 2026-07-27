const openApiDocument = {
    openapi: "3.0.3",

    info: {
        title: "Boardraum API",
        version: "1.0.0",
        description: "보드라움 회원 및 모임 관리 API"
    },

    servers: [
        {
            url: "http://localhost:3000",
            description: "Local development server"
        }
    ],

    tags: [
        {
            name: "Applications",
            description: "가입 신청 API"
        }
    ],

    paths: {
        "/api/applications": {
            post: {
                tags: ["Applications"],
                summary: "가입 신청",
                description: "신규 회원의 가입 신청을 생성합니다.",

                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/CreateJoinApplicationRequest"
                            }
                        }
                    }
                },

                responses: {
                    "201": {
                        description: "가입 신청 성공",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/CreateJoinApplicationResponse"
                                }
                            }
                        }
                    },

                    "400": {
                        description: "잘못된 요청",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ErrorResponse"
                                }
                            }
                        }
                    },

                    "409": {
                        description: "닉네임, 로그인 아이디 또는 이메일 중복",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ErrorResponse"
                                }
                            }
                        }
                    },

                    "500": {
                        description: "서버 내부 오류",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ErrorResponse"
                                }
                            }
                        }
                    }
                }
            }
        }
    },

    components: {
        schemas: {
            CreateJoinApplicationRequest: {
                type: "object",
                required: [
                    "nickname",
                    "loginId",
                    "password"
                ],
                properties: {
                    nickname: {
                        type: "string",
                        example: "보드게임왕"
                    },
                    loginId: {
                        type: "string",
                        example: "boardking"
                    },
                    password: {
                        type: "string",
                        format: "password",
                        example: "Test1234!"
                    },
                    email: {
                        type: "string",
                        format: "email",
                        nullable: true,
                        example: "boardking@example.com"
                    },
                    introduction: {
                        type: "string",
                        nullable: true,
                        example: "보드게임을 좋아해서 가입 신청합니다."
                    }
                }
            },

            CreateJoinApplicationResponse: {
                type: "object",
                required: [
                    "success",
                    "data"
                ],
                properties: {
                    success: {
                        type: "boolean",
                        example: true
                    },
                    data: {
                        type: "object",
                        properties: {
                            memberId: {
                                type: "string",
                                format: "uuid",
                                example: "550e8400-e29b-41d4-a716-446655440000"
                            },
                            applicationId: {
                                type: "string",
                                format: "uuid",
                                example: "660e8400-e29b-41d4-a716-446655440000"
                            },
                            status: {
                                type: "string",
                                enum: ["PENDING", "APPROVED", "REJECTED"],
                                example: "PENDING"
                            }
                        }
                    }
                }
            },

            ErrorResponse: {
                type: "object",
                required: [
                    "success",
                    "error"
                ],
                properties: {
                    success: {
                        type: "boolean",
                        example: false
                    },
                    error: {
                        type: "object",
                        required: [
                            "code",
                            "message",
                            "details"
                        ],
                        properties: {
                            code: {
                                type: "string",
                                example: "MEMBER_LOGINID_ALREADY_EXISTS"
                            },
                            message: {
                                type: "string",
                                example: "이미 사용 중인 로그인 아이디입니다."
                            },
                            details: {
                                nullable: true,
                                example: null
                            }
                        }
                    }
                }
            }
        }
    }
} as const

export default openApiDocument