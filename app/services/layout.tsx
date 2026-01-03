import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Comprehensive technology services including Software Development, Web & Mobile Applications, Cloud & DevOps, AI & Automation, UI/UX Design, and Enterprise Solutions.',
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

