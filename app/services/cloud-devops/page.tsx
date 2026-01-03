import { Metadata } from 'next'
import ServicePageTemplate from '@/components/ServicePageTemplate'

export const metadata: Metadata = {
  title: 'Cloud & DevOps',
  description: 'Cloud migration, infrastructure automation, and DevOps services. Scalable cloud infrastructure with CI/CD pipelines.',
}

export default function CloudDevOps() {
  return (
    <ServicePageTemplate
      title="Cloud & DevOps"
      description="Scalable cloud infrastructure and automated deployments"
      overview="We help businesses migrate to the cloud and implement DevOps practices that enable rapid, reliable software delivery. Our cloud and DevOps solutions ensure scalability, security, and cost optimization."
      features={[
        'Cloud Migration & Strategy',
        'Infrastructure as Code (IaC)',
        'CI/CD Pipeline Setup',
        'Container Orchestration',
        'Cloud Security & Compliance',
        'Monitoring & Logging',
      ]}
      benefits={[
        'Reduced infrastructure costs',
        'Improved scalability and flexibility',
        'Faster time to market',
        'Enhanced security and compliance',
        'Automated deployments and rollbacks',
        'Better resource utilization',
      ]}
      useCases={[
        {
          title: 'Cloud Migration',
          description: 'Seamless migration of legacy systems to AWS, Azure, or GCP with minimal downtime.',
        },
        {
          title: 'CI/CD Implementation',
          description: 'Automated build, test, and deployment pipelines that accelerate software delivery.',
        },
        {
          title: 'Kubernetes Orchestration',
          description: 'Container orchestration solutions that manage and scale containerized applications.',
        },
        {
          title: 'Infrastructure Automation',
          description: 'Automated infrastructure provisioning and management using Terraform, Ansible, and CloudFormation.',
        },
      ]}
    />
  )
}

