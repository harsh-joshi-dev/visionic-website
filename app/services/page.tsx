'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { AnimatedSection } from '@/components/Section'
import Hero from '@/components/Hero'
import AnimatedCard from '@/components/AnimatedCard'

const services = [
  {
    title: 'Software Development',
    description: 'Custom software solutions tailored to your business needs. From enterprise applications to specialized software, we build robust and scalable solutions.',
    href: '/services/software-development',
    features: ['Custom Application Development', 'Enterprise Software', 'API Development', 'Legacy Modernization'],
  },
  {
    title: 'Web & Mobile Applications',
    description: 'Responsive web applications and native mobile apps that deliver exceptional user experiences across all devices and platforms.',
    href: '/services/web-mobile-applications',
    features: ['Responsive Web Apps', 'Native Mobile Apps', 'Progressive Web Apps', 'Cross-Platform Solutions'],
  },
  {
    title: 'Cloud & DevOps',
    description: 'Scalable cloud infrastructure and automated deployment pipelines that ensure reliability, security, and continuous delivery.',
    href: '/services/cloud-devops',
    features: ['Cloud Migration', 'Infrastructure as Code', 'CI/CD Pipelines', 'Container Orchestration'],
  },
  {
    title: 'AI & Automation',
    description: 'Intelligent automation and AI-powered solutions that enhance efficiency, reduce costs, and unlock new capabilities.',
    href: '/services/ai-automation',
    features: ['Machine Learning Solutions', 'Process Automation', 'AI Integration', 'Data Analytics'],
  },
  {
    title: 'UI/UX Design',
    description: 'User-centered design that enhances user experience, drives engagement, and delivers measurable business results.',
    href: '/services/ui-ux-design',
    features: ['User Research', 'Wireframing & Prototyping', 'Visual Design', 'Design Systems'],
  },
  {
    title: 'Enterprise Solutions',
    description: 'Comprehensive enterprise-grade digital transformations that modernize operations and drive competitive advantage.',
    href: '/services/enterprise-solutions',
    features: ['Digital Transformation', 'Enterprise Architecture', 'System Integration', 'Consulting'],
  },
]

export default function Services() {
  return (
    <>
      <Hero 
        title="Our Services"
        description="Comprehensive technology solutions to power your business growth"
      />

      <AnimatedSection className="bg-white">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedCard
              key={service.href}
              index={index}
              className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-heading font-semibold text-secondary-dark mb-4">
                {service.title}
              </h2>
              <p className="text-secondary-light mb-6">
                {service.description}
              </p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span className="text-secondary-light text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={service.href}
                className="text-primary hover:text-primary-dark font-medium inline-flex items-center group"
              >
                Learn more
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </AnimatedCard>
          ))}
        </div>
      </AnimatedSection>
    </>
  )
}

