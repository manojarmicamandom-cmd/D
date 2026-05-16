export type Plan = 'free' | 'pro' | 'enterprise';
export type TechStack = 'flutter' | 'react-native' | 'android-native';
export type ProjectStatus = 'draft' | 'building' | 'completed' | 'failed';
export type Complexity = 'low' | 'medium' | 'high';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  plan: Plan;
  tokens: number;
  createdAt: any;
}

export interface Project {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  techStack: TechStack;
  status: ProjectStatus;
  complexity: Complexity;
  createdAt: any;
  updatedAt: any;
}

export interface AppDefinition {
  name: string;
  techStack: TechStack;
  pages: {
    name: string;
    description: string;
    features: string[];
  }[];
  colorPalette: {
    primary: string;
    secondary: string;
    accent: string;
  };
  complexity: Complexity;
}
