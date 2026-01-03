'use client'

import { motion } from 'framer-motion'
import { AnimatedSection } from '@/components/Section'
import Button from '@/components/Button'
import Hero from '@/components/Hero'
import AnimatedCard from '@/components/AnimatedCard'
import { Search, Palette, Code, TestTube, Rocket, Headphones } from 'lucide-react'

const processSteps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery',
    description: 'We start by understanding your business objectives, target audience, and technical requirements. Through workshops and consultations, we gather insights to define project scope, success criteria, and create a detailed roadmap.',
    activities: [
      'Requirements gathering',
      'Stakeholder interviews',
      'Technical analysis',
      'Project planning',
    ],
  },
  {
    number: '02',
    icon: Palette,
    title: 'Design',
    description: 'Our design team creates user-centered designs that balance aesthetics with functionality. We develop wireframes, prototypes, and design systems that guide the development process.',
    activities: [
      'User research',
      'Wireframing',
      'Prototyping',
      'Design system creation',
    ],
  },
  {
    number: '03',
    icon: Code,
    title: 'Development',
    description: 'Using agile methodologies, we build your solution incrementally with regular iterations. Our development process emphasizes code quality, scalability, and maintainability.',
    activities: [
      'Agile sprints',
      'Code reviews',
      'Version control',
      'Continuous integration',
    ],
  },
  {
    number: '04',
    icon: TestTube,
    title: 'Testing',
    description: 'Rigorous testing ensures quality and reliability. We perform unit testing, integration testing, performance testing, and security audits before deployment.',
    activities: [
      'Unit & integration testing',
      'Performance testing',
      'Security testing',
      'User acceptance testing',
    ],
  },
  {
    number: '05',
    icon: Rocket,
    title: 'Deployment',
    description: 'We handle smooth deployment to production with minimal downtime. Our deployment process includes staging environments, rollback plans, and go-live support.',
    activities: [
      'Staging deployment',
      'Production deployment',
      'Go-live support',
      'Performance monitoring',
    ],
  },
  {
    number: '06',
    icon: Headphones,
    title: 'Support',
    description: 'Post-deployment, we provide ongoing support, maintenance, and optimization. We monitor performance, address issues, and implement enhancements based on user feedback.',
    activities: [
      '24/7 monitoring',
      'Bug fixes',
      'Performance optimization',
      'Feature enhancements',
    ],
  },
]

export default function Process() {
  return (
    <>
      <Hero 
        title="Our Process"
        description="A proven methodology for delivering successful projects"
      />

      <AnimatedSection className="bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-12">
            {processSteps.map((step, index) => (
              <AnimatedCard
                key={step.number}
                index={index}
                className={`flex flex-col lg:flex-row gap-8 items-start ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-shrink-0 lg:w-64">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg">
                      <step.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <div className="text-primary font-bold text-2xl">
                        {step.number}
                      </div>
                    </div>
                  </div>
                  <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-2">
                    {step.title}
                  </h2>
                </div>
                <div className="flex-1 bg-gray-50 rounded-xl p-8">
                  <p className="text-lg text-secondary-light mb-6">
                    {step.description}
                  </p>
                  <div>
                    <h3 className="text-sm font-semibold text-secondary-dark mb-3 uppercase tracking-wide">
                      Key Activities:
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {step.activities.map((activity) => (
                        <div key={activity} className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span className="text-secondary-light">{activity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-dark mb-6">
            Agile & Collaborative Approach
          </h2>
          <p className="text-lg text-secondary-light mb-4">
            Our process is built on agile principles, ensuring flexibility, transparency, and continuous improvement. We maintain regular communication with stakeholders through sprint reviews, demos, and status updates.
          </p>
          <p className="text-lg text-secondary-light">
            We believe in collaborative partnerships where your team and ours work together to achieve shared goals. This approach ensures that the final solution not only meets technical requirements but also aligns perfectly with your business objectives.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-primary text-white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Let&apos;s discuss how our proven process can help deliver your next successful project.
          </p>
          <Button href="/contact" variant="secondary" className="!bg-white !text-primary hover:!bg-gray-50 shadow-lg">
            Get Started
          </Button>
        </div>
      </AnimatedSection>
    </>
  )
}

