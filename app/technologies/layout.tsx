import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Technologies',
  description: 'Our technology stack includes modern frontend frameworks, backend technologies, cloud platforms, databases, DevOps tools, and AI/ML technologies.',
}

export default function TechnologiesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

