import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Shield, Zap, Users, CheckCircle2, Sparkles, TrendingUp } from 'lucide-react'
import { AnimatedSection } from '@/components/Section'
import Button from '@/components/Button'
import AnimatedCard from '@/components/AnimatedCard'
import HomeHero from '@/components/HomeHero'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Visionic Technologies - Enterprise-grade technology company delivering scalable, secure, and future-ready digital solutions.',
}

const services = [
  {
    title: 'Software Development',
    description: 'Custom software solutions tailored to your business needs',
    href: '/services/software-development',
  },
  {
    title: 'Web & Mobile Applications',
    description: 'Responsive web apps and native mobile applications',
    href: '/services/web-mobile-applications',
  },
  {
    title: 'Cloud & DevOps',
    description: 'Scalable cloud infrastructure and automated deployments',
    href: '/services/cloud-devops',
  },
  {
    title: 'AI & Automation',
    description: 'Intelligent automation and AI-powered solutions',
    href: '/services/ai-automation',
  },
  {
    title: 'UI/UX Design',
    description: 'User-centered design that enhances user experience',
    href: '/services/ui-ux-design',
  },
  {
    title: 'Enterprise Solutions',
    description: 'Comprehensive enterprise-grade digital transformations',
    href: '/services/enterprise-solutions',
  },
]

const trustPoints = [
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security with industry best practices',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Agile methodologies ensuring timely project completion',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Skilled professionals with years of industry experience',
  },
  {
    icon: CheckCircle2,
    title: 'Quality Assured',
    description: 'Rigorous testing and quality assurance processes',
  },
]

const industries = [
  'FinTech',
  'Healthcare',
  'E-commerce',
  'EdTech',
  'Enterprise SaaS',
  'Startups',
]

