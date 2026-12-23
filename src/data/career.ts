export interface Job {
  name: string;
  role: string;
  period: string;
  logo: string;
  /** Extra classes for logos that need a nudge on the white tile. */
  logoClassName?: string;
  website: string;
  story?: string;
  highlights?: string[];
}

export const careerData: Job[] = [
  {
    name: 'xmap.ai',
    role: 'Senior Consultant',
    period: '2023–Present',
    logo: '/images/companies/xmap-ai.png',
    website: 'https://xmap.ai',
  },
  {
    name: 'Mercari',
    role: 'LLM/AI Team',
    period: '2019–Present',
    logo: '/images/companies/mercari.jpg',
    logoClassName: 'scale-[2.2]',
    website: 'https://mercari.co.jp',
    story:
      'On a small team that brought LLMs to the whole company, from a shared access portal to the proxy that handles quotas and budgets. Before that, I built backend microservices, including the one behind the customizable mobile Home screen, and worked on the Android app’s move to Jetpack Compose.',
    highlights: [
      'Company-wide LLM access',
      'Listing text from photos',
      'LLM evaluation',
      'Golang microservices',
    ],
  },
  {
    name: 'Rakuten',
    role: 'Mobile Architect',
    period: '2016–2018',
    logo: '/images/companies/rakuten.png',
    logoClassName: 'scale-125',
    website: 'https://rakuten.co.jp',
    story:
      'Led the architecture team that automated API client generation. Along the way I contributed to the open-source Swagger project, the origin of OpenAPI, the most widely adopted format for describing APIs.',
    highlights: [
      'Generated API clients',
      'Swagger contributor',
      'Kotlin migration',
      'UI and E2E testing',
    ],
  },
  {
    name: 'Sagedom',
    role: 'Android Developer',
    period: '2016',
    logo: '/images/companies/sagedom.png',
    website: 'https://www.linkedin.com/company/sagedom',
    story:
      'Built the TenisPAL app from scratch, with an MVP architecture and end-to-end tests in Robotium.',
    highlights: ['TenisPAL', 'Android', 'Robotium'],
  },
  {
    name: 'Royal Cyber',
    role: 'Mobile Team Lead',
    period: '2015–2016',
    logo: '/images/companies/royalcyber.jpeg',
    website: 'https://royalcyber.com',
    story:
      'Led a team of more than nine people building e-commerce apps with augmented reality and secure payments, integrated with legacy enterprise systems.',
    highlights: ['Augmented reality', 'Secure payments', 'Team leadership'],
  },
  {
    name: 'Erly Stage Studios',
    role: 'Co-Founder & CTO',
    period: '2013–2015',
    logo: '/images/companies/erly-stage-studios.png',
    website: 'https://erlystagestudios.com',
    story:
      'There from day one: setting up the office, hiring the founding team, registering the company in Dubai and pitching to investors at TechCrunch. We raised £50K in pre-seed funding, and I worked as a full-stack engineer throughout.',
    highlights: ['£50K pre-seed', 'Founding team', 'AWS and Node.js'],
  },
  {
    name: 'Freelancer',
    role: 'Freelance Android & Java Developer',
    period: '2011–2013',
    logo: '/images/companies/freelancer.svg',
    website: 'https://www.freelancer.com/u/logicbugg',
    story:
      'Where I started out: 30 projects, mostly Android apps, for independent clients. The work ranged from porting an iPhone app to Android to updating existing apps, fixing bugs and adding licensing. My profile holds a 5.0 rating across 30 reviews, with every job completed, on time and on budget.',
    highlights: [
      '5.0 from 30 reviews',
      '100% on time and on budget',
      'iPhone to Android port',
      'Java',
    ],
  },
  {
    name: '10Pearls',
    role: 'Software Engineer',
    period: '2012',
    logo: '/images/companies/10pearls.svg',
    logoClassName: 'invert',
    website: 'https://10pearls.com',
    story:
      'Worked on the Nexercise Android app, later rebranded as Sworkit Health. It was my introduction to agile teamwork and unit testing.',
    highlights: ['Android', 'Unit testing'],
  },
  {
    name: 'Wavetec',
    role: 'System Engineer',
    period: '2012',
    logo: '/images/companies/wavetec.png',
    website: 'https://wavetec.com',
    story:
      'Researched and developed an art gallery project on a tight timeline, which opened the door to hardware integration on small systems like Raspberry Pi and Android boards.',
    highlights: ['Hardware integration', 'Raspberry Pi'],
  },
];
