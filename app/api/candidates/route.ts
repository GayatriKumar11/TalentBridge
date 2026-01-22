import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { candidateSchema } from '@/lib/validations'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const skillsParam = searchParams.get('skills') || ''
    const domainsParam = searchParams.get('domains') || ''
    const location = searchParams.get('location') || ''
    const availabilityDate = searchParams.get('availabilityDate') || null

    const skills = skillsParam.split(',').map(s => s.trim()).filter(s => s.length > 0)
    const domains = domainsParam.split(',').map(d => d.trim()).filter(d => d.length > 0)

    const where: any = {}

    if (skills.length > 0) {
      where.skills = {
        hasSome: skills,
      }
    }

    if (domains.length > 0) {
      where.domains = {
        hasSome: domains,
      }
    }

    if (location) {
      where.location = {
        contains: location,
        mode: 'insensitive',
      }
    }

    if (availabilityDate) {
      where.availabilityDate = {
        lte: new Date(availabilityDate),
      }
    }

    const candidates = await prisma.candidate.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(candidates)
  } catch (error) {
    console.error('Error fetching candidates:', error)
    return NextResponse.json(
      { error: 'Failed to fetch candidates' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = candidateSchema.parse(body)

    const candidate = await prisma.candidate.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        phone: validatedData.phone,
        location: validatedData.location,
        experienceYears: validatedData.experienceYears,
        skills: validatedData.skills,
        domains: validatedData.domains,
        availabilityDate: validatedData.availabilityDate,
        workPreferences: validatedData.workPreferences,
      },
    })

    return NextResponse.json(candidate, { status: 201 })
  } catch (error: any) {
    console.error('Error creating candidate:', error)
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 409 }
      )
    }
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to create candidate' },
      { status: 500 }
    )
  }
}
