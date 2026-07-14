/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Skill {
  name: string;
  iconName: string; // references lucide-react icons
  category: 'programming' | 'ai_ml' | 'web' | 'database' | 'tools';
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  category: 'ml' | 'analysis' | 'fullstack';
  codeUrl?: string;
  demoUrl?: string;
  metrics?: { label: string; value: string }[];
  highlights?: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  period: string;
  description: string;
  details?: string[];
}

export interface Language {
  name: string;
  level: string;
  percentage: number;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
