export interface Student {
  id: string;
  name: string;
  email: string;
  targetRole?: string;
  targetCompany?: string;
  resumeParsed?: boolean;
  resumeFileName?: string;
  mockScore?: number;
  skillsAnalyzed?: string[];
  skillGaps?: SkillGap[];
  matchScore?: number;
}

export interface SkillGap {
  skill: string;
  status: 'proficient' | 'improving' | 'missing';
  description: string;
  actionItem: string;
}

export interface Resource {
  title: string;
  url: string;
  type?: string;
}

export interface CompanySkill {
  id: string;
  companyId: string;
  skillName: string;
  category?: string;
  description: string;
  importanceLevel: 'High' | 'Medium' | 'Low';
  learningResources: Resource[];
  practiceResources: Resource[];
  estimatedHours: number;
}

export interface Company {
  id: string;
  name: string;
  logo: string; // Lucide icon name description
  difficulty: 'Easy' | 'Medium' | 'Hard';
  industry: string;
  description: string;
  techKeywords: string[];
  stages: string[];
  interviewTips: string[];
  typicalQuestions: { id: string; question: string; category: string; hint: string }[];
}

export interface InterviewSession {
  id: string;
  companyId: string;
  role: string;
  status: 'active' | 'completed';
  questions: {
    question: string;
    category: string;
    userAnswer?: string;
    feedback?: string;
    score?: number;
  }[];
  currentQuestionIndex: number;
}

export interface AdminStats {
  totalStudents: number;
  totalInterviews: number;
  averageMatchScore: number;
  activeCompaniesCount: number;
}
