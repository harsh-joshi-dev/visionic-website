import { Metadata } from 'next'
import ServicePageTemplate from '@/components/ServicePageTemplate'

export const metadata: Metadata = {
  title: 'Web & Mobile Applications',
  description: 'Responsive web applications and native mobile apps. Cross-platform solutions that deliver exceptional user experiences.',
}

export default function WebMobileApplications() {
  return (
    <ServicePageTemplate
      title="Web & Mobile Applications"
      description="Responsive web apps and native mobile applications"
      overview="We design and develop high-performance web and mobile applications that engage users and drive business results. Our solutions are built with modern frameworks and best practices, ensuring optimal performance across all devices and platforms."
      features={[
        'Responsive Web Applications',
        'Native iOS & Android Apps',
        'Progressive Web Apps (PWA)',
        'Cross-Platform Solutions',
        'Real-time Applications',
        'E-commerce Platforms',
      ]}
      benefits={[
        'Enhanced user engagement and satisfaction',
        'Increased reach across multiple platforms',
        'Improved conversion rates',
        'Better user retention',
        'Scalable and maintainable codebase',
        'Modern UI/UX design',
      ]}
      useCases={[
        {
          title: 'E-commerce Platforms',
          description: 'Full-featured online stores with payment integration, inventory management, and analytics.',
        },
        {
          title: 'SaaS Applications',
          description: 'Scalable software-as-a-service platforms with subscription management and multi-tenancy.',
        },
        {
          title: 'Mobile Banking Apps',
          description: 'Secure mobile banking applications with biometric authentication and real-time transactions.',
        },
        {
          title: 'Social Networking Platforms',
          description: 'Engaging social platforms with real-time features, content sharing, and community building.',
        },
      ]}
    />
  )
}

