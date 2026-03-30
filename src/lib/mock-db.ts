export type ProjectStatus = 'dormant' | 'active' | 'completed' | 'abandoned';

export interface Project {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  githubRepoUrl: string;
  liveUrl: string;
  tags: string[];
  createdAt: string;
}

export interface Tenant {
  id: string;
  name: string;
  githubUsername: string;
}

export const MOCK_TENANTS: Tenant[] = [
  { id: 't1', name: 'Personal Profile', githubUsername: 'tshiamo-dev' },
  { id: 't2', name: 'Work / Corporate', githubUsername: 'acme-corp-t' },
  { id: 't3', name: 'Experimental Lab', githubUsername: 't-labs' },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    tenantId: 't1',
    name: 'SaaS Builder Kit',
    description: 'A robust starter kit for building SaaS applications with Next.js and Prisma.',
    status: 'dormant',
    progress: 45,
    githubRepoUrl: 'https://github.com/tshiamo-dev/saas-builder',
    liveUrl: 'https://saas-builder.example.com',
    tags: ['Next.js', 'TypeScript', 'Prisma'],
    createdAt: '2023-11-15T10:00:00Z',
  },
  {
    id: 'p2',
    tenantId: 't1',
    name: 'Crypto Dashboard',
    description: 'Real-time cryptocurrency tracking dashboard with predictive analysis.',
    status: 'abandoned',
    progress: 20,
    githubRepoUrl: 'https://github.com/tshiamo-dev/crypto-dash',
    liveUrl: '',
    tags: ['React', 'D3.js', 'Solidity'],
    createdAt: '2023-05-20T14:30:00Z',
  },
  {
    id: 'p3',
    tenantId: 't2',
    name: 'Internal Asset Manager',
    description: 'Corporate tool to track hardware and software licenses across departments.',
    status: 'active',
    progress: 85,
    githubRepoUrl: 'https://github.com/acme-corp-t/asset-manager',
    liveUrl: 'https://assets.internal.acme.com',
    tags: ['Node.js', 'PostgreSQL', 'Auth0'],
    createdAt: '2024-01-10T09:00:00Z',
  },
  {
    id: 'p4',
    tenantId: 't3',
    name: 'GenAI Recipe Generator',
    description: 'Experimenting with LLMs to generate recipes based on photos of leftovers.',
    status: 'dormant',
    progress: 10,
    githubRepoUrl: 'https://github.com/t-labs/chef-vision',
    liveUrl: '',
    tags: ['Python', 'OpenAI', 'Next.js'],
    createdAt: '2024-02-15T22:15:00Z',
  },
];
