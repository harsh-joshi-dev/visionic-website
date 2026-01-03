import { Metadata } from 'next'
import { AnimatedSection } from '@/components/Section'
import Button from '@/components/Button'
import ServicePageTemplate from '@/components/ServicePageTemplate'

export const metadata: Metadata = {
  title: 'Software Development',
  description: 'Custom software development services. Enterprise applications, APIs, and specialized software solutions tailored to your business needs.',
}

export default function SoftwareDevelopment() {
  return (
    <ServicePageTemplate
      title="Software Development"
      description="Custom software solutions tailored to your business needs"
      overview="We specialize in developing robust, scalable, and maintainable software applications that solve complex business challenges. Our expert team leverages cutting-edge technologies and best practices to deliver solutions that drive growth and efficiency."
      features={[
        'Custom Application Development',
        'Enterprise Software Solutions',
        'API Development & Integration',
        'Legacy System Modernization',
        'Microservices Architecture',
        'Database Design & Optimization',
      ]}
      benefits={[
        'Tailored solutions that fit your exact requirements',
        'Scalable architecture that grows with your business',
        'Reduced operational costs through automation',
        'Improved efficiency and productivity',
        'Enhanced security and compliance',
        'Competitive advantage through technology',
      ]}
      useCases={[
        {
          title: 'Enterprise Resource Planning',
          description: 'Custom ERP solutions that streamline operations and integrate all business processes.',
        },
        {
          title: 'Customer Relationship Management',
          description: 'CRM systems that enhance customer engagement and drive sales growth.',
        },
        {
          title: 'Business Process Automation',
          description: 'Automated workflows that eliminate manual tasks and reduce errors.',
        },
        {
          title: 'Data Management Systems',
          description: 'Robust systems for managing, analyzing, and reporting business data.',
        },
      ]}
    />
  )
}

