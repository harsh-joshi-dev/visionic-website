import { Metadata } from 'next'
import { AnimatedSection } from '@/components/Section'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Visionic Technologies. Learn how we collect, use, and protect your personal information.',
}

export default function PrivacyPolicy() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary-dark mb-6">
            Privacy Policy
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
                1. Introduction
              </h2>
              <p>
                Visionic Technologies (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at visionictech.com.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                2. Information We Collect
              </h2>
              <h3 className="text-xl font-semibold text-secondary-dark mb-3">
                2.1 Personal Information
              </h3>
              <p>
                We may collect personal information that you provide to us when you:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Fill out contact forms on our website</li>
                <li>Subscribe to our newsletter or mailing list</li>
                <li>Communicate with us via email or other channels</li>
                <li>Request information about our services</li>
              </ul>
              <p className="mt-4">
                This information may include your name, email address, company name, phone number, and any other information you choose to provide.
              </p>

              <h3 className="text-xl font-semibold text-secondary-dark mb-3 mt-6">
                2.2 Automatically Collected Information
              </h3>
              <p>
                When you visit our website, we may automatically collect certain information about your device, including:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>Pages visited and time spent on pages</li>
                <li>Referring website addresses</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                3. How We Use Your Information
              </h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Respond to your inquiries and provide customer support</li>
                <li>Send you information about our services and updates</li>
                <li>Improve our website and services</li>
                <li>Analyze website usage and trends</li>
                <li>Comply with legal obligations</li>
                <li>Protect our rights and prevent fraud</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                4. Information Sharing and Disclosure
              </h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>With service providers who assist us in operating our website and conducting our business</li>
                <li>When required by law or to respond to legal process</li>
                <li>To protect our rights, privacy, safety, or property</li>
                <li>In connection with a business transfer or merger</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                5. Data Security
              </h2>
              <p>
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                6. Your Rights
              </h2>
              <p>You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access and receive a copy of your personal information</li>
                <li>Rectify inaccurate or incomplete information</li>
                <li>Request deletion of your personal information</li>
                <li>Object to or restrict processing of your information</li>
                <li>Withdraw consent at any time</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                7. Cookies and Tracking Technologies
              </h2>
              <p>
                We may use cookies and similar tracking technologies to track activity on our website and store certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                8. Third-Party Links
              </h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these third-party sites. We encourage you to review the privacy policies of any third-party sites you visit.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                9. Children&apos;s Privacy
              </h2>
              <p>
                Our website is not intended for children under the age of 18. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                10. Changes to This Privacy Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &ldquo;Last updated&rdquo; date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-secondary-dark mb-4">
                11. Contact Us
              </h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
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

