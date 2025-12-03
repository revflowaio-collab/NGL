import React from 'react';
import { Project, User, Job } from './types';

// Icons as SVG components
export const Icons = {
  Home: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
  Users: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
  Briefcase: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  Sparkles: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>,
  Search: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  CheckBadge: () => <svg className="w-4 h-4 text-brand-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>,
};

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Elena Rostova',
    role: 'Senior AI Research Engineer',
    avatar: 'https://picsum.photos/100/100?random=1',
    skills: ['PyTorch', 'LLMs', 'Gemini', 'Computer Vision'],
    bio: 'Ex-DeepMind. Specializing in multimodal model architecture and deployment at scale. Building the future of reasoning.',
    rate: '$250/hr',
    available: true,
    verified: true,
  },
  {
    id: 'u2',
    name: 'David Chen',
    role: 'Full Stack AI Developer',
    avatar: 'https://picsum.photos/100/100?random=2',
    skills: ['React', 'Python', 'LangChain', 'RAG Systems'],
    bio: 'Turning generative models into production-ready web applications. Expert in RAG pipelines.',
    rate: '$150/hr',
    available: false,
    verified: true,
  },
  {
    id: 'u3',
    name: 'Sarah Jenkins',
    role: 'Prompt Engineer & UX',
    avatar: 'https://picsum.photos/100/100?random=3',
    skills: ['Prompt Engineering', 'Midjourney', 'UI/UX', 'Figma'],
    bio: 'Bridging the gap between human intent and machine output. Creating intuitive AI interfaces.',
    rate: '$120/hr',
    available: true,
    verified: false,
  },
    {
    id: 'u4',
    name: 'Marcus Thorne',
    role: 'Machine Learning Ops',
    avatar: 'https://picsum.photos/100/100?random=4',
    skills: ['Kubernetes', 'Docker', 'TensorFlow Serving', 'AWS SageMaker'],
    bio: 'Infrastructure for AI. I make sure your models run fast, cheap, and reliably.',
    rate: '$200/hr',
    available: true,
    verified: true,
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Neuronal Art Generator',
    author: MOCK_USERS[2],
    description: 'A fine-tuned diffusion model capable of generating intricate biological structures with artistic flair. Used Gemini 2.5 Flash for prompt refinement.',
    imageUrl: 'https://picsum.photos/800/600?random=10',
    tags: ['Generative Art', 'Stable Diffusion', 'Python'],
    likes: 1240,
    comments: 85,
    timestamp: '2h ago',
  },
  {
    id: 'p2',
    title: 'Real-time Voice Assistant',
    author: MOCK_USERS[0],
    description: 'Experimenting with the new Gemini Live API for sub-500ms latency voice interactions in browser.',
    imageUrl: 'https://picsum.photos/800/600?random=11',
    tags: ['Voice AI', 'WebRTC', 'React'],
    likes: 890,
    comments: 42,
    timestamp: '5h ago',
  },
  {
    id: 'p3',
    title: 'Legal Document Analyzer',
    author: MOCK_USERS[1],
    description: 'RAG pipeline that ingests 1000s of PDFs and answers questions with citation. Built for a stealth startup.',
    imageUrl: 'https://picsum.photos/800/600?random=12',
    tags: ['RAG', 'LangChain', 'Enterprise'],
    likes: 2300,
    comments: 156,
    timestamp: '1d ago',
  }
];

export const MOCK_JOBS: Job[] = [
  {
    id: 'j1',
    title: 'Lead Generative AI Engineer',
    company: 'Nebula Corp',
    type: 'Full-time',
    budget: '$180k - $240k',
    description: 'We are looking for an expert to lead our core model development team. Must have experience training LLMs from scratch.',
    skillsRequired: ['Python', 'CUDA', 'Transformer Architecture'],
    postedAt: '1d ago',
  },
  {
    id: 'j2',
    title: 'Build a Marketing Copy Bot',
    company: 'Agency X',
    type: 'Freelance',
    budget: '$5k - $10k',
    description: 'Need a developer to wrap GPT-4 or Gemini into a custom interface for our copywriting team. Needs to support brand voice configurations.',
    skillsRequired: ['Next.js', 'OpenAI API', 'Gemini API'],
    postedAt: '3h ago',
  },
  {
    id: 'j3',
    title: 'AI Video Generation Consultant',
    company: 'StreamMedia',
    type: 'Contract',
    budget: '$200/hr',
    description: 'Seeking advice on integrating Veo or Sora into our existing video editor pipeline.',
    skillsRequired: ['Video AI', 'FFmpeg', 'Cloud Architecture'],
    postedAt: 'Just now',
  }
];