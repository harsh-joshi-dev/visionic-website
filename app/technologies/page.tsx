'use client'

import { motion } from 'framer-motion'
import { AnimatedSection } from '@/components/Section'
import Button from '@/components/Button'
import Hero from '@/components/Hero'
import AnimatedCard from '@/components/AnimatedCard'

const techCategories = [
  {
    title: 'Frontend',
    technologies: [
      'React',
      'Next.js',
      'Vue.js',
      'Angular',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Redux',
    ],
  },
  {
    title: 'Backend',
    technologies: [
      'Node.js',
      'Python',
      'Java',
      '.NET',
      'Go',
      'Ruby on Rails',
      'Express.js',
      'Django',
    ],
  },
  {
    title: 'Cloud',
    technologies: [
      'AWS',
      'Microsoft Azure',
      'Google Cloud Platform',
      'Docker',
      'Kubernetes',
      'Serverless',
      'Lambda',
      'ECS',
    ],
  },
  {
    title: 'Databases',
    technologies: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Redis',
      'Elasticsearch',
      'DynamoDB',
      'Cassandra',
      'InfluxDB',
    ],
  },
  {
    title: 'DevOps',
    technologies: [
      'Git',
      'Jenkins',
      'GitLab CI',
      'GitHub Actions',
      'Terraform',
      'Ansible',
      'Prometheus',
      'Grafana',
    ],
  },
  {
    title: 'AI/ML',
    technologies: [
      'TensorFlow',
      'PyTorch',
      'Scikit-learn',
      'OpenAI API',
      'Computer Vision',
      'NLP',
      'Pandas',
      'NumPy',
    ],
  },
]

export default function Technologies() {
  return (
    <>
      <Hero 
        title="Technologies"
        description="Modern tech stack for enterprise-grade solutions"
      />

      <AnimatedSection className="bg-white">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techCategories.map((category, categoryIndex) => (
            <AnimatedCard
              key={category.title}
              index={categoryIndex}
              className="bg-white border border-gray-200 rounded-xl p-6"
            >
              <h2 className="text-xl font-heading font-semibold text-secondary-dark mb-6">
                {category.title}
              </h2>
              <div className="flex flex-wrap gap-2">
                {category.technologies.map((tech, techIndex) => (
                  <span
                    key={tech}
                    className="bg-gray-50 hover:bg-primary hover:text-white px-3 py-1.5 rounded-lg text-sm font-medium text-secondary-dark transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </AnimatedCard>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-dark mb-6">
            Choosing the Right Technology
          </h2>
          <p className="text-lg text-secondary-light mb-8">
            We carefully select technologies based on your project requirements, scalability needs, team expertise, and long-term maintenance considerations. Our team stays updated with the latest technology trends to ensure we recommend the best tools for your specific use case.
          </p>
          <p className="text-lg text-secondary-light">
            Not seeing a technology you need? We&apos;re always open to exploring new tools and frameworks that can help deliver better results for your project.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-primary text-white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Let&apos;s Build Something Great
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Ready to leverage these technologies for your next project?
          </p>
          <Button href="/contact" variant="secondary" className="!bg-white !text-primary hover:!bg-gray-50 shadow-lg">
            Get Started
          </Button>
        </div>
      </AnimatedSection>
    </>
  )
}

