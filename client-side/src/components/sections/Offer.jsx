import React from 'react'
import { FiArrowUpRight, FiCode, FiMonitor, FiServer, FiZap } from 'react-icons/fi'
import FadeIn from '../animation/FadeIn'
import RadialGradientBackground from '../backgrounds/RadialGradientBackground'
import { scrollToSection } from '../../hooks/useScrollSpy'

const services = [
  {
    id: 1,
    title: 'Frontend Development',
    description:
      'Creating polished, responsive interfaces with modern frameworks, thoughtful interactions, and accessible user experiences.',
    stack: ['React', 'Next.js', 'Tailwind', 'Responsive UI'],
    icon: FiMonitor,
    accent: 'from-sky-500/80 via-cyan-400/30 to-transparent',
  },
  {
    id: 2,
    title: 'Backend Development',
    description:
      'Building reliable APIs and scalable server-side systems that keep applications secure, organized, and ready to grow.',
    stack: ['Node.js', 'REST APIs', 'PostgreSQL', 'Database Design'],
    icon: FiServer,
    accent: 'from-primary/80 via-amber-500/40 to-transparent',
  },
  {
    id: 3,
    title: 'Full-Stack Development',
    description:
      'Connecting complete products from interface to database with cohesive architecture and a strong focus on real user needs.',
    stack: ['PERN', 'MERN', 'Architecture', 'Product Delivery'],
    icon: FiCode,
    accent: 'from-purple-700/80 via-purple-500/40 to-transparent',
  },
  {
    id: 4,
    title: 'Performance Optimization',
    description:
      'Improving speed, usability, and maintainability through focused code reviews, optimization, and cleaner workflows.',
    stack: ['Core Web Vitals', 'SEO', 'Best Practices', 'Refactoring'],
    icon: FiZap,
    accent: 'from-green-500/80 via-emerald-400/30 to-transparent',
  },
]

const Offer = () => {
  return (
    <section id='services' className='relative py-20 bg-black overflow-hidden'>
      <RadialGradientBackground variant='about' />

      <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <FadeIn delay={80}>
          <div className='text-center mb-12'>
            <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6'>
              <FiCode className='w-4 h-4 text-primary' />
              <span className='text-sm font-medium text-primary'>What I Offer</span>
            </div>

            <h2 className='text-4xl lg:text-5xl font-normal text-white mb-4'>
              Solutions Built for the Real World
            </h2>
            <p className='text-lg text-white/60 max-w-2xl mx-auto'>
              From a focused interface to a complete digital product, I create practical solutions designed to perform.
            </p>
          </div>
        </FadeIn>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <FadeIn key={service.id} delay={index * 120}>
                <article className='group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(204,127,2,0.12)]'>
                  <div className={`absolute inset-x-0 top-0 h-24 bg-linear-to-r ${service.accent}`} />

                  <div className='relative'>
                    <div className='flex items-center justify-between mb-8'>
                      <div className='p-3 rounded-xl border border-white/10 bg-black/25 text-primary'>
                        <Icon className='w-6 h-6' />
                      </div>
                      <span className='text-xs font-medium text-white/45'>
                        0{service.id}
                      </span>
                    </div>

                    <h3 className='text-2xl font-semibold text-white mb-3'>{service.title}</h3>
                    <p className='text-sm leading-relaxed text-white/65 mb-5'>{service.description}</p>

                    <div className='flex flex-wrap gap-2'>
                      {service.stack.map((tech) => (
                        <span
                          key={tech}
                          className='px-2.5 py-1 rounded-full border border-primary/20 bg-primary/5 text-[11px] text-primary/90'
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </FadeIn>
            )
          })}
        </div>

        <FadeIn delay={500}>
          <div className='mt-10 relative overflow-hidden rounded-3xl border border-primary/20 bg-linear-to-r from-primary/15 via-white/5 to-primary/10 px-6 py-8 sm:px-10 sm:py-10'>
            <div className='relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6'>
              <div>
                <p className='text-sm uppercase tracking-[0.2em] text-primary mb-3'>Built for innovation</p>
                <h3 className='text-2xl sm:text-3xl font-semibold text-white'>
                  Designed for results.
                </h3>
              </div>

              <button
                type='button'
                onClick={() => scrollToSection('contact')}
                className='inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform duration-300 hover:-translate-y-1'
              >
                Start a Project
                <FiArrowUpRight className='w-4 h-4' />
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

export default Offer
