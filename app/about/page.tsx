'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Award, Users, CheckCircle2 } from 'lucide-react'
import { AnimatedSection } from '@/components/Section'
import Button from '@/components/Button'
import Hero from '@/components/Hero'
import AnimatedCard from '@/components/AnimatedCard'

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for excellence in every project, delivering solutions that exceed expectations.',
  },
  {
    icon: Users,
    title: 'Client-Centric',
    description: 'Our clients are at the heart of everything we do. Your success is our success.',
  },
  {
    icon: Award,
    title: 'Innovation',
    description: 'We embrace cutting-edge technologies and innovative approaches to solve complex challenges.',
  },
  {
    icon: CheckCircle2,
    title: 'Integrity',
    description: 'We conduct business with transparency, honesty, and ethical practices.',
  },
]

const reasons = [
  'Proven track record of successful projects',
  'Expert team with deep industry knowledge',
  'Agile and flexible development approach',
  'Scalable solutions that grow with your business',
  '24/7 support and maintenance',
  'Competitive pricing without compromising quality',
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <Hero 
        title="About Visionic Technologies"
        description="Enterprise-grade technology solutions built with vision, innovation, and reality."
      />

      {/* Company Overview */}
      <AnimatedSection className="bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-dark mb-6">
            Company Overview
          </h2>
          <div className="prose prose-lg max-w-none text-secondary-light space-y-4">
            <p>
              Visionic Technologies is a modern, enterprise-grade technology company dedicated to delivering scalable, secure, and future-ready digital solutions. We combine deep technical expertise with business acumen to help organizations transform and grow.
            </p>
            <p>
              Founded with a vision to bridge the gap between innovation and reality, we serve clients globally, with a strong presence in India and international markets. Our team of skilled professionals brings years of industry experience across diverse sectors.
            </p>
            <p>
              We specialize in software development, cloud services, AI solutions, and enterprise digital transformation, always ensuring that our solutions align with our clients&apos; strategic objectives and deliver measurable value.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Mission & Vision */}
      <AnimatedSection className="bg-gray-50">
        <div className="grid md:grid-cols-2 gap-8">
          <AnimatedCard className="bg-white rounded-xl p-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg mb-6">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
              Our Mission
            </h2>
            <p className="text-secondary-light">
              To empower businesses with innovative, scalable, and secure technology solutions that drive growth, efficiency, and competitive advantage. We are committed to delivering excellence and building long-term partnerships with our clients.
            </p>
          </AnimatedCard>

          <AnimatedCard className="bg-white rounded-xl p-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-lg mb-6">
              <Eye className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
              Our Vision
            </h2>
            <p className="text-secondary-light">
              To be a globally recognized leader in enterprise technology solutions, known for innovation, reliability, and transformative impact. We envision a future where technology seamlessly enables business success and creates lasting value.
            </p>
          </AnimatedCard>
        </div>
      </AnimatedSection>

      {/* Core Values */}
      <AnimatedSection className="bg-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-dark mb-4">
            Core Values
          </h2>
          <p className="text-lg text-secondary-light max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <AnimatedCard
              key={value.title}
              index={index}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-lg mb-4">
                <value.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-secondary-dark mb-3">
                {value.title}
              </h3>
              <p className="text-secondary-light">
                {value.description}
              </p>
            </AnimatedCard>
          ))}
        </div>
      </AnimatedSection>

      {/* Leadership Message */}
      <AnimatedSection className="bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-dark mb-6 text-center">
            Leadership Message
          </h2>
          <div className="bg-white rounded-xl p-8 md:p-12">
            <p className="text-lg text-secondary-light mb-6 italic">
              &ldquo;At Visionic Technologies, we believe that technology should serve a purpose - to solve real business challenges and create meaningful impact. Our team is passionate about delivering solutions that not only meet today&apos;s needs but are built to scale and adapt for tomorrow.&rdquo;
            </p>
            <p className="text-secondary-light">
              We understand that every business is unique, and we take the time to understand your goals, challenges, and vision. Our collaborative approach ensures that we&apos;re not just vendors but trusted partners in your digital transformation journey.
            </p>
            <p className="text-secondary-light mt-4">
              Thank you for considering Visionic Technologies. We look forward to the opportunity to work with you and help turn your vision into reality.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Why Choose Visionic */}
      <AnimatedSection className="bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-dark mb-6 text-center">
            Why Clients Choose Visionic
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {reasons.map((reason, index) => (
              <AnimatedCard
                key={reason}
                index={index}
                className="flex items-start space-x-3"
              >
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-secondary-light">{reason}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="bg-primary text-white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Let&apos;s Work Together
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Discover how Visionic can help transform your business with innovative technology solutions.
          </p>
          <Button href="/contact" variant="secondary" className="!bg-white !text-primary hover:!bg-gray-50 shadow-lg">
            Get in Touch
          </Button>
        </div>
      </AnimatedSection>
    </>
  )
}

