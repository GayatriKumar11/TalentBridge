-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'ADVISOR');

-- CreateEnum
CREATE TYPE "ProjectCandidateStatus" AS ENUM ('NEW', 'REVIEWED', 'REACHED_OUT', 'INTERESTED', 'SUBMITTED', 'INTERVIEWING', 'OFFERED', 'PLACED', 'REJECTED');

-- CreateEnum
CREATE TYPE "OutreachType" AS ENUM ('EMAIL', 'CALL', 'LINKEDIN', 'OTHER');

-- CreateEnum
CREATE TYPE "OutreachDirection" AS ENUM ('OUTBOUND', 'INBOUND');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'ADVISOR',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "industry" TEXT NOT NULL,
    "seniority" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "work_mode" TEXT NOT NULL,
    "culture_tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "candidates" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "location" TEXT NOT NULL,
    "experience_years" INTEGER NOT NULL,
    "skills" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "domains" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "availability_date" TIMESTAMP(3),
    "work_preferences" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "candidates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_candidates" (
    "id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "candidate_id" TEXT NOT NULL,
    "status" "ProjectCandidateStatus" NOT NULL DEFAULT 'NEW',
    "advisor_notes" TEXT,
    "last_contacted_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_candidates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "outreach_logs" (
    "id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "candidate_id" TEXT,
    "employer_contact" TEXT,
    "type" "OutreachType" NOT NULL,
    "direction" "OutreachDirection" NOT NULL,
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "outreach_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "projects_industry_idx" ON "projects"("industry");

-- CreateIndex
CREATE INDEX "projects_location_idx" ON "projects"("location");

-- CreateIndex
CREATE INDEX "projects_work_mode_idx" ON "projects"("work_mode");

-- CreateIndex
CREATE UNIQUE INDEX "candidates_email_key" ON "candidates"("email");

-- CreateIndex
CREATE INDEX "candidates_location_idx" ON "candidates"("location");

-- CreateIndex
CREATE INDEX "candidates_skills_idx" ON "candidates"("skills");

-- CreateIndex
CREATE INDEX "candidates_domains_idx" ON "candidates"("domains");

-- CreateIndex
CREATE INDEX "project_candidates_project_id_idx" ON "project_candidates"("project_id");

-- CreateIndex
CREATE INDEX "project_candidates_candidate_id_idx" ON "project_candidates"("candidate_id");

-- CreateIndex
CREATE INDEX "project_candidates_status_idx" ON "project_candidates"("status");

-- CreateIndex
CREATE UNIQUE INDEX "project_candidates_project_id_candidate_id_key" ON "project_candidates"("project_id", "candidate_id");

-- CreateIndex
CREATE INDEX "outreach_logs_project_id_idx" ON "outreach_logs"("project_id");

-- CreateIndex
CREATE INDEX "outreach_logs_candidate_id_idx" ON "outreach_logs"("candidate_id");

-- CreateIndex
CREATE INDEX "outreach_logs_created_at_idx" ON "outreach_logs"("created_at");

-- AddForeignKey
ALTER TABLE "project_candidates" ADD CONSTRAINT "project_candidates_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_candidates" ADD CONSTRAINT "project_candidates_candidate_id_fkey" FOREIGN KEY ("candidate_id") REFERENCES "candidates"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "outreach_logs" ADD CONSTRAINT "outreach_logs_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "outreach_logs" ADD CONSTRAINT "outreach_logs_candidate_id_fkey" FOREIGN KEY ("candidate_id") REFERENCES "candidates"("id") ON DELETE SET NULL ON UPDATE CASCADE;
