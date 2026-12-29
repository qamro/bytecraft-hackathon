import { Briefcase, Camera, Mail } from 'lucide-react'

// Edit this file only. Empty string or null = "not announced yet".
export const event = {
  name: 'ByteCraft Virtual Hackathon',
  // ISO 8601 WITH offset, e.g. '2027-02-05T18:00:00+01:00' (Algeria is +01:00)
  startsAt: null as string | null,
  durationHours: 72,
  timeZone: 'Africa/Algiers',
  registrationOpen: false,
  registrationUrl: '',
  registrationDeadline: '',
  platform: '',
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/bytecraft.club/', icon: Camera },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/bytecraft-club/home/', icon: Briefcase },
    { label: 'bytecraft@estin.dz', url: 'mailto:bytecraft@estin.dz', icon: Mail },
  ],
}

export const days = [
  { title: 'Ideation and kickoff', tasks: ['Event opening', 'Challenge introduction', 'Idea generation', 'Team coordination', 'Initial planning'] },
  { title: 'Development', tasks: ['Implementation', 'Coding', 'Collaboration', 'Iteration and progress'] },
  { title: 'Finalization and submission', tasks: ['Final improvements', 'Testing', 'Project documentation', 'Submission', 'Final presentation, if applicable'] },
]

export const reasons = [
  ['Ship something real', 'Turn an idea into a working project within a fixed time box.'],
  ['Practice teamwork', 'Split tasks, review code and make decisions together.'],
  ['Grow your portfolio', 'Leave with a repository you can show and explain.'],
]

export const steps = [
  ['Register', 'Use the registration link once it is published.'],
  ['Join the platform', 'Follow the announcements and organize your work.'],
  ['Build', 'Develop your project over the three days.'],
  ['Submit', 'Send your work following the official submission rules.'],
]
