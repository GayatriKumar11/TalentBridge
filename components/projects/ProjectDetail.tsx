'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Select from '@/components/ui/Select'
import Textarea from '@/components/ui/Textarea'
import Input from '@/components/ui/Input'

interface ProjectDetailProps {
  project: any
  assignedCandidates: any[]
}

const statusOptions = [
  { value: 'NEW', label: 'New' },
  { value: 'REVIEWED', label: 'Reviewed' },
  { value: 'REACHED_OUT', label: 'Reached Out' },
  { value: 'INTERESTED', label: 'Interested' },
  { value: 'SUBMITTED', label: 'Submitted' },
  { value: 'INTERVIEWING', label: 'Interviewing' },
  { value: 'OFFERED', label: 'Offered' },
  { value: 'PLACED', label: 'Placed' },
  { value: 'REJECTED', label: 'Rejected' },
]

export default function ProjectDetail({ project, assignedCandidates: initialAssignedCandidates }: ProjectDetailProps) {
  const router = useRouter()
  const [assignedCandidates, setAssignedCandidates] = useState(initialAssignedCandidates)
  const [availableCandidates, setAvailableCandidates] = useState<any[]>([])
  const [showAddCandidate, setShowAddCandidate] = useState(false)
  const [filterSkills, setFilterSkills] = useState('')
  const [filterDomains, setFilterDomains] = useState('')
  const [filterLocation, setFilterLocation] = useState('')
  const [loadingCandidates, setLoadingCandidates] = useState(false)
  const [editingAssignment, setEditingAssignment] = useState<string | null>(null)
  const [editingNotes, setEditingNotes] = useState('')
  const [editingStatus, setEditingStatus] = useState('NEW')

  useEffect(() => {
    if (!showAddCandidate) {
      setAvailableCandidates([])
      return
    }

    const loadAvailableCandidates = async () => {
      setLoadingCandidates(true)
      const params = new URLSearchParams()
      if (filterSkills.trim()) params.append('skills', filterSkills.trim())
      if (filterDomains.trim()) params.append('domains', filterDomains.trim())
      if (filterLocation.trim()) params.append('location', filterLocation.trim())

      try {
        const response = await fetch(`/api/candidates?${params.toString()}`)
        if (response.ok) {
          const candidates = await response.json()
          // Filter out already assigned candidates
          const assignedIds = new Set(assignedCandidates.map((ac: any) => ac.candidate.id))
          setAvailableCandidates(candidates.filter((c: any) => !assignedIds.has(c.id)))
        } else {
          console.error('Failed to fetch candidates')
          setAvailableCandidates([])
        }
      } catch (error) {
        console.error('Error loading candidates:', error)
        setAvailableCandidates([])
      } finally {
        setLoadingCandidates(false)
      }
    }

    loadAvailableCandidates()
  }, [filterSkills, filterDomains, filterLocation, showAddCandidate, assignedCandidates])

  const handleAssignCandidate = async (candidateId: string) => {
    try {
      const response = await fetch(`/api/projects/${project.id}/candidates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ candidateId }),
      })

      if (response.ok) {
        const assignment = await response.json()
        setAssignedCandidates([assignment, ...assignedCandidates])
        setShowAddCandidate(false)
        router.refresh()
      }
    } catch (error) {
      console.error('Error assigning candidate:', error)
    }
  }

  const handleRemoveAssignment = async (candidateId: string) => {
    if (!confirm('Remove this candidate from the project?')) return

    try {
      const response = await fetch(`/api/projects/${project.id}/candidates/${candidateId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setAssignedCandidates(assignedCandidates.filter((ac: any) => ac.candidate.id !== candidateId))
        router.refresh()
      }
    } catch (error) {
      console.error('Error removing assignment:', error)
    }
  }

  const handleUpdateAssignment = async (candidateId: string) => {
    try {
      const response = await fetch(`/api/projects/${project.id}/candidates/${candidateId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: editingStatus,
          advisorNotes: editingNotes,
        }),
      })

      if (response.ok) {
        const updated = await response.json()
        setAssignedCandidates(
          assignedCandidates.map((ac: any) =>
            ac.candidate.id === candidateId ? updated : ac
          )
        )
        setEditingAssignment(null)
        router.refresh()
      }
    } catch (error) {
      console.error('Error updating assignment:', error)
    }
  }

  const startEditing = (assignment: any) => {
    setEditingAssignment(assignment.candidate.id)
    setEditingStatus(assignment.status)
    setEditingNotes(assignment.advisorNotes || '')
  }

  return (
    <div className="space-y-6">
      <Card>
        <div className="mb-4">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{project.title}</h2>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {project.industry}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {project.seniority}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                  {project.location}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 capitalize">
                  {project.workMode}
                </span>
              </div>
            </div>
            <Link href={`/projects/${project.id}/edit`}>
              <Button variant="secondary">Edit</Button>
            </Link>
          </div>
          {project.description && (
            <p className="text-gray-600 mt-4">{project.description}</p>
          )}
          {project.cultureTags && project.cultureTags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.cultureTags.map((tag: string, idx: number) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Assigned Candidates</h3>
          <Button onClick={() => setShowAddCandidate(!showAddCandidate)}>
            {showAddCandidate ? 'Cancel' : 'Add Candidate'}
          </Button>
        </div>

        {showAddCandidate && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-medium text-gray-900">Filter & Add Candidate</h4>
              <Button
                variant="secondary"
                onClick={() => {
                  setFilterSkills('')
                  setFilterDomains('')
                  setFilterLocation('')
                }}
              >
                Clear Filters
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Skills (comma-separated)"
                value={filterSkills}
                onChange={(e) => setFilterSkills(e.target.value)}
                placeholder="React, Node.js"
              />
              <Input
                label="Domains (comma-separated)"
                value={filterDomains}
                onChange={(e) => setFilterDomains(e.target.value)}
                placeholder="Fintech, SaaS"
              />
              <Input
                label="Location"
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                placeholder="San Francisco"
              />
            </div>
            {loadingCandidates ? (
              <div className="mt-4 text-center py-4 text-gray-500">
                Loading candidates...
              </div>
            ) : availableCandidates.length > 0 ? (
              <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
                {availableCandidates.map((candidate: any) => (
                  <div
                    key={candidate.id}
                    className="flex justify-between items-center p-3 bg-white rounded border"
                  >
                    <div>
                      <div className="font-medium">{candidate.name}</div>
                      <div className="text-sm text-gray-600">{candidate.email}</div>
                      <div className="text-sm text-gray-500">
                        {candidate.skills && candidate.skills.length > 0 
                          ? candidate.skills.slice(0, 3).join(', ')
                          : 'No skills listed'}
                      </div>
                    </div>
                    <Button onClick={() => handleAssignCandidate(candidate.id)}>
                      Add
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-gray-500">
                {filterSkills.trim() || filterDomains.trim() || filterLocation.trim()
                  ? 'No candidates found matching filters.'
                  : 'Start typing in the filter fields above to search for candidates.'}
              </p>
            )}
          </div>
        )}

        {assignedCandidates.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No candidates assigned yet. Click "Add Candidate" to get started.
          </div>
        ) : (
          <div className="space-y-4">
            {assignedCandidates.map((assignment: any) => (
              <div
                key={assignment.id}
                className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
              >
                {editingAssignment === assignment.candidate.id ? (
                  <div className="space-y-4">
                    <div>
                      <div className="font-semibold text-lg">{assignment.candidate.name}</div>
                      <div className="text-sm text-gray-600">{assignment.candidate.email}</div>
                    </div>
                    <Select
                      label="Status"
                      value={editingStatus}
                      onChange={(e) => setEditingStatus(e.target.value)}
                      options={statusOptions}
                    />
                    <Textarea
                      label="Advisor Notes"
                      value={editingNotes}
                      onChange={(e) => setEditingNotes(e.target.value)}
                      rows={3}
                    />
                    <div className="flex justify-end space-x-2">
                      <Button
                        variant="secondary"
                        onClick={() => setEditingAssignment(null)}
                      >
                        Cancel
                      </Button>
                      <Button onClick={() => handleUpdateAssignment(assignment.candidate.id)}>
                        Save
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex justify-between items-start">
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
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {assignment.status.replace('_', ' ')}
                          </span>
                          {assignment.candidate.location && (
                            <span className="text-xs text-gray-600">
                              📍 {assignment.candidate.location}
                            </span>
                          )}
                          {assignment.lastContactedAt && (
                            <span className="text-xs text-gray-600">
                              📅 Last contacted: {new Date(assignment.lastContactedAt).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                        {assignment.advisorNotes && (
                          <div className="mt-2 p-2 bg-gray-50 rounded text-sm text-gray-700">
                            {assignment.advisorNotes}
                          </div>
                        )}
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <Button
                          variant="secondary"
                          onClick={() => startEditing(assignment)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="danger"
                          onClick={() => handleRemoveAssignment(assignment.candidate.id)}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
