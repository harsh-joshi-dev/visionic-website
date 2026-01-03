'use client'

import { motion } from 'framer-motion'
import { AnimatedSection } from '@/components/Section'
import Button from '@/components/Button'
import Hero from '@/components/Hero'
import AnimatedCard from '@/components/AnimatedCard'
import { Building2, Heart, ShoppingCart, GraduationCap, Briefcase, Rocket } from 'lucide-react'

const industries = [
  {
    icon: Building2,
    title: 'FinTech',
    description: 'Secure, compliant financial technology solutions that power modern banking, payments, and investment platforms.',
    solutions: [
      'Banking & Payment Systems',
      'Blockchain Solutions',
      'Regulatory Compliance',
      'Risk Management Systems',
    ],
  },
  {
    icon: Heart,
    title: 'Healthcare',
    description: 'HIPAA-compliant healthcare solutions that improve patient care, streamline operations, and ensure data security.',
    solutions: [
      'Electronic Health Records',
      'Telemedicine Platforms',
      'Healthcare Analytics',
      'Patient Management Systems',
    ],
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce',
    description: 'Scalable e-commerce platforms that drive sales, enhance customer experience, and optimize operations.',
    solutions: [
      'Online Marketplaces',
      'Inventory Management',
      'Payment Gateway Integration',
      'Order Processing Systems',
    ],
  },
  {
    icon: GraduationCap,
    title: 'EdTech',
    description: 'Innovative educational technology solutions that enhance learning experiences and improve educational outcomes.',
    solutions: [
      'Learning Management Systems',
      'Online Course Platforms',
      'Student Information Systems',
      'Virtual Classrooms',
    ],
  },
  {
    icon: Briefcase,
    title: 'Enterprise SaaS',
    description: 'Scalable SaaS solutions that help enterprises streamline operations, improve collaboration, and drive growth.',
    solutions: [
      'Multi-tenant Architectures',
      'Subscription Management',
      'Enterprise Integrations',
      'Analytics & Reporting',
    ],
  },
  {
    icon: Rocket,
    title: 'Startups',
    description: 'Agile development services that help startups build MVPs, scale quickly, and achieve product-market fit.',
    solutions: [
      'MVP Development',
      'Rapid Prototyping',
      'Scalable Architecture',
      'Growth-focused Solutions',
    ],
  },
]

export default function Industries() {
  return (
    <>
      <Hero 
        title="Industries We Serve"
        description="Expertise across diverse sectors and industries"
      />

      <AnimatedSection className="bg-white">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <AnimatedCard
              key={industry.title}
              index={index}
              className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:shadow-xl hover:border-primary/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-2xl group-hover:from-primary/10 group-hover:to-accent/10 transition-all"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <industry.icon className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4 group-hover:text-primary transition-colors">
                  {industry.title}
                </h2>
                <p className="text-secondary-light mb-6 leading-relaxed">
                  {industry.description}
                </p>
              <div>
                <h3 className="text-sm font-semibold text-secondary-dark mb-3">
                  Solutions:
                </h3>
                <ul className="space-y-2">
                  {industry.solutions.map((solution) => (
                    <li key={solution} className="flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span className="text-secondary-light text-sm">{solution}</span>
                    </li>
                  ))}
                </ul>
              </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-primary text-white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Ready to Transform Your Industry?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Let&apos;s discuss how Visionic can help your industry leverage technology for growth and innovation.
          </p>
          <Button href="/contact" variant="secondary" className="!bg-white !text-primary hover:!bg-gray-50 shadow-lg">
            Get in Touch
          </Button>
        </div>
      </AnimatedSection>
    </>
  )
}

