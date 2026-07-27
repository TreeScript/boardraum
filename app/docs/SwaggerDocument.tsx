"use client"

import SwaggerUI from "swagger-ui-react"
import "swagger-ui-react/swagger-ui.css"

interface SwaggerDocumentProps {
    spec: object
}

export default function SwaggerDocument({ spec }: SwaggerDocumentProps) {
    return <SwaggerUI spec={spec} />
}