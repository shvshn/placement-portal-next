import axios from 'axios'

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api',
})

// Dummy fallbacks until backend is integrated
export async function fetchCompanies() {
  // Replace with: return api.get('/companies').then(r => r.data)
  return Promise.resolve([
    {
      id: 'tcs',
      name: 'TCS',
      logo: 'https://logo.clearbit.com/tcs.com',
      roles: ['SDE'],
      ctc: 6,
      eligibility: 'CGPA 7+, No backlogs',
      description: 'Leading IT services company.',
    },
    {
      id: 'google',
      name: 'Google',
      logo: 'https://logo.clearbit.com/google.com',
      roles: ['SWE', 'SRE'],
      ctc: 45,
      eligibility: 'CGPA 8+, DSA strong',
      description: 'Global technology company.',
    },
    {
      id: 'amazon',
      name: 'Amazon',
      logo: 'https://logo.clearbit.com/amazon.com',
      roles: ['SDE'],
      ctc: 32,
      eligibility: 'CGPA 7.5+, good problem solving',
      description: 'E-commerce and cloud leader.',
    },
  ])
}

export async function fetchCompanyById(id) {
  const companies = await fetchCompanies()
  return companies.find((c) => c.id === id)
}

export async function fetchExperiencesByCompany(id) {
  // Replace with API
  const mock = {
    tcs: [
      {
        id: 1,
        name: 'Anonymous',
        year: 2024,
        role: 'SDE',
        rounds: 'Aptitude, Technical, HR',
        tips: 'Focus on basics.',
        difficulty: 3,
      },
    ],
    google: [
      {
        id: 2,
        name: 'Aarav Sharma',
        year: 2025,
        role: 'SWE',
        rounds: 'OA, 2x Tech, HM',
        tips: 'Practice DSA & system design basics.',
        difficulty: 5,
      },
    ],
    amazon: [
      {
        id: 3,
        name: 'Priya Singh',
        year: 2024,
        role: 'SDE-1',
        rounds: 'OA, 2x Tech, Bar Raiser',
        tips: 'Leadership principles matter.',
        difficulty: 4,
      },
    ],
  }
  return Promise.resolve(mock[id] || [])
}

export async function submitExperience(payload) {
  // Replace with: return api.post('/experiences', payload)
  console.log('Submitting experience (dummy):', payload)
  return Promise.resolve({ success: true })
}

