import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Process',
  description: 'Our proven delivery methodology: Discovery, Design, Development, Testing, Deployment, and Support. Learn how we deliver successful projects.',
}

export default function ProcessLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