const processSteps = [
  { number: '01', title: 'Discovery', description: 'Understanding your business needs and objectives' },
  { number: '02', title: 'Design', description: 'Creating user-centered designs and architecture' },
  { number: '03', title: 'Development', description: 'Building scalable and maintainable solutions' },
  { number: '04', title: 'Testing', description: 'Rigorous quality assurance and testing' },
  { number: '05', title: 'Deployment', description: 'Smooth deployment and go-live support' },
  { number: '06', title: 'Support', description: 'Ongoing maintenance and optimization' },
]

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HomeHero />

      {/* Services Section */}
      <AnimatedSection className="bg-gradient-to-b from-gray-50 via-white to-white relative overflow-hidden py-24">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        <div className="relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full mb-6 border border-primary/20">
              <Sparkles className="h-5 w-5 text-primary animate-pulse" />
              <span className="text-sm font-bold text-primary">Our Expertise</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-secondary-dark mb-6 bg-gradient-to-r from-secondary-dark via-primary to-secondary-dark bg-clip-text text-transparent">
              Core Services
            </h2>
            <p className="text-xl text-secondary-light max-w-3xl mx-auto leading-relaxed">
              Comprehensive technology solutions to power your business growth and innovation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <AnimatedCard
                key={service.href}
                index={index}
                whileHover={{ y: -12, scale: 1.03, rotate: 1 }}
                className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden"
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Glowing Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  {/* Icon with Gradient Background */}
                  <div className="w-16 h-16 bg-gradient-to-br from-primary via-primary-light to-accent rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-heading font-extrabold text-secondary-dark mb-4 group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-secondary-light mb-6 leading-relaxed text-base">
                    {service.description}
                  </p>
                  
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-primary font-bold text-sm group/link hover:gap-4 transition-all"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="h-5 w-5 group-hover/link:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Why Visionic Section */}
      <AnimatedSection className="bg-gradient-to-br from-white via-primary/5 to-accent/5 relative overflow-hidden py-24">
        {/* Modern Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <div className="relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full mb-6 border border-accent/20">
              <Shield className="h-5 w-5 text-accent animate-pulse" />
              <span className="text-sm font-bold text-accent">Trust & Reliability</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-secondary-dark mb-6">
              Why Choose <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Visionic</span>
            </h2>
            <p className="text-xl text-secondary-light max-w-3xl mx-auto leading-relaxed">
              Trusted by businesses worldwide for excellence, innovation, and unmatched reliability
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustPoints.map((point, index) => (
              <AnimatedCard
                key={point.title}
                index={index}
                whileHover={{ y: -10, scale: 1.05, rotate: 2 }}
                className="group relative bg-white rounded-3xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden"
              >
                {/* Animated Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  {/* Icon Container with Enhanced Design */}
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary via-primary-light to-accent rounded-3xl mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg relative">
                    <point.icon className="h-10 w-10 text-white z-10" />
                    <div className="absolute inset-0 bg-white/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all"></div>
                  </div>
                  
                  <h3 className="text-xl font-heading font-extrabold text-secondary-dark mb-4 group-hover:text-primary transition-colors">
                    {point.title}
                  </h3>
                  
                  <p className="text-secondary-light text-sm leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Industries Section */}
      <AnimatedSection className="bg-gradient-to-b from-white to-gray-50 relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#2563eb05_1px,transparent_1px),linear-gradient(to_bottom,#2563eb05_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        <div className="relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-secondary-dark mb-6">
              Industries We <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Serve</span>
            </h2>
            <p className="text-xl text-secondary-light max-w-3xl mx-auto leading-relaxed">
              Expertise across diverse sectors and industries worldwide
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <AnimatedCard
                key={industry}
                index={index}
                whileHover={{ y: -8, scale: 1.05, rotate: 2 }}
                className="group relative bg-white border-2 border-gray-100 hover:border-primary rounded-2xl p-8 text-center font-bold text-sm transition-all duration-300 cursor-pointer shadow-md hover:shadow-2xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <span className="relative z-10 text-secondary-dark group-hover:text-primary transition-colors">
                  {industry}
                </span>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Process Overview */}
      <AnimatedSection className="bg-gradient-to-br from-gray-50 via-white to-primary/5 relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.03),transparent_50%)]"></div>
        <div className="relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-secondary-dark mb-6">
              Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Process</span>
            </h2>
            <p className="text-xl text-secondary-light max-w-3xl mx-auto leading-relaxed">
              A proven methodology for delivering successful projects that exceed expectations
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <AnimatedCard
                key={step.number}
                index={index}
                whileHover={{ y: -10, scale: 1.03, rotate: 1 }}
                className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl border border-gray-100 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary via-primary-light to-accent rounded-2xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                    <span className="text-white font-extrabold text-2xl">{step.number}</span>
                  </div>
                  <h3 className="text-2xl font-heading font-extrabold text-secondary-dark mb-4 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-secondary-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
          <div className="text-center mt-16">
            <Button href="/process" variant="primary" className="px-8 py-4 text-base font-bold rounded-2xl">
              Learn More About Our Process
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="relative overflow-hidden py-24 bg-gradient-to-br from-primary via-blue-600 to-accent">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:30px_30px]"></div>
          <div className="absolute top-10 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-light/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-6 py-3 glass rounded-full mb-8 shadow-2xl">
              <Sparkles className="h-5 w-5 text-yellow-300 animate-pulse" />
              <span className="text-sm font-bold text-white">Get Started Today</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold mb-8 text-white leading-tight">
              Ready to Transform
              <br />
              <span className="bg-gradient-to-r from-yellow-200 via-white to-accent-light bg-clip-text text-transparent">
                Your Business?
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl mb-12 text-blue-50 leading-relaxed max-w-3xl mx-auto">
              Let&apos;s discuss how Visionic can help you achieve your goals with cutting-edge technology solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button 
                href="/contact" 
                variant="secondary" 
                className="bg-white text-primary hover:bg-gray-50 shadow-2xl hover:shadow-glow-lg px-10 py-5 text-lg font-bold rounded-2xl transform hover:scale-105"
              >
                Get in Touch
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
              
              <Button 
                href="/contact" 
                variant="outline" 
                className="glass border-2 border-white/30 text-white hover:bg-white/20 backdrop-blur-md px-10 py-5 text-lg font-semibold rounded-2xl transform hover:scale-105"
              >
                Request a Quote
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </>
  )
}

