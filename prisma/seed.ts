import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create users
  const admin = await prisma.user.upsert({
    where: { email: 'admin@digitech.com' },
    update: {},
    create: {
      email: 'admin@digitech.com',
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  const advisor = await prisma.user.upsert({
    where: { email: 'advisor@digitech.com' },
    update: {},
    create: {
      email: 'advisor@digitech.com',
      name: 'Advisor User',
      role: 'ADVISOR',
    },
  })

  console.log('Created users:', { admin, advisor })

  // Create projects
  const project1 = await prisma.project.create({
    data: {
      title: 'Senior Full-Stack Developer',
      description: 'Looking for an experienced full-stack developer to join our fintech team. Must have experience with React, Node.js, and PostgreSQL.',
      industry: 'Fintech',
      seniority: 'Senior',
      location: 'San Francisco, CA',
      workMode: 'hybrid',
      cultureTags: ['fast-paced', 'innovative', 'collaborative'],
    },
  })

  const project2 = await prisma.project.create({
    data: {
      title: 'Data Engineer',
      description: 'Join our data team to build scalable data pipelines and analytics infrastructure.',
      industry: 'SaaS',
      seniority: 'Mid-level',
      location: 'Remote',
      workMode: 'remote',
      cultureTags: ['data-driven', 'remote-first', 'growth'],
    },
  })

  console.log('Created projects:', { project1, project2 })

  // Create candidates
  const candidates = await Promise.all([
    prisma.candidate.create({
      data: {
        name: 'John Smith',
        email: 'john.smith@email.com',
        phone: '+1-555-0101',
        location: 'San Francisco, CA',
        experienceYears: 8,
        skills: ['React', 'Node.js', 'PostgreSQL', 'TypeScript'],
        domains: ['Fintech', 'SaaS'],
        availabilityDate: new Date('2024-07-01'),
        workPreferences: ['hybrid', 'remote'],
      },
    }),
    prisma.candidate.create({
      data: {
        name: 'Sarah Johnson',
        email: 'sarah.j@email.com',
        phone: '+1-555-0102',
        location: 'New York, NY',
        experienceYears: 5,
        skills: ['Python', 'AWS', 'Docker', 'Kubernetes'],
        domains: ['Data Engineering', 'Cloud'],
        availabilityDate: new Date('2024-06-15'),
        workPreferences: ['remote'],
      },
    }),
    prisma.candidate.create({
      data: {
        name: 'Michael Chen',
        email: 'michael.chen@email.com',
        location: 'Seattle, WA',
        experienceYears: 10,
        skills: ['React', 'Next.js', 'GraphQL', 'MongoDB'],
        domains: ['Web Development', 'SaaS'],
        availabilityDate: new Date('2024-07-10'),
        workPreferences: ['remote', 'hybrid'],
      },
    }),
    prisma.candidate.create({
      data: {
        name: 'Emily Davis',
        email: 'emily.davis@email.com',
        phone: '+1-555-0104',
        location: 'Austin, TX',
        experienceYears: 6,
        skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis'],
        domains: ['Backend', 'Enterprise'],
        availabilityDate: new Date('2024-06-20'),
        workPreferences: ['onsite', 'hybrid'],
      },
    }),
    prisma.candidate.create({
      data: {
        name: 'David Wilson',
        email: 'david.w@email.com',
        location: 'Remote',
        experienceYears: 7,
        skills: ['Python', 'Pandas', 'Spark', 'Airflow'],
        domains: ['Data Engineering', 'Analytics'],
        availabilityDate: new Date('2024-06-25'),
        workPreferences: ['remote'],
      },
    }),
    prisma.candidate.create({
      data: {
        name: 'Lisa Anderson',
        email: 'lisa.a@email.com',
        phone: '+1-555-0106',
        location: 'San Francisco, CA',
        experienceYears: 4,
        skills: ['JavaScript', 'React', 'TypeScript', 'CSS'],
        domains: ['Frontend', 'Web Development'],
        availabilityDate: new Date('2024-07-05'),
        workPreferences: ['hybrid'],
      },
    }),
    prisma.candidate.create({
      data: {
        name: 'Robert Brown',
        email: 'robert.brown@email.com',
        location: 'Chicago, IL',
        experienceYears: 9,
        skills: ['C#', '.NET', 'SQL Server', 'Azure'],
        domains: ['Enterprise', 'Cloud'],
        availabilityDate: new Date('2024-07-15'),
        workPreferences: ['hybrid', 'onsite'],
      },
    }),
    prisma.candidate.create({
      data: {
        name: 'Jennifer Lee',
        email: 'jennifer.lee@email.com',
        phone: '+1-555-0108',
        location: 'Boston, MA',
        experienceYears: 5,
        skills: ['React', 'Vue.js', 'Node.js', 'MongoDB'],
        domains: ['Full-Stack', 'Startups'],
        availabilityDate: new Date('2024-06-30'),
        workPreferences: ['remote'],
      },
    }),
    prisma.candidate.create({
      data: {
        name: 'James Taylor',
        email: 'james.taylor@email.com',
        location: 'Denver, CO',
        experienceYears: 8,
        skills: ['Go', 'Kubernetes', 'PostgreSQL', 'gRPC'],
        domains: ['Backend', 'Distributed Systems'],
        availabilityDate: new Date('2024-07-08'),
        workPreferences: ['remote', 'hybrid'],
      },
    }),
    prisma.candidate.create({
      data: {
        name: 'Maria Garcia',
        email: 'maria.garcia@email.com',
        phone: '+1-555-0110',
        location: 'Los Angeles, CA',
        experienceYears: 6,
        skills: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
        domains: ['Backend', 'API Development'],
        availabilityDate: new Date('2024-07-12'),
        workPreferences: ['hybrid'],
      },
    }),
  ])

  console.log(`Created ${candidates.length} candidates`)

  // Create project-candidate assignments
  await prisma.projectCandidate.create({
    data: {
      projectId: project1.id,
      candidateId: candidates[0].id, // John Smith
      status: 'REVIEWED',
      advisorNotes: 'Strong fit for fintech role. Experience matches requirements.',
      lastContactedAt: new Date(),
    },
  })

  await prisma.projectCandidate.create({
    data: {
      projectId: project1.id,
      candidateId: candidates[2].id, // Michael Chen
      status: 'INTERESTED',
      advisorNotes: 'Very interested in the role. Scheduling interview.',
    },
  })

  await prisma.projectCandidate.create({
    data: {
      projectId: project1.id,
      candidateId: candidates[5].id, // Lisa Anderson
      status: 'NEW',
    },
  })

  await prisma.projectCandidate.create({
    data: {
      projectId: project2.id,
      candidateId: candidates[1].id, // Sarah Johnson
      status: 'SUBMITTED',
      advisorNotes: 'Perfect match for data engineering role. Submitted to client.',
      lastContactedAt: new Date(),
    },
  })

  await prisma.projectCandidate.create({
    data: {
      projectId: project2.id,
      candidateId: candidates[4].id, // David Wilson
      status: 'INTERVIEWING',
      advisorNotes: 'Currently in interview process with client.',
      lastContactedAt: new Date(),
    },
  })

  console.log('Created project-candidate assignments')

  // Create outreach logs
  await prisma.outreachLog.create({
    data: {
      projectId: project1.id,
      candidateId: candidates[0].id,
      type: 'EMAIL',
      direction: 'OUTBOUND',
      notes: 'Sent initial outreach email about the role.',
    },
  })

  await prisma.outreachLog.create({
    data: {
      projectId: project1.id,
      candidateId: candidates[2].id,
      type: 'CALL',
      direction: 'OUTBOUND',
      notes: 'Initial phone call. Candidate expressed strong interest.',
    },
  })

  await prisma.outreachLog.create({
    data: {
      projectId: project2.id,
      candidateId: candidates[1].id,
      type: 'LINKEDIN',
      direction: 'OUTBOUND',
      notes: 'Connected on LinkedIn and sent message about opportunity.',
    },
  })

  console.log('Created outreach logs')

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
