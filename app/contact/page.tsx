'use client'

import { useState } from 'react'
import { AnimatedSection } from '@/components/Section'
import AnimatedCard from '@/components/AnimatedCard'
import { Mail, MapPin, Send, CheckCircle2, Sparkles } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Simulate form submission (replace with actual API call)
    try {
      // In production, replace this with actual API endpoint
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // For now, we'll use mailto as a fallback
      const subject = encodeURIComponent('Contact Form Submission from Visionic Website')
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\n\nMessage:\n${formData.message}`
      )
      window.location.href = `mailto:hello@visionictech.com?subject=${subject}&body=${body}`
      
      setSubmitStatus('success')
      setFormData({ name: '', email: '', company: '', message: '' })
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-primary via-blue-600 to-accent text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:30px_30px]"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 glass rounded-full mb-6 shadow-xl">
            <Mail className="h-5 w-5 text-yellow-300 animate-pulse" />
            <span className="text-sm font-bold">Get in Touch</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold mb-6 leading-tight">
            Let&apos;s Build Something
            <br />
            <span className="bg-gradient-to-r from-yellow-200 via-white to-accent-light bg-clip-text text-transparent">
              Amazing Together
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 leading-relaxed">
            We&apos;re here to help transform your business with cutting-edge technology solutions.
          </p>
        </div>
      </section>

      <AnimatedSection className="bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#2563eb03_1px,transparent_1px),linear-gradient(to_bottom,#2563eb03_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 relative z-10">
          {/* Contact Information */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-bold text-primary">Contact Us</span>
            </div>
            <h2 className="text-4xl font-heading font-extrabold text-secondary-dark mb-6">
              Get in Touch
            </h2>
            <p className="text-lg text-secondary-light mb-8 leading-relaxed">
              We&apos;re here to help. Reach out to us through any of these channels, and we&apos;ll get back to you as soon as possible.
            </p>

            <div className="space-y-6">
              <AnimatedCard whileHover={{ scale: 1.02, x: 5 }} className="group bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-primary/30 shadow-md hover:shadow-xl transition-all">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    <Mail className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary-dark mb-2 text-lg">Email</h3>
                    <a
                      href="mailto:hello@visionictech.com"
                      className="text-primary hover:text-primary-dark transition-colors font-semibold"
                    >
                      hello@visionictech.com
                    </a>
                  </div>
                </div>
              </AnimatedCard>

              <AnimatedCard index={1} whileHover={{ scale: 1.02, x: 5 }} className="group bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-primary/30 shadow-md hover:shadow-xl transition-all">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    <MapPin className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary-dark mb-2 text-lg">Location</h3>
                    <p className="text-secondary-light font-medium">
                      India<br />
                      Global Delivery
                    </p>
                  </div>
                </div>
              </AnimatedCard>
            </div>

            <div className="mt-12 p-8 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-primary/10">
              <h3 className="font-bold text-secondary-dark mb-3 text-lg">
                Response Time
              </h3>
              <p className="text-secondary-light text-sm leading-relaxed">
                We typically respond within <span className="font-semibold text-primary">24 hours</span> during business days. For urgent inquiries, please mention it in your message.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <h2 className="text-3xl font-heading font-extrabold text-secondary-dark mb-6">
              Send Us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-secondary-dark mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all hover:border-primary/50"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-secondary-dark mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all hover:border-primary/50"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-secondary-dark mb-2">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all hover:border-primary/50"
                  placeholder="Your company name"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-secondary-dark mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Tell us about your project or inquiry..."
                />
              </div>

              {submitStatus === 'success' && (
                <div className="flex items-center space-x-2 text-green-600 bg-green-50 p-4 rounded-lg">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Message sent successfully! We&apos;ll get back to you soon.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-4 rounded-lg">
                  <span>Something went wrong. Please try again or email us directly.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-primary to-primary-light text-white px-6 py-4 rounded-xl hover:shadow-glow transition-all font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 transform hover:scale-[1.02] shadow-lg"
              >
                {isSubmitting ? (
                  <>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </AnimatedSection>
    </>
  )
}

