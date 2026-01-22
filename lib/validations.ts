import { z } from 'zod'

export const projectSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  industry: z.string().min(1, 'Industry is required'),
  seniority: z.string().min(1, 'Seniority is required'),
  location: z.string().min(1, 'Location is required'),
  workMode: z.enum(['remote', 'hybrid', 'onsite'], {
    errorMap: () => ({ message: 'Work mode must be remote, hybrid, or onsite' }),
  }),
  cultureTags: z.array(z.string()).default([]),
})

export const candidateSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  location: z.string().min(1, 'Location is required'),
  experienceYears: z.number().int().min(0, 'Experience years must be non-negative'),
  skills: z.array(z.string()).default([]),
  domains: z.array(z.string()).default([]),
  availabilityDate: z.string().optional().transform((val) => (val ? new Date(val) : undefined)),
  workPreferences: z.array(z.enum(['remote', 'hybrid', 'onsite'])).default([]),
})

export const projectCandidateSchema = z.object({
  status: z.enum(['NEW', 'REVIEWED', 'REACHED_OUT', 'INTERESTED', 'SUBMITTED', 'INTERVIEWING', 'OFFERED', 'PLACED', 'REJECTED']),
  advisorNotes: z.string().optional(),
})

export const outreachLogSchema = z.object({
  projectId: z.string().min(1, 'Project ID is required'),
  candidateId: z.string().optional(),
  employerContact: z.string().optional(),
  type: z.enum(['EMAIL', 'CALL', 'LINKEDIN', 'OTHER']),
  direction: z.enum(['OUTBOUND', 'INBOUND']),
  notes: z.string().optional(),
})

export type ProjectInput = z.infer<typeof projectSchema>
export type CandidateInput = z.infer<typeof candidateSchema>
export type ProjectCandidateInput = z.infer<typeof projectCandidateSchema>
export type OutreachLogInput = z.infer<typeof outreachLogSchema>
