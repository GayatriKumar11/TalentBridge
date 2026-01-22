import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import Card from '@/components/ui/Card'

async function getCandidate(id: string) {
  const candidate = await prisma.candidate.findUnique({
    where: { id },
    include: {
      projects: {
        include: {
          project: true,
        },
        orderBy: { createdAt: 'desc' },
      },
    },
  })
  return candidate
}

export default async function CandidateDetailPage({ params }: { params: { id: string } }) {
  const candidate = await getCandidate(params.id)

  if (!candidate) {
    notFound()
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href="/candidates"
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          ← Back to Candidates
        </Link>
      </div>

      <div className="space-y-6">
        <Card>
          <div className="mb-4">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{candidate.name}</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {candidate.experienceYears} years experience
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    📍 {candidate.location}
                  </span>
                  {candidate.availabilityDate && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Available: {new Date(candidate.availabilityDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
              <Link href={`/candidates/${candidate.id}/edit`}>
                <button className="px-4 py-2 bg-gray-200 text-gray-900 rounded-md hover:bg-gray-300 transition-colors">
                  Edit
                </button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Contact Information</h3>
                <div className="space-y-1 text-sm text-gray-900">
                  <div>
                    <span className="font-medium">Email:</span>{' '}
                    <a href={`mailto:${candidate.email}`} className="text-blue-600 hover:text-blue-800">
                      {candidate.email}
                    </a>
                  </div>
                  {candidate.phone && (
                    <div>
                      <span className="font-medium">Phone:</span>{' '}
                      <a href={`tel:${candidate.phone}`} className="text-blue-600 hover:text-blue-800">
                        {candidate.phone}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {candidate.workPreferences && candidate.workPreferences.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Work Preferences</h3>
                  <div className="flex flex-wrap gap-2">
                    {candidate.workPreferences.map((pref: string, idx: number) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 capitalize"
                      >
                        {pref}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>

        {candidate.skills && candidate.skills.length > 0 && (
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {candidate.skills.map((skill: string, idx: number) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        )}

        {candidate.domains && candidate.domains.length > 0 && (
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Domains</h3>
            <div className="flex flex-wrap gap-2">
              {candidate.domains.map((domain: string, idx: number) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800"
                >
                  {domain}
                </span>
              ))}
            </div>
          </Card>
        )}

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Assigned Projects</h3>
          {candidate.projects.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No projects assigned yet.
            </div>
          ) : (
            <div className="space-y-4">
              {candidate.projects.map((assignment: any) => (
                <div
                  key={assignment.id}
                  className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                >
                  <Link
                    href={`/projects/${assignment.project.id}`}
                    className="font-semibold text-lg text-blue-600 hover:text-blue-800"
                  >
                    {assignment.project.title}
                  </Link>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {assignment.status.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-gray-600">
                      {assignment.project.industry}
                    </span>
                    <span className="text-xs text-gray-600">
                      {assignment.project.location}
                    </span>
                  </div>
                  {assignment.advisorNotes && (
                    <div className="mt-2 p-2 bg-gray-50 rounded text-sm text-gray-700">
                      {assignment.advisorNotes}
                    </div>
                  )}
                  {assignment.lastContactedAt && (
                    <div className="mt-2 text-xs text-gray-500">
                      Last contacted: {new Date(assignment.lastContactedAt).toLocaleDateString()}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
