/**
 * All of the site's words and links live here, so they are easy to change.
 * Anything marked `draft: true` is wording written to fill the space
 * and should be checked by Aayushi before it is shared widely.
 */

export const person = {
  firstName: 'Aayushi',
  lastName: 'Karamchandani',
  role: 'AI Software Engineer',
  intro:
    'I build backend systems and business apps on .NET, Azure and the Microsoft Power Platform, and I bring AI into the everyday work people do with them.',
  // Put a square photo at public/aayushi.jpg and set this to 'aayushi.jpg'.
  photo: '' as string,
  location: 'India',
}

export const links = {
  linkedin: 'https://www.linkedin.com/in/aayushi-karamchandani',
  github: 'https://github.com/Aayushi210',
  leetcode: 'https://leetcode.com/u/aayushikaramchandanics19/',
  // Leave empty to hide the email button.
  email: '',
}

/**
 * The contact form needs a form service to deliver messages, because
 * GitHub Pages only serves files. Fill in ONE of these to switch it on:
 *  - formspreeEndpoint: e.g. 'https://formspree.io/f/abcdwxyz'
 *  - web3formsKey: the access key from web3forms.com
 * With neither set, the form opens an email to links.email instead,
 * and with no email either, it points visitors to LinkedIn.
 */
export const contactForm = {
  formspreeEndpoint: '',
  web3formsKey: '',
}

export const statement =
  'Good software fades into the day. Interviews get practised, claims get approved, ideas reach the right desk and risks get seen early. Those are the systems I like to build, quietly reliable on the inside and simple on the outside.'

export type Capability = {
  title: string
  body: string
  tools: string[]
}

export const capabilities: Capability[] = [
  {
    title: 'AI in real products',
    body: 'Language models wired into apps people already use, with clear prompts, guard rails and fallbacks, running in the cloud or on a local model.',
    tools: ['Copilot Studio', 'Ollama', 'Azure AI', 'Prompt design'],
  },
  {
    title: 'Backend systems',
    body: 'APIs and services in C# and .NET that stay fast and predictable as the number of users grows.',
    tools: ['C#', 'ASP.NET Core', 'REST APIs', 'SQL'],
  },
  {
    title: 'Cloud on Azure',
    body: 'Apps designed, deployed and integrated on Azure, certified as an Azure Developer.',
    tools: ['Azure', 'AZ-204', 'Integrations', 'CI and CD'],
  },
  {
    title: 'Business apps',
    body: 'Power Platform and Dynamics 365 solutions that turn paper and email processes into apps and automated flows.',
    tools: ['Power Apps', 'Power Automate', 'Dynamics 365 CRM', 'Dataverse'],
  },
]

export type Project = {
  slug: string
  title: string
  kind: string
  year: string
  summary: string
  detail: string[]
  stack: string[]
  art: 'interview' | 'lens' | 'pack' | 'flow' | 'ideas' | 'claims' | 'risk' | 'bank'
  link?: { label: string; href: string }
  draft?: boolean
}

export const featured: Project[] = [
  {
    slug: 'ai-mock-interviewer',
    art: 'interview',
    title: 'AI Mock Interviewer',
    kind: 'AI product',
    year: '2026',
    summary: 'A practice interviewer that asks, listens and gives feedback, powered by a model that runs locally.',
    detail: [
      'Candidates pick a role and the interviewer runs a realistic round: it asks a question, reads the answer and follows up the way a real interviewer would.',
      'The app pairs a React front end with an ASP.NET Core API and a local Ollama model, so interviews stay private and cost nothing to run. Text comes first, and a voice mode is next.',
    ],
    stack: ['React', 'ASP.NET Core', 'Ollama', 'C#'],
  },
  {
    slug: 'eaglelens',
    art: 'lens',
    title: 'EagleLens',
    kind: 'Product backend',
    year: '2026',
    summary: 'The services and APIs behind the EagleLens app, built to keep its data quick to reach and easy to trust.',
    detail: [
      'EagleLens needed a backend that the app could lean on: clean APIs, a tidy data model and predictable behaviour under load.',
      'This card is waiting for a fuller story, screenshots and the main results.',
    ],
    stack: ['Backend', 'REST APIs', 'Cloud'],
    draft: true,
  },
  {
    slug: 'neupac',
    art: 'pack',
    title: 'NeuPac.ai',
    kind: 'AI product',
    year: '2026',
    summary: 'An AI product, from first idea to a working build.',
    detail: [
      'NeuPac.ai brings AI into a focused workflow, designed end to end from the user’s first step to the result.',
      'This card is waiting for a fuller story, screenshots and the main results.',
    ],
    stack: ['AI', 'Product design', 'Full stack'],
    draft: true,
  },
  {
    slug: 'aetherflow',
    art: 'flow',
    title: 'Aetherflow',
    kind: 'Software product',
    year: '2026',
    summary: 'A software product planned and built in short, tracked cycles, from backlog to release.',
    detail: [
      'Aetherflow is run like a real product team: a planned roadmap, a tracked backlog and steady releases.',
      'This card is waiting for a fuller story, screenshots and the main results.',
    ],
    stack: ['Full stack', 'Product', 'Linear'],
    draft: true,
  },
]

export const moreWork: Project[] = [
  {
    slug: 'employee-suggestions',
    title: 'Employee Suggestion System',
    kind: 'AI and automation',
    year: '',
    summary: 'Employees share improvement ideas; AI sorts and summarises each one and flows route it to the right reviewer.',
    detail: [],
    stack: ['Power Platform', 'AI', 'Automation'],
    art: 'ideas',
    draft: true,
  },
  {
    slug: 'expense-claims',
    title: 'Expense Claim System',
    kind: 'Business app',
    year: '',
    summary: 'Claims with receipts move through manager and finance approval on their own, with status visible at every step.',
    detail: [],
    stack: ['Power Platform', 'Automation'],
    art: 'claims',
    draft: true,
  },
  {
    slug: 'themis',
    title: 'Themis',
    kind: 'Risk management platform',
    year: '',
    summary: 'One place to record, score and follow up business risks, with owners and plans for each.',
    detail: [],
    stack: ['Enterprise platform'],
    art: 'risk',
    draft: true,
  },
  {
    slug: 'banking',
    title: 'Basic Banking System',
    kind: 'Internship project, The Sparks Foundation',
    year: '2021',
    summary: 'A web app to view customers, transfer virtual money between them and keep a full history of every transfer.',
    detail: [],
    stack: ['HTML', 'CSS', 'JavaScript'],
    art: 'bank',
    link: { label: 'View code', href: 'https://github.com/Aayushi210/basic-banking-system' },
  },
]


export const certifications = [
  { code: 'PL-200', name: 'Power Platform Functional Consultant', issuer: 'Microsoft' },
  { code: 'PL-400', name: 'Power Platform Developer', issuer: 'Microsoft' },
  { code: 'PL-600', name: 'Power Platform Solution Architect', issuer: 'Microsoft' },
  { code: 'AZ-204', name: 'Azure Developer Associate', issuer: 'Microsoft' },
]

export const proof = {
  problems: '500+',
  problemsLabel: 'problems solved on CodeChef, with daily practice in trees, graphs and dynamic programming',
}

export const tools = [
  'C#',
  '.NET',
  'ASP.NET Core',
  'Azure',
  'Power Apps',
  'Power Automate',
  'Copilot Studio',
  'Dynamics 365',
  'React',
  'TypeScript',
  'SQL',
  'REST APIs',
  'Ollama',
  'Git',
]
