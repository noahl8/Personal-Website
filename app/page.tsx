'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { MagneticSocialLink } from '@/components/ui/MagneticSocialLink'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { ProjectCard } from '@/components/ui/ProjectCard'

import {
  PROJECTS,
  WORK_EXPERIENCE,
  BLOG_POSTS,
  EMAIL,
  SOCIAL_LINKS,
} from './data'
import { CompactCard } from '@/components/ui/CompactCard'

const VARIANTS_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const VARIANTS_SECTION = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const TRANSITION_SECTION = {
  duration: 0.3,
}


function Bio()
{
  return(
    <div className="flex-1 space-y-4">
      <p className="text-zinc-600 dark:text-zinc-400">
        Hello, my name is Noah Lindley! Welcome to my website. I am a software developer based in Austin, Texas.
      </p>

      <p className="text-zinc-600 dark:text-zinc-400">
        I earned my undergraduate degree from The University of Texas at Austin, where I graduated with a B.S. in Computer Science. My education provided me with a strong foundation in software engineering, algorithms, and systems design.
      </p>

      <p className="text-zinc-600 dark:text-zinc-400">
        I am passionate about creating beautiful and functional software that solves real-world problems. I have experience working with a variety of technologies, including C, C++, C#, Java, JavaScript/TypeScript, SQL, and Python. Tools & Frameworks such as Git, Docker, Postman, GCP, AWS, React, Next.js, Node.js, Express, and Unity.
      </p>

      <p className="text-zinc-600 dark:text-zinc-400">
        I am always looking for new opportunities to learn and grow as a developer. In my free time, I enjoy golf, playing/developing video games, and spending time with my family.
      </p>

      <p className="text-zinc-600 dark:text-zinc-400">
        If you would like to learn more about me or my work, please feel free to reach out. I would love to connect with you!
      </p>
    </div>
  )
}

export default function Personal() 
{
  return (
    <motion.main
      className="space-y-24"
      variants={VARIANTS_CONTAINER}
      initial="hidden"
      animate="visible"
    >
      <div className="absolute right-4 top-24">
        <MagneticSocialLink key="Resume" link="/Resume.pdf">
          Resume
        </MagneticSocialLink>
      </div>
      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <Bio/>

      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h3 className="mb-5 text-lg font-medium">Work Experience</h3>

        <div className="flex flex-col space-y-2">
          {
            WORK_EXPERIENCE.map((job) => (
              <CompactCard
                key={job.id}
                title={job.company}
                description={job.title}
                link={job.link}
                start={job.start}
                end={job.end}
              />
            ))
          }
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h3 className="mb-5 text-lg font-medium">Selected Projects</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h3 className="mb-3 text-lg font-medium">Blog</h3>
        <div className="flex flex-col space-y-0">
          <AnimatedBackground
            enableHover
            className="h-full w-full rounded-lg bg-zinc-100 dark:bg-zinc-900/80"
            transition={{
              type: 'spring',
              bounce: 0,
              duration: 0.2,
            }}
          >
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.uid}
                className="-mx-3 rounded-xl px-3 py-3"
                href={post.link}
                data-id={post.uid}
              >
                <div className="flex flex-col space-y-1">
                  <h4 className="font-normal dark:text-zinc-100">
                    {post.title}
                  </h4>
                  <p className="text-zinc-500 dark:text-zinc-400">
                    {post.description}
                  </p>
                </div>
              </Link>
            ))}
          </AnimatedBackground>
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h3 className="mb-5 text-lg font-medium">Connect</h3>
        <p className="mb-5 text-zinc-600 dark:text-zinc-400">
          Feel free to contact me at{' '}
          <a className="underline dark:text-zinc-300" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </p>
        <div className="flex items-center justify-start space-x-3">
          {SOCIAL_LINKS.map((link) => (
            <MagneticSocialLink key={link.label} link={link.link}>
              {link.label}
            </MagneticSocialLink>
          ))}
        </div>
      </motion.section>
    </motion.main>
  )
}
