import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import ProjectDetail from '@/components/projects/ProjectDetail'

async function getProject(id: string) {
  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      candidates: {
        include: {
          candidate: true,
        },
        orderBy: { createdAt: 'desc' },
      },
    },
  })
  return project
}

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = await getProject(params.id)

  if (!project) {
    notFound()
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <a
          href="/projects"
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          ← Back to Projects
        </a>
      </div>
      <ProjectDetail project={project} assignedCandidates={project.candidates} />
    </div>
  )
}
