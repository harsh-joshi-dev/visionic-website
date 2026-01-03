import { Metadata } from 'next'
import ServicePageTemplate from '@/components/ServicePageTemplate'

export const metadata: Metadata = {
  title: 'Enterprise Solutions',
  description: 'Enterprise-grade digital transformation services. System integration, enterprise architecture, and comprehensive consulting.',
}

export default function EnterpriseSolutions() {
  return (
    <ServicePageTemplate
      title="Enterprise Solutions"
      description="Comprehensive enterprise-grade digital transformations"
      overview="We help large organizations navigate complex digital transformations. Our enterprise solutions combine strategic consulting with technical expertise to modernize operations, integrate systems, and drive competitive advantage."
      features={[
        'Digital Transformation Strategy',
        'Enterprise Architecture',
        'System Integration',
        'Legacy Modernization',
        'Enterprise Consulting',
        'Change Management',
      ]}
      benefits={[
        'Modernized IT infrastructure',
        'Improved operational efficiency',
        'Better data integration',
        'Enhanced security posture',
        'Scalable and future-ready systems',
        'Reduced technical debt',
      ]}
      useCases={[
        {
          title: 'Digital Transformation',
          description: 'Comprehensive digital transformation programs that modernize business processes and technology.',
        },
        {
          title: 'System Integration',
          description: 'Integrating disparate systems to create a unified, efficient IT ecosystem.',
        },
        {
          title: 'Enterprise Architecture',
          description: 'Designing and implementing enterprise-wide architecture that aligns with business goals.',
        },
        {
          title: 'Legacy Modernization',
          description: 'Modernizing legacy systems to improve performance, security, and maintainability.',
        },
      ]}
    />
  )
}

