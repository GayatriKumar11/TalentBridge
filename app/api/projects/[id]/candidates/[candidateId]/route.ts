import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { projectCandidateSchema } from '@/lib/validations'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string; candidateId: string } }
) {
  try {
    const body = await request.json()
    const validatedData = projectCandidateSchema.parse(body)

    const assignment = await prisma.projectCandidate.update({
      where: {
        projectId_candidateId: {
          projectId: params.id,
          candidateId: params.candidateId,
        },
      },
      data: {
        status: validatedData.status,
        advisorNotes: validatedData.advisorNotes,
        lastContactedAt: validatedData.status !== 'NEW' ? new Date() : undefined,
      },
      include: {
        candidate: true,
      },
    })

    return NextResponse.json(assignment)
  } catch (error: any) {
    console.error('Error updating assignment:', error)
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Assignment not found' },
        { status: 404 }
      )
    }
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to update assignment' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string; candidateId: string } }
) {
  try {
    await prisma.projectCandidate.delete({
      where: {
        projectId_candidateId: {
          projectId: params.id,
          candidateId: params.candidateId,
        },
      },
    })

    return NextResponse.json({ message: 'Assignment removed successfully' })
  } catch (error: any) {
    console.error('Error removing assignment:', error)
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Assignment not found' },
        { status: 404 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to remove assignment' },
      { status: 500 }
    )
  }
}
