import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Visionic Technologies serves diverse industries including FinTech, Healthcare, E-commerce, EdTech, Enterprise SaaS, and Startups.',
}

export default function IndustriesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

