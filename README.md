# Digitech TalentBridge

A full-stack workflow application for managing client projects, candidates, and the talent placement process.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Styling**: Tailwind CSS
- **Validation**: Zod

## Features

### Core Functionality

1. **Projects Management (CRUD)**
   - Create, read, update, and delete client projects/job postings
   - Track industry, seniority, location, work mode, and culture tags

2. **Candidates Management (CRUD)**
   - Manage candidate profiles with skills, domains, and work preferences
   - Track experience, availability, and contact information

3. **Project-Candidate Assignment**
   - Assign candidates to projects with status tracking
   - Search and filter candidates by skills, domains, location, and availability
   - Manage assignment status through pipeline (New → Reviewed → Reached Out → Interested → Submitted → Interviewing → Offered → Placed/Rejected)

4. **Advisor Workflow**
   - Add advisor notes for each candidate-project pairing
   - Update candidate status through the pipeline
   - Track last contacted date

5. **Outreach Tracking**
   - Log outreach activities (Email, Call, LinkedIn, Other)
   - Track both outbound and inbound communications
   - Link outreach to specific projects and candidates

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (local or remote)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd "/Users/gayatrisk/DT talentmatch"
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/digitech_talentbridge?schema=public"
```

Replace `user`, `password`, `localhost`, `5432`, and `digitech_talentbridge` with your PostgreSQL credentials.

### 3. Database Setup

Generate Prisma Client:

```bash
npm run db:generate
```

Run migrations to create the database schema:

```bash
npm run db:migrate
```

Seed the database with sample data (2 projects, 10 candidates, sample assignments):

```bash
npm run db:seed
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
.
├── app/                          # Next.js App Router pages
│   ├── api/                      # API routes
│   │   ├── projects/             # Project CRUD endpoints
│   │   ├── candidates/           # Candidate CRUD endpoints
│   │   └── outreach-logs/        # Outreach log endpoints
│   ├── dashboard/                # Dashboard page
│   ├── projects/                 # Projects pages
│   └── candidates/               # Candidates pages
├── components/                   # React components
│   ├── ui/                       # Reusable UI components
│   └── projects/                 # Project-specific components
├── lib/                          # Utilities
│   ├── prisma.ts                 # Prisma client instance
│   └── validations.ts            # Zod schemas
├── prisma/                       # Prisma configuration
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Seed script
└── public/                       # Static assets
```

## Database Schema

### Models

- **User**: Admin and Advisor roles
- **Project**: Client projects/job postings
- **Candidate**: Candidate profiles
- **ProjectCandidate**: Join table for project-candidate assignments with status and notes
- **OutreachLog**: Log of outreach activities

### Status Pipeline

ProjectCandidate status flow:
1. NEW
2. REVIEWED
3. REACHED_OUT
4. INTERESTED
5. SUBMITTED
6. INTERVIEWING
7. OFFERED
8. PLACED / REJECTED

## API Routes

### Projects
- `GET /api/projects` - List all projects
- `POST /api/projects` - Create a project
- `GET /api/projects/[id]` - Get project details
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project

### Candidates
- `GET /api/candidates` - List all candidates (with filters)
- `POST /api/candidates` - Create a candidate
- `GET /api/candidates/[id]` - Get candidate details
- `PUT /api/candidates/[id]` - Update candidate
- `DELETE /api/candidates/[id]` - Delete candidate

### Project Candidates
- `POST /api/projects/[id]/candidates` - Assign candidate to project
- `PUT /api/projects/[id]/candidates/[candidateId]` - Update assignment
- `DELETE /api/projects/[id]/candidates/[candidateId]` - Remove assignment

### Outreach Logs
- `GET /api/outreach-logs` - List outreach logs (with filters)
- `POST /api/outreach-logs` - Create outreach log

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma Client
- `npm run db:migrate` - Run database migrations
- `npm run db:push` - Push schema changes to database
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio (database GUI)

## Features in Detail

### Dashboard
- Overview with counts of active projects, total candidates, and candidates in pipeline
- Quick navigation to main sections

### Projects
- List view with project cards showing key information
- Create new projects with all required fields
- Project detail page with assigned candidates
- Filter and search candidates to assign to projects
- Update candidate status and notes per project

### Candidates
- List view with candidate cards
- Create new candidates with skills, domains, and preferences
- Candidate detail page showing profile and assigned projects
- View status for each project assignment

## Seed Data

The seed script creates:
- 2 users (Admin and Advisor)
- 2 projects (Full-Stack Developer, Data Engineer)
- 10 candidates with various skills and experience
- 5 project-candidate assignments with different statuses
- 3 outreach logs

## Development Notes

- All forms use Zod for validation
- API routes include proper error handling
- UI components are responsive and accessible
- Loading and error states are handled throughout
- Server components are used where possible for better performance

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check DATABASE_URL in `.env` file
- Ensure database exists: `createdb digitech_talentbridge`

### Prisma Issues
- Run `npm run db:generate` after schema changes
- Run `npm run db:migrate` to apply migrations
- Use `npm run db:push` for development schema updates

### Build Errors
- Delete `.next` folder and rebuild
- Clear node_modules and reinstall dependencies

## License

This is an MVP project for internal use.
