import { Metadata } from 'next'
import { AnimatedSection } from '@/components/Section'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and Conditions for Visionic Technologies. Read our terms of service and usage policies.',
}

export default function TermsConditions() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary-dark mb-6">
            Terms & Conditions
          </h1>
          <p className="text-lg text-secondary-light">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </section>

      <AnimatedSection className="bg-white">
        <div className="max-w-4xl mx-auto prose prose-lg max-w-none">
          <div className="space-y-8 text-secondary-light">
            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing and using the Visionic Technologies website (visionictech.com), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                2. Use License
              </h2>
              <p>
                Permission is granted to temporarily access the materials on Visionic Technologies&apos; website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or &ldquo;mirror&rdquo; the materials on any other server</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                3. Disclaimer
              </h2>
              <p>
                The materials on Visionic Technologies&apos; website are provided on an &apos;as is&apos; basis. Visionic Technologies makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                4. Limitations
              </h2>
              <p>
                In no event shall Visionic Technologies or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Visionic Technologies&apos; website, even if Visionic Technologies or a Visionic Technologies authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                5. Accuracy of Materials
              </h2>
              <p>
                The materials appearing on Visionic Technologies&apos; website could include technical, typographical, or photographic errors. Visionic Technologies does not warrant that any of the materials on its website are accurate, complete, or current. Visionic Technologies may make changes to the materials contained on its website at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                6. Links
              </h2>
              <p>
                Visionic Technologies has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Visionic Technologies of the site. Use of any such linked website is at the user&apos;s own risk.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                7. Modifications
              </h2>
              <p>
                Visionic Technologies may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                8. Governing Law
              </h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                9. Service Terms
              </h2>
              <p>
                When engaging Visionic Technologies for services, separate service agreements will be executed that outline specific terms, deliverables, timelines, and payment conditions. The terms of such service agreements shall supersede these general website terms where applicable.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                10. Intellectual Property
              </h2>
              <p>
                All content, including but not limited to text, graphics, logos, images, and software, is the property of Visionic Technologies or its content suppliers and is protected by copyright, trademark, and other intellectual property laws. Unauthorized use of any content may violate these laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                11. Contact Information
              </h2>
              <p>
                If you have any questions about these Terms & Conditions, please contact us at:
              </p>
              <p className="mt-4">
                <strong>Email:</strong> <a href="mailto:hello@visionictech.com" className="text-primary hover:text-primary-dark">hello@visionictech.com</a>
              </p>
              <p>
                <strong>Website:</strong> visionictech.com
              </p>
            </section>
          </div>
        </div>
      </AnimatedSection>
    </>
  )
}

