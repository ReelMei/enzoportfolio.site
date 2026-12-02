import React from 'react'
import { FaXTwitter } from 'react-icons/fa6'
import { FiGithub, FiHeart, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi'
import { NAV_LINKS, PERSONAL_INFO, SOCIAL_LINKS } from '../../utilis/constant'
import { scrollToSection } from '../../hooks/useScrollSpy'

const footerLinks = NAV_LINKS.filter((link) => link.id !== 'contributions')

const socialLinks = [
  { label: 'GitHub', href: SOCIAL_LINKS.github, icon: FiGithub },
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedIn, icon: FiLinkedin },
  { label: 'X', href: SOCIAL_LINKS.twiiter, icon: FaXTwitter },
].filter((link) => link.href)

const Footer = () => {
  const displayName = PERSONAL_INFO.name.split(' ').slice(-1)[0]

  return (
    <footer className='relative border-t border-white/10 bg-black py-14 sm:py-16'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 pb-12'>
          <div>
            <button
              type='button'
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className='inline-block text-3xl font-bold text-primary mb-4'
            >
              {displayName}
            </button>
            <p className='max-w-md text-sm leading-relaxed text-white/60 mb-6'>
              Crafting seamless digital experiences with modern web technologies.
            </p>

            <div className='space-y-3'>
              <div className='flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4'>
                <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary'>
                  <FiMail className='w-5 h-5' />
                </span>
                <span className='break-all text-sm text-white/80'>{PERSONAL_INFO.email}</span>
              </div>
              <div className='flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4'>
                <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary'>
                  <FiMapPin className='w-5 h-5' />
                </span>
                <span className='text-sm text-white/80'>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          <nav aria-label='Footer navigation'>
            <h2 className='text-lg font-semibold text-white mb-5'>Quick Links</h2>
            <ul className='space-y-3'>
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type='button'
                    onClick={() => scrollToSection(link.id)}
                    className='inline-flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-primary'
                  >
                    <span aria-hidden='true' className='text-primary'>•</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className='text-lg font-semibold text-white mb-5'>Connect With Me</h2>
            <p className='text-sm leading-relaxed text-white/60 mb-6'>
              Let&apos;s connect and create something amazing together.
            </p>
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
                    className='inline-flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:border-primary/40 hover:text-primary'
                  >
                    <Icon className='w-5 h-5' />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className='flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/50'>
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className='inline-flex items-center gap-2'>
            Built by Enzo. Made with precision and passion. <FiHeart className='w-4 h-4 text-primary' />
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
