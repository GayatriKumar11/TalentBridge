import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { candidateId } = body

    if (!candidateId) {
      return NextResponse.json(
        { error: 'Candidate ID is required' },
        { status: 400 }
      )
    }

    // Check if assignment already exists
    const existing = await prisma.projectCandidate.findUnique({
      where: {
        projectId_candidateId: {
          projectId: params.id,
          candidateId,
        },
      },
    })

    if (existing) {
      return NextResponse.json(
        { error: 'Candidate already assigned to this project' },
        { status: 409 }
      )
    }

    const assignment = await prisma.projectCandidate.create({
      data: {
        projectId: params.id,
        candidateId,
        status: 'NEW',
      },
      include: {
        candidate: true,
      },
    })

    return NextResponse.json(assignment, { status: 201 })
  } catch (error: any) {
    console.error('Error assigning candidate:', error)
    if (error.code === 'P2003') {
      return NextResponse.json(
        { error: 'Project or candidate not found' },
        { status: 404 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to assign candidate' },
      { status: 500 }
    )
  }
}
