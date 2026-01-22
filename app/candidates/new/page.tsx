'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Textarea from '@/components/ui/Textarea'
import Card from '@/components/ui/Card'
import Link from 'next/link'

export default function NewCandidatePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    experienceYears: 0,
    skills: '',
    domains: '',
    availabilityDate: '',
    workPreferences: [] as string[],
  })

  const [workPref, setWorkPref] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const skills = formData.skills
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.length > 0)

      const domains = formData.domains
        .split(',')
        .map((d) => d.trim())
        .filter((d) => d.length > 0)

      const response = await fetch('/api/candidates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          skills,
          domains,
          availabilityDate: formData.availabilityDate || undefined,
          workPreferences: formData.workPreferences,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to create candidate')
      }

      const candidate = await response.json()
      router.push(`/candidates/${candidate.id}`)
    } catch (err: any) {
      setError(err.message || 'Failed to create candidate')
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const addWorkPreference = () => {
    if (workPref && !formData.workPreferences.includes(workPref)) {
      setFormData({
        ...formData,
        workPreferences: [...formData.workPreferences, workPref],
      })
      setWorkPref('')
    }
  }

  const removeWorkPreference = (pref: string) => {
    setFormData({
      ...formData,
      workPreferences: formData.workPreferences.filter((p) => p !== pref),
    })
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">New Candidate</h1>
        <p className="mt-2 text-gray-600">Add a new candidate to the database</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Input
              label="Name *"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <Input
              label="Email *"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Input
              label="Phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
            />

            <Input
              label="Location *"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <Input
            label="Years of Experience *"
            name="experienceYears"
            type="number"
            min="0"
            value={formData.experienceYears}
            onChange={handleChange}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Input
              label="Skills (comma-separated)"
              name="skills"
              type="text"
              value={formData.skills}
              onChange={handleChange}
              placeholder="React, Node.js, PostgreSQL"
            />

            <Input
              label="Domains (comma-separated)"
              name="domains"
              type="text"
              value={formData.domains}
              onChange={handleChange}
              placeholder="Fintech, SaaS"
            />
          </div>

          <div>
            <Input
              label="Availability Date"
              name="availabilityDate"
              type="date"
              value={formData.availabilityDate}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Work Preferences
            </label>
            <div className="flex gap-2 mb-2">
              <Select
                value={workPref}
                onChange={(e) => setWorkPref(e.target.value)}
                options={[
                  { value: '', label: 'Select preference' },
                  { value: 'remote', label: 'Remote' },
                  { value: 'hybrid', label: 'Hybrid' },
                  { value: 'onsite', label: 'Onsite' },
                ]}
                className="flex-1"
              />
              <Button type="button" onClick={addWorkPreference} disabled={!workPref}>
                Add
              </Button>
            </div>
            {formData.workPreferences.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.workPreferences.map((pref) => (
                  <span
                    key={pref}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {pref}
                    <button
                      type="button"
                      onClick={() => removeWorkPreference(pref)}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-4">
            <Link href="/candidates">
              <Button type="button" variant="secondary" disabled={loading}>
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Candidate'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
