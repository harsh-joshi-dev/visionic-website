'use client'

import { motion } from 'framer-motion'
import { AnimatedSection } from '@/components/Section'
import Button from '@/components/Button'
import Hero from '@/components/Hero'
import AnimatedCard from '@/components/AnimatedCard'
import { CheckCircle2 } from 'lucide-react'

interface UseCase {
  title: string
  description: string
}

interface ServicePageTemplateProps {
  title: string
  description: string
  overview: string
  features: string[]
  benefits: string[]
  useCases: UseCase[]
}

export default function ServicePageTemplate({
  title,
  description,
  overview,
  features,
  benefits,
  useCases,
}: ServicePageTemplateProps) {
  return (
    <>
      <Hero title={title} description={description} />

      {/* Overview */}
      <AnimatedSection className="bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-dark mb-6">
            Overview
          </h2>
          <p className="text-lg text-secondary-light leading-relaxed">
            {overview}
          </p>
        </div>
      </AnimatedSection>

      {/* Key Features */}
      <AnimatedSection className="bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-dark mb-6">
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <AnimatedCard
                key={feature}
                index={index}
                className="flex items-start space-x-3 bg-white rounded-lg p-4"
              >
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-secondary-light">{feature}</span>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Business Benefits */}
      <AnimatedSection className="bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-dark mb-6">
            Business Benefits
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <AnimatedCard
                key={benefit}
                index={index}
                className="flex items-start space-x-3"
              >
                <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-secondary-light">{benefit}</span>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Use Cases */}
      <AnimatedSection className="bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-dark mb-6">
            Use Cases
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((useCase, index) => (
              <AnimatedCard
                key={useCase.title}
                index={index}
                className="bg-white rounded-xl p-6"
              >
                <h3 className="text-xl font-heading font-semibold text-secondary-dark mb-3">
                  {useCase.title}
                </h3>
                <p className="text-secondary-light">
                  {useCase.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="bg-primary text-white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Let&apos;s discuss how our {title} services can help transform your business.
          </p>
          <Button href="/contact" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
            Contact Us
          </Button>
        </div>
      </AnimatedSection>
    </>
  )
}

