import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { candidateSchema } from '@/lib/validations'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const candidate = await prisma.candidate.findUnique({
      where: { id: params.id },
      include: {
        projects: {
          include: {
            project: true,
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    })

    if (!candidate) {
      return NextResponse.json(
        { error: 'Candidate not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(candidate)
  } catch (error) {
    console.error('Error fetching candidate:', error)
    return NextResponse.json(
      { error: 'Failed to fetch candidate' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const validatedData = candidateSchema.parse(body)

    const candidate = await prisma.candidate.update({
      where: { id: params.id },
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

    return NextResponse.json(candidate)
  } catch (error: any) {
    console.error('Error updating candidate:', error)
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Candidate not found' },
        { status: 404 }
      )
    }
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
      { error: 'Failed to update candidate' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.candidate.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Candidate deleted successfully' })
  } catch (error: any) {
    console.error('Error deleting candidate:', error)
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Candidate not found' },
        { status: 404 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to delete candidate' },
      { status: 500 }
    )
  }
}
