import React, { useState } from 'react'
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiSend,
} from 'react-icons/fi'
import { FaXTwitter } from 'react-icons/fa6'
import FadeIn from '../animation/FadeIn'
import RadialGradientBackground from '../backgrounds/RadialGradientBackground'
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utilis/constant'

const socialLinks = [
  { label: 'GitHub', href: SOCIAL_LINKS.github, icon: FiGithub },
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedIn, icon: FiLinkedin },
  { label: 'X', href: SOCIAL_LINKS.twiiter, icon: FaXTwitter },
].filter((link) => link.href)

const Contact = () => {
  const [submissionStatus, setSubmissionStatus] = useState('idle')

  const handleSubmit = async (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)
    setSubmissionStatus('sending')

    try {
      const response = await fetch('https://formspree.io/f/xvkaeyzg', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) {
        setSubmissionStatus('error')
        return
      }

      form.reset()
      setSubmissionStatus('success')
    } catch {
      setSubmissionStatus('error')
    }
  }

  return (
    <section id='contact' className='relative min-h-screen py-20 bg-black overflow-hidden'>
      <RadialGradientBackground variant='about' />

      <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <FadeIn delay={80}>
          <div className='text-center mb-14'>
            <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6'>
              <FiMessageSquare className='w-4 h-4 text-primary' />
              <span className='text-sm font-medium text-primary'>Get in Touch</span>
            </div>

            <h2 className='text-4xl lg:text-5xl font-normal text-white mb-4'>
              Let&apos;s Work Together
            </h2>
            <p className='text-lg text-white/60 max-w-2xl mx-auto'>
              Have a project in mind? Let&apos;s discuss how we can bring your ideas to life.
            </p>
          </div>
        </FadeIn>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start'>
          <FadeIn delay={140}>
            <form
              onSubmit={handleSubmit}
              className='rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 shadow-[0_0_40px_rgba(204,127,2,0.06)]'
            >
              <div className='mb-6'>
                <label htmlFor='contact-name' className='block text-sm font-medium text-white/80 mb-2'>
                  Name
                </label>
                <input
                  id='contact-name'
                  name='name'
                  type='text'
                  autoComplete='name'
                  required
                  placeholder='Your name'
                  className='w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-white placeholder:text-white/35 outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20'
                />
              </div>

              <div className='mb-6'>
                <label htmlFor='contact-email' className='block text-sm font-medium text-white/80 mb-2'>
                  Email
                </label>
                <input
                  id='contact-email'
                  name='email'
                  type='email'
                  autoComplete='email'
                  required
                  placeholder='you@example.com'
                  className='w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-white placeholder:text-white/35 outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20'
                />
              </div>

              <div className='mb-7'>
                <label htmlFor='contact-message' className='block text-sm font-medium text-white/80 mb-2'>
                  Message
                </label>
                <textarea
                  id='contact-message'
                  name='message'
                  required
                  rows='5'
                  placeholder='Tell me about your project...'
                  className='w-full resize-y rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-white placeholder:text-white/35 outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20'
                />
              </div>

              {submissionStatus === 'success' && (
                <p className='mb-5 text-sm text-emerald-400' role='status'>
                  Thanks for reaching out! Your message has been sent.
                </p>
              )}
              {submissionStatus === 'error' && (
                <p className='mb-5 text-sm text-red-400' role='alert'>
                  Your message couldn&apos;t be sent. Please try again or email me directly.
                </p>
              )}

              <button
                type='submit'
                disabled={submissionStatus === 'sending'}
                className='inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-black'
              >
                {submissionStatus === 'sending' ? 'Sending...' : 'Send Message'}
                {submissionStatus !== 'sending' && <FiSend className='w-4 h-4' />}
              </button>
            </form>
          </FadeIn>

          <FadeIn delay={220}>
            <div className='pt-1'>
              <h3 className='text-2xl font-semibold text-white mb-4'>Let&apos;s Connect</h3>
              <p className='text-sm sm:text-base leading-relaxed text-white/60 mb-8'>
                I&apos;m always open to discussing new projects, creative ideas, or opportunities to be
                part of your vision. Feel free to reach out.
              </p>

              <div className='space-y-4'>
                <div className='flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5'>
                  <span className='flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary'>
                    <FiMail className='w-6 h-6' />
                  </span>
                  <span className='min-w-0 flex-1'>
                    <span className='block text-sm text-white/50 mb-1'>Email</span>
                    <span className='block break-all text-base font-medium text-white'>{PERSONAL_INFO.email}</span>
                  </span>
                </div>

                <div className='flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5'>
                  <span className='flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary'>
                    <FiMapPin className='w-6 h-6' />
                  </span>
                  <span>
                    <span className='block text-sm text-white/50 mb-1'>Location</span>
                    <span className='block text-base font-medium text-white'>{PERSONAL_INFO.location}</span>
                  </span>
                </div>
              </div>

              <div className='mt-8'>
                <p className='text-sm text-white/50 mb-4'>Connect with me</p>
                <div className='flex flex-wrap gap-3'>
                  {socialLinks.map(({ label, href, icon: Icon }) => {
                    const socialUrl = href.startsWith('http') ? href : `https://${href}`

                    return (
                      <a
                        key={label}
                        href={socialUrl}
                        target='_blank'
                        rel='noreferrer'
                        aria-label={`Visit my ${label} profile`}
                        className='inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75 transition-all duration-300 hover:border-primary/30 hover:text-primary'
                      >
                        <Icon className='w-4 h-4' />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

export default Contact
