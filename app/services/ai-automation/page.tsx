import { Metadata } from 'next'
import ServicePageTemplate from '@/components/ServicePageTemplate'

export const metadata: Metadata = {
  title: 'AI & Automation',
  description: 'AI-powered solutions and intelligent automation. Machine learning, process automation, and data analytics services.',
}

export default function AIAutomation() {
  return (
    <ServicePageTemplate
      title="AI & Automation"
      description="Intelligent automation and AI-powered solutions"
      overview="We leverage artificial intelligence and automation to help businesses streamline operations, make data-driven decisions, and unlock new capabilities. Our AI solutions are designed to deliver measurable business value."
      features={[
        'Machine Learning Solutions',
        'Natural Language Processing',
        'Process Automation (RPA)',
        'Predictive Analytics',
        'Computer Vision',
        'Chatbots & Virtual Assistants',
      ]}
      benefits={[
        'Increased operational efficiency',
        'Reduced manual errors',
        'Data-driven decision making',
        'Cost reduction through automation',
        'Enhanced customer experience',
        'Competitive advantage',
      ]}
      useCases={[
        {
          title: 'Predictive Analytics',
          description: 'AI models that predict customer behavior, sales trends, and business outcomes.',
        },
        {
          title: 'Process Automation',
          description: 'Robotic Process Automation (RPA) that automates repetitive business tasks.',
        },
        {
          title: 'Intelligent Chatbots',
          description: 'AI-powered chatbots that handle customer inquiries 24/7 and improve response times.',
        },
        {
          title: 'Document Processing',
          description: 'AI systems that extract, classify, and process documents automatically.',
        },
      ]}
    />
  )
}

