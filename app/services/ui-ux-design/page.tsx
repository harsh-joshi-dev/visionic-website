import { Metadata } from 'next'
import ServicePageTemplate from '@/components/ServicePageTemplate'

export const metadata: Metadata = {
  title: 'UI/UX Design',
  description: 'User-centered design services. User research, wireframing, prototyping, and visual design that enhances user experience.',
}

export default function UIUXDesign() {
  return (
    <ServicePageTemplate
      title="UI/UX Design"
      description="User-centered design that enhances user experience"
      overview="We create intuitive, beautiful, and functional designs that users love. Our user-centered design process ensures that every interface we create is both visually appealing and highly usable, driving engagement and conversions."
      features={[
        'User Research & Analysis',
        'Wireframing & Prototyping',
        'Visual Design & Branding',
        'Design Systems',
        'Usability Testing',
        'Design-to-Development Handoff',
      ]}
      benefits={[
        'Improved user satisfaction',
        'Higher conversion rates',
        'Reduced development time',
        'Better brand perception',
        'Increased user engagement',
        'Lower support costs',
      ]}
      useCases={[
        {
          title: 'Product Design',
          description: 'Complete product design from concept to high-fidelity prototypes ready for development.',
        },
        {
          title: 'Design Systems',
          description: 'Comprehensive design systems that ensure consistency across all digital touchpoints.',
        },
        {
          title: 'Redesign & Optimization',
          description: 'Redesigning existing products to improve usability and align with modern design trends.',
        },
        {
          title: 'Mobile App Design',
          description: 'Native mobile app designs that follow platform guidelines and best practices.',
        },
      ]}
    />
  )
}

