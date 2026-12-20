
export type Project = {
  name: string
  description: string
  link: string
  video?: string
  id: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Simulation of Markov Chain Monte Carlo Methods through OpenMP and MPI',
    description:
      'For fun and to learn about parallel programming. Markov Chains are sequential by nature, but I wanted to see how they could be parallelized. I used OpenMP and MPI to parallelize the simulation of a Markov Chain Monte Carlo method.',
    link: '/Markov-Chain-Monte-Carlo.pdf',
    id: 'project1',
  },

  {
    name: 'Single-Cell RNA-Seq for Pancreatic Cancer Detection and Therapy',
    description:
      'Single-cell transcriptomics lets us look at gene activity in individual cells, which is super useful for understanding how pancreatic cancer starts and grows. It helps spot the disease earlier and can point to more personalized, effective treatment options based on the tumor’s unique makeup.',
    link: '/Leveraging-Single-Cell-Transcriptome.pdf',
    id: 'project2',
  },

  {
    name: 'Disease Propagation Modeling',
    description:
      'Basic simulation written in C++ to show the effect vaccinations and herd immunity has on controlling diseases.',
    link: '/project/disease-propagation-modeling',
    id: 'project3',
  },
]

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
}

export const WORK_EXPERIENCE: WorkExperience[] = [
    {
    company: 'Sewell Automotive Companies',
    title: 'Sales Associate',
    start: 'March 2026',
    end: 'Present',
    link: 'https://www.sewell.com',
    id: 'work1',
  },  
  {
    company: 'Epic Games (via UEFN Creator Program)',
    title: 'Independent UEFN Game Developer',
    start: 'October 2024',
    end: 'March 2026',
    link: 'https://www.fortnite.com/uefn',
    id: 'work2',
  },  
  {
    company: 'Epic Systems',
    title: 'Software Developer',
    start: 'March 2022',
    end: 'September 2024',
    link: 'https://www.epic.com/',
    id: 'work3',
  },
]

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Python in RStudio',
    description: 'Using Python in RStudio gives you the best of both worlds. Some packages are just better in R, others in Python—and with RStudio, you can use both in the same workflow. It makes data analysis, visualization, and machine learning more flexible and efficient.',
    link: '/blog/python-in-rstudio',
    uid: 'blog-1',
  },
]

type SocialLink = {
  label: string
  link: string
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/noahl8',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/noahwlindley/',
  },
]

export const EMAIL = 'lindleywnoah@gmail.com'
