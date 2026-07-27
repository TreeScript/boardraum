"use client"

import openApiDocument from "@/lib/swagger/openApiDocument"
import SwaggerDocument from "@/app/docs/SwaggerDocument"

export default function ApiDocsPage() {
    return (
        <main>
            <SwaggerDocument spec={openApiDocument} />
        </main>
    )
}