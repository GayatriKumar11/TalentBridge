import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { outreachLogSchema } from '@/lib/validations'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const projectId = searchParams.get('projectId')
    const candidateId = searchParams.get('candidateId')

    const where: any = {}

    if (projectId) {
      where.projectId = projectId
    }

    if (candidateId) {
      where.candidateId = candidateId
    }

    const logs = await prisma.outreachLog.findMany({
      where,
      include: {
        project: true,
        candidate: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(logs)
  } catch (error) {
    console.error('Error fetching outreach logs:', error)
    return NextResponse.json(
      { error: 'Failed to fetch outreach logs' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = outreachLogSchema.parse(body)

    const log = await prisma.outreachLog.create({
      data: {
        projectId: validatedData.projectId,
        candidateId: validatedData.candidateId,
        employerContact: validatedData.employerContact,
        type: validatedData.type,
        direction: validatedData.direction,
        notes: validatedData.notes,
      },
      include: {
        project: true,
        candidate: true,
      },
    })

    // Update lastContactedAt on project_candidate if applicable
    if (validatedData.candidateId) {
      await prisma.projectCandidate.updateMany({
        where: {
          projectId: validatedData.projectId,
          candidateId: validatedData.candidateId,
        },
        data: {
          lastContactedAt: new Date(),
        },
      })
    }

    return NextResponse.json(log, { status: 201 })
  } catch (error: any) {
    console.error('Error creating outreach log:', error)
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to create outreach log' },
      { status: 500 }
    )
  }
}
