import { NextResponse } from "next/server"
import openApiDocument from "@/lib/swagger/openApiDocument"

export function GET() {
    return NextResponse.json(openApiDocument)
}