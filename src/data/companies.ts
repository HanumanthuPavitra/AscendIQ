import { Company } from '../types';

export const COMPANIES_DATA: Company[] = [
  {
    id: 'google',
    name: 'Google',
    logo: 'Search',
    difficulty: 'Hard',
    industry: 'Search & Cloud',
    description: 'A global technology leader focusing on search engine technology, online advertising, cloud computing, and artificial intelligence.',
    techKeywords: ['Algorithms', 'System Design', 'C++', 'Python', 'Go', 'Scalability'],
    stages: ['Resume Screening', 'Technical Phone Screen (1-2 rounds)', 'Onsite Interviews (3 coding, 1 system design, 1 Googleyness & Goole Leadership)'],
    interviewTips: [
      'Focus deeply on algorithm efficiency: know time and space complexities inside out.',
      'Always talk out loud while solving questions. Explain your core approach before writing any single line.',
      'Googleyness focuses on collaboration, ambiguity navigation, and taking intellectual ownership.'
    ],
    typicalQuestions: [
      {
        id: 'g1',
        category: 'Algorithms',
        question: 'Given a list of words, find the longest word that can be made of other words in the list.',
        hint: 'Sort the words by length in descending order, then use a Hash Set for recursive validation with memoization.'
      },
      {
        id: 'g2',
        category: 'System Design',
        question: 'Design a highly scalable global rate limiter for Google APIs.',
        hint: 'Discuss Token Bucket or Sliding Window Log algorithms. Use Redis Cluster as a shared, low-latency counter store.'
      },
      {
        id: 'g3',
        category: 'Behavioral',
        question: 'Describe a time you solved a complex technical conflict within your engineering team.',
        hint: 'Apply the STAR technique (Situation, Task, Action, Result). Focus on empathy, objective data, and collaborative alignment.'
      }
    ]
  },
  {
    id: 'meta',
    name: 'Meta',
    logo: 'Share2',
    difficulty: 'Hard',
    industry: 'Social Networking',
    description: 'A technology conglomerate building companion systems like Facebook, Instagram, WhatsApp, and advanced virtual reality platforms.',
    techKeywords: ['Concurrency', 'Product Engineering', 'React', 'GraphQL', 'PHP/Hack', 'System Design'],
    stages: ['Resume Screening', 'Initial Coding Screen', 'Onsite Loop (2 Algorithms, 1 Product Architecture, 1 Behavioral)'],
    interviewTips: [
      'Speed matters. Meta expects you to solve two medium-hard coding questions in 45 minutes.',
      'For product architecture, avoid general scalability answers; speak deeply about clients, APIs, models, and precise trade-offs.',
      'Show that you are deeply outcome-focused and value user impact over theoretical perfection.'
    ],
    typicalQuestions: [
      {
        id: 'm1',
        category: 'Algorithms',
        question: 'Given a binary tree, serialize and deserialize it. Ensure optimal string length.',
        hint: 'Use pre-order traversal. Save null nodes as "#" and separate values using commas.'
      },
      {
        id: 'm2',
        category: 'Product Design',
        question: 'Design Instagram Feed with real-time updates and story carousels.',
        hint: 'Discuss pull-based feed for regular accounts and push-based delivery for high-follower influencers. Talk about client-side caching & lazy loading.'
      }
    ]
  },
  {
    id: 'stripe',
    name: 'Stripe',
    logo: 'CreditCard',
    difficulty: 'Medium',
    industry: 'Financial Technology',
    description: 'A financial service company providing payment processing software and application programming interfaces for websites.',
    techKeywords: ['API Design', 'Practical Coding', 'Ruby', 'TypeScript', 'Node.js', 'Distributed Systems'],
    stages: ['Technical Screen (Web-IDE Coding)', 'Onsite Loop (Integration/Bug Bash, System Design, Behavioral)'],
    interviewTips: [
      'Stripe cares about realistic coding. Treat the screen as a normal day-to-day software project, writing tests, keeping code modular, and designing pretty APIs.',
      'Read instructions with razor sharpness. Bug bash interviews test your debugging capability on an existing larger codebase.',
      'Focus heavily on idempotency and failure recovery mechanisms for payments.'
    ],
    typicalQuestions: [
      {
        id: 's1',
        category: 'Practical Coding',
        question: 'Implement an active subscription billing scheduler that handles prorated discounts and customizable payment periods.',
        hint: 'Break down rates into sub-units (e.g. cents) to avoid float rounding bugs. Ensure complete modular utility classes.'
      },
      {
        id: 's2',
        category: 'Technical Design',
        question: 'Design an idempotent payment API proxy integrating with multiple downstream banks.',
        hint: 'Implement standard unique request headers (Idempotency-Key). Persist keys in persistent databases with conditional writes.'
      }
    ]
  },
  {
    id: 'netflix',
    name: 'Netflix',
    logo: 'Tv',
    difficulty: 'Hard',
    industry: 'Entertainment & Streaming',
    description: 'The world\'s leading streaming entertainment service with millions of paid memberships in over 190 countries.',
    techKeywords: ['Distributed Systems', 'Chaos Engineering', 'Java', 'Scala', 'CDN', 'Microservices'],
    stages: ['Technical Interview', 'Technical System/Scale Interview', 'Full-Day Onsite (Depth Systems, Culture Fit, Director Round)'],
    interviewTips: [
      'Netflix culture (freedom and responsibility) represents 50% of the evaluation criteria. Read their culture memo extensively.',
      'System design rounds will probe deeply into CDN edge architecture, video encoding storage schemas, and circuit breakers.',
      'Prepare to discuss absolute high concurrency, eventual consistency, and how you design around microservices failing gracefully.'
    ],
    typicalQuestions: [
      {
        id: 'n1',
        category: 'System Design',
        question: 'Design an efficient video streaming content delivery network (CDN).',
        hint: 'Use GeoDNS to route users to the closest Open Connect Appliance (OCA). Discuss video transcoding chunking strategies.'
      },
      {
        id: 'n2',
        category: 'Behavioral',
        question: 'Tell me about a time you gave extremely difficult, direct feedback to senior management or a peer.',
        hint: 'Be strictly candid yet Constructive. Explain how this prioritized business growth and established ultimate trust.'
      }
    ]
  }
];
