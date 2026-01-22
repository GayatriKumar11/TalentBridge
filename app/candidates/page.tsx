import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

async function getCandidates() {
  return prisma.candidate.findMany({
    orderBy: { createdAt: 'desc' },
  })
}

export default async function CandidatesPage() {
  const candidates = await getCandidates()

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Candidates</h1>
          <p className="mt-2 text-gray-600">Manage candidate profiles and information</p>
        </div>
        <Link href="/candidates/new">
          <Button>New Candidate</Button>
        </Link>
      </div>

      {candidates.length === 0 ? (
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
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No candidates</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by adding a new candidate.</p>
            <div className="mt-6">
              <Link href="/candidates/new">
                <Button>New Candidate</Button>
              </Link>
            </div>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {candidates.map((candidate) => (
            <Link key={candidate.id} href={`/candidates/${candidate.id}`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {candidate.name}
                </h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <span className="font-medium">Email:</span>
                    <span className="ml-2 truncate">{candidate.email}</span>
                  </div>
                  {candidate.phone && (
                    <div className="flex items-center">
                      <span className="font-medium">Phone:</span>
                      <span className="ml-2">{candidate.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center">
                    <span className="font-medium">Location:</span>
                    <span className="ml-2">{candidate.location}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium">Experience:</span>
                    <span className="ml-2">{candidate.experienceYears} years</span>
                  </div>
                </div>
                {candidate.skills && candidate.skills.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {candidate.skills.slice(0, 4).map((skill: string, idx: number) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {skill}
                      </span>
                    ))}
                    {candidate.skills.length > 4 && (
                      <span className="text-xs text-gray-500">
                        +{candidate.skills.length - 4} more
                      </span>
                    )}
                  </div>
                )}
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
