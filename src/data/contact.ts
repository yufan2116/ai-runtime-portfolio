import type { ContactLink } from '@/types'

export const contactLinks: ContactLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/yufan2116',
    href: 'https://github.com/yufan2116',
    icon: 'github',
  },
  {
    id: 'email',
    label: 'Email',
    value: 'yufan.sun@example.com',
    href: 'mailto:yufan.sun@example.com',
    icon: 'email',
  },
  {
    id: 'resume',
    label: 'Resume Download',
    value: 'Yufan_Sun_Resume.pdf',
    href: '/resume.pdf',
    icon: 'resume',
  },
]

export const heroLinks = {
  github: 'https://github.com/yufan2116',
  resume: '/resume',
}
