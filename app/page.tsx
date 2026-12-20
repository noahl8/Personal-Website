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


function Bio() {
  return (
    <div className="flex-1 space-y-8 text-zinc-600 dark:text-zinc-400">

      {/* Introduction */}
      <section className="space-y-4">
        <p>
          Welcome to my personal website! I&apos;m a software developer
          turned car salesman, currently based in Austin, Texas.
        </p>

        <p>
          I&apos;m naturally competitive, relentlessly curious, passionate
          about learning, and almost always thinking several steps ahead.
          I&apos;m fascinated by the intersection of technology, business,
          strategy, and human behavior. I&apos;ve never been afraid to change
          direction, start over, or bet on myself, and I&apos;m far more
          interested in discovering what I&apos;m capable of than settling
          into what&apos;s comfortable.
        </p>
      </section>

      {/* How I Think */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          How I Think
        </h2>

        <p>
          I approach life with a strategic mindset. I enjoy understanding
          not only how things work, but why they work, what motivates people, 
          and how individual decisions influence the bigger picture. 
          That said, I recognize the limitations of this mindset. People 
          aren't always logical, life isn't always predictable, and
          in those cases I'm perfectly happy to wing it, and figure things
          out as I go.
        </p>

        <p>
          I&apos;m a big-picture thinker who values long-term success
          over immediate personal gain. Sometimes, perhaps to a fault,
          I put myself last. I believe doing right by my customers,
          my colleagues, and the organization I represent is ultimately
          more rewarding than pursuing individual wins at their expense.
          I want to win, but how I win matters just as much.
        </p>

        <p>
          I&apos;m not afraid to challenge conventional thinking,
          express disagreement, or occasionally step on a few toes
          when I believe something could be done better. I value
          constructive criticism just as much as I value the freedom
          to offer it. I&apos;d rather have an uncomfortable but
          productive conversation than remain silent simply to avoid
          friction. At the same time, I recognize that being outspoken
          comes with a responsibility to listen, consider other
          perspectives, and acknowledge when I&apos;m wrong.
        </p>

        <p>
          People tend to either like me immediately or eventually
          discover that I grow on them. I enjoy the challenge of
          winning people over, finding common ground, and building
          relationships that might not have seemed likely at first.
          I don&apos;t believe personal differences should ever stand
          in the way of accomplishing a shared objective.
        </p>

        <p>
          Admittedly, I sometimes take things more personally than
          I should. I make a conscious effort to treat others with
          respect, and naturally, I expect that same respect in
          return. Nevertheless, I refuse to let my personal
          frustrations become someone else&apos;s burden. Regardless
          of how my own day is going, I&apos;d rather improve someone
          else&apos;s than make it worse.
        </p>

        <p>
          I believe character is demonstrated by how we treat people
          when things aren&apos;t going our way.
        </p>
      </section>

      {/* My Professional Journey */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          My Professional Journey
        </h2>

        <p>
          My interest in technology began at 14 when I started
          creating video game mods, which ultimately taught me how
          to program. What began as a hobby developed into a genuine
          passion for building things, solving complex problems,
          and understanding the systems behind them.
        </p>

        <p>
          I initially pursued mechanical engineering at the University
          of Texas at Austin before realizing it wasn&apos;t for me
          and internally transferring into computer science. In 2021,
          I graduated with a Bachelor of Science in Computer Science
          and minors in Business and Statistical Modeling.
        </p>

        <p>
          After college, I moved to Madison, Wisconsin, where I spent
          two and a half years developing healthcare software at
          Epic Systems. I later pursued a more entrepreneurial path
          through independent game development, gaining firsthand
          experience in product development, analytics, marketing,
          and consumer behavior.
        </p>

        <p>
          Upon returning to Austin, I found myself navigating a
          particularly challenging job market. A conversation with
          a family friend ultimately led me to Sewell Automotive,
          taking my career in a direction I never anticipated.
        </p>

        <p>
          Rather than limiting myself to what was familiar, I embraced
          the opportunity to develop an entirely different skill set.
          Stepping outside of technology has broadened my understanding
          of people, relationships, and business in ways I couldn&apos;t
          have anticipated.
        </p>

        <p>
          I&apos;ve developed a greater appreciation for effective
          communication, understanding what motivates others, earning
          trust, and navigating complex interpersonal situations.
          I believe the ability to sell is one of the most transferable
          skills a person can develop, regardless of their profession.
        </p>

        <p>
          My technical background taught me how to solve problems.
          Sales has taught me how to better understand the people
          behind them.
        </p>
      </section>

      {/* Where I Come From */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Where I Come From
        </h2>

        <p>
          I&apos;m originally from Stephenville, Texas, a small town
          of roughly 22,000 people, and spent my earliest years in
          De Leon, an even smaller rural community of approximately
          2,000 people. Around the age of four, I moved to Fort Worth
          and spent most of my childhood in the Dallas–Fort Worth area.
        </p>

        <p>
          At fifteen, I moved to Florida, spending time in both
          Tampa Bay and Palm Beach. Beyond developing a love for
          the ocean and experiencing a lifestyle vastly different
          from what I had known in Texas, I formed friendships
          with people from a wide range of cultural, socioeconomic,
          and international backgrounds.
        </p>

        <p>
          Being exposed to different cultures, perspectives, and
          ways of life challenged many of my assumptions and
          fundamentally broadened my understanding of the world.
        </p>

        <p>
          My teenage years also presented a series of personal
          challenges that forced me to mature earlier than I
          anticipated. During my senior year of high school,
          I returned to North Texas, moved in with my grandparents,
          and graduated from Denton Ryan High School.
        </p>

        <p>
          My grandparents became much more than grandparents to me.
          They became parental figures, provided stability during
          an uncertain period of my life, and helped put me through
          college. Much of what I&apos;ve accomplished would not
          have been possible without their support.
        </p>

        <p>
          Those formative years taught me that the world doesn&apos;t
          stop turning when life gets difficult. I&apos;ve learned
          to acknowledge adversity without dwelling on it, adapt
          to circumstances outside of my control, and continue
          moving forward.
        </p>

        <p>
          I don&apos;t allow my hardships to define me, but I recognize
          how instrumental they&apos;ve been in developing my
          independence, adaptability, and resolve.
        </p>
      </section>

      {/* Looking Ahead */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Looking Ahead
        </h2>

        <p>
          I&apos;ve never been particularly comfortable with
          complacency. I want to continuously expand my knowledge,
          challenge my own assumptions, surround myself with
          people I can learn from, and take on increasingly
          meaningful responsibilities.
        </p>

        <p>
          I&apos;m driven by the opportunity to combine my technical
          background, business acumen, strategic thinking, and
          interpersonal skills to create something meaningful.
          I want to contribute to something larger than myself
          and make a tangible impact wherever I find myself.
        </p>

        <p>
          I embrace change, even when the outcome is uncertain.
          I believe growth often requires stepping outside of
          what&apos;s comfortable, taking calculated risks,
          and having the conviction to follow through.
        </p>

        <p>
          Sometimes, life is sink or swim. When faced with
          uncertainty, I&apos;d rather bet on myself, go all in,
          adapt along the way, and risk falling short than spend
          my life wondering what could have been.
        </p>
      </section>

      {/* Closing */}
      <section className="space-y-4">
        <p>
          If you&apos;d like to learn more about me, discuss an
          opportunity, or simply exchange ideas, I&apos;d love
          to connect with you.
        </p>
      </section>

    </div>
  );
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
