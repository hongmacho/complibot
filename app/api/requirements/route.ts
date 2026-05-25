import { NextRequest, NextResponse } from 'next/server'
import { createRequirementSchema } from '@/lib/validations/requirement.schema'
import {
  findAllRequirements,
  createRequirement,
} from '@/repositories/requirement.repository'
import type { Category, Status } from '@/types'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get('category') as Category | null
    const status = searchParams.get('status') as Status | null
    const search = searchParams.get('search') as string | null

    const requirements = findAllRequirements({
      category: category || undefined,
      status: status || undefined,
      search: search || undefined,
    })

    return NextResponse.json(requirements)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch requirements' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const validation = createRequirementSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      )
    }

    const requirement = createRequirement(validation.data)
    return NextResponse.json(requirement, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create requirement' },
      { status: 500 }
    )
  }
}
