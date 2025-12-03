export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
  skills: string[];
  bio: string;
  rate?: string;
  available: boolean;
  verified: boolean;
}

export interface Project {
  id: string;
  title: string;
  author: User;
  description: string;
  imageUrl: string;
  tags: string[];
  likes: number;
  comments: number;
  timestamp: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  type: 'Contract' | 'Full-time' | 'Freelance';
  budget: string;
  description: string;
  skillsRequired: string[];
  postedAt: string;
}

export enum ViewState {
  FEED = 'FEED',
  TALENT = 'TALENT',
  JOBS = 'JOBS',
  PROFILE = 'PROFILE'
}

export interface NavItem {
  id: ViewState;
  label: string;
  icon: React.ReactNode;
}