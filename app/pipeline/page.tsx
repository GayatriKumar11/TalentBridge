import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import Card from '@/components/ui/Card'

async function getPipelineAssignments() {
  return prisma.projectCandidate.findMany({
    where: {
      status: {
        notIn: ['REJECTED', 'PLACED'],
      },
    },
    include: {
      project: true,
      candidate: true,
    },
    orderBy: [
      { updatedAt: 'desc' },
    ],
  })
}

const statusColors: Record<string, string> = {
  NEW: 'bg-gray-100 text-gray-800',
  REVIEWED: 'bg-blue-100 text-blue-800',
  REACHED_OUT: 'bg-yellow-100 text-yellow-800',
  INTERESTED: 'bg-green-100 text-green-800',
  SUBMITTED: 'bg-purple-100 text-purple-800',
  INTERVIEWING: 'bg-indigo-100 text-indigo-800',
  OFFERED: 'bg-pink-100 text-pink-800',
}

export default async function PipelinePage() {
  const assignments = await getPipelineAssignments()

  // Group by status for better organization
  const groupedByStatus = assignments.reduce((acc, assignment) => {
    const status = assignment.status
    if (!acc[status]) {
      acc[status] = []
    }
    acc[status].push(assignment)
    return acc
  }, {} as Record<string, typeof assignments>)

  const statusOrder = ['NEW', 'REVIEWED', 'REACHED_OUT', 'INTERESTED', 'SUBMITTED', 'INTERVIEWING', 'OFFERED']

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Pipeline</h1>
        <p className="mt-2 text-gray-600">Active candidate assignments across all projects</p>
      </div>

      {assignments.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No active pipeline items</h3>
            <p className="mt-1 text-sm text-gray-500">All candidates are either placed or rejected, or no assignments have been made yet.</p>
            <div className="mt-6">
              <Link
                href="/projects"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                Go to Projects
              </Link>
            </div>
          </div>
        </Card>
      ) : (
        <div className="space-y-8">
          {statusOrder.map((status) => {
            const statusAssignments = groupedByStatus[status] || []
            if (statusAssignments.length === 0) return null

            return (
              <div key={status}>
                <h2 className="text-xl font-semibold text-gray-900 mb-4 capitalize">
                  {status.replace('_', ' ')} ({statusAssignments.length})
                </h2>
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {statusAssignments.map((assignment) => (
                    <Card key={assignment.id} className="hover:shadow-lg transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <Link
                            href={`/candidates/${assignment.candidate.id}`}
                            className="font-semibold text-lg text-blue-600 hover:text-blue-800"
                          >
                            {assignment.candidate.name}
                          </Link>
                          <div className="text-sm text-gray-600 mt-1">
                            {assignment.candidate.email}
                          </div>
                        </div>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[assignment.status] || 'bg-gray-100 text-gray-800'}`}
                        >
                          {assignment.status.replace('_', ' ')}
                        </span>
                      </div>

                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <Link
                          href={`/projects/${assignment.project.id}`}
                          className="font-medium text-gray-900 hover:text-blue-600"
                        >
                          {assignment.project.title}
                        </Link>
                        <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-600">
                          <span>{assignment.project.industry}</span>
                          <span>•</span>
                          <span>{assignment.project.location}</span>
                          <span>•</span>
                          <span className="capitalize">{assignment.project.workMode}</span>
                        </div>
                      </div>

                      {assignment.advisorNotes && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <p className="text-sm text-gray-700">{assignment.advisorNotes}</p>
                        </div>
                      )}

                      {assignment.lastContactedAt && (
                        <div className="mt-3 text-xs text-gray-500">
                          Last contacted: {new Date(assignment.lastContactedAt).toLocaleDateString()}
                        </div>
                      )}

                      <div className="mt-4 pt-3 border-t border-gray-200">
                        <Link
                          href={`/projects/${assignment.project.id}`}
                          className="text-sm font-medium text-blue-600 hover:text-blue-800"
                        >
                          View project details →
                        </Link>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
