export interface UserProfile {
    id: string;
    name: string;
    email: string;
    college: string;
    branch: string;
    year: string;
    totalXp: number;
    streakDays: number;
    createdAt: Date | null;
}

export interface DashboardStats {
    totalXp: number;
    problemsSolved: number;
    testsCompleted: number;
    streakDays: number;
    level: number;
    xpToNextLevel: number;
    xpProgress: number;
}

export interface CodingProblem {
    id: string;
    title: string;
    difficulty: "Easy" | "Medium" | "Hard";
    category: string;
    description: string;
    examples: { input: string; output: string; explanation?: string }[];
    starterCode: { javascript: string; python: string; java: string };
    resources: { youtube: string; gfg: string; leetcode: string };
    testCases: { input: string; expected: string }[];
}

export interface AptitudeQuestion {
    id: number;
    question: string;
    options: string[];
    correct: number;
    difficulty: "Easy" | "Medium" | "Hard";
    explanation: string;
    category: "quantitative" | "logical" | "verbal";
}

export interface TypingText {
    id: number;
    text: string;
    mode: "words" | "sentences" | "code";
    difficulty: "Easy" | "Medium" | "Hard";
}

export interface Message {
    role: "user" | "assistant";
    content: string;
    timestamp?: number;
}

export interface ResumeData {
    personalInfo: {
        name: string;
        email: string;
        phone: string;
        linkedin: string;
        github: string;
        location: string;
    };
    summary: string;
    education: {
        id: string;
        degree: string;
        institution: string;
        startYear: string;
        endYear: string;
        cgpa: string;
    }[];
    experience: {
        id: string;
        company: string;
        role: string;
        startDate: string;
        endDate: string;
        current: boolean;
        description: string;
    }[];
    projects: {
        id: string;
        name: string;
        techStack: string;
        description: string;
        link: string;
    }[];
    skills: string[];
    certifications: {
        id: string;
        name: string;
        issuer: string;
        date: string;
    }[];
}

export interface CertificateEligibility {
    coding: boolean;
    aptitude: boolean;
    typing: boolean;
    interview: boolean;
    resume: boolean;
    communication: boolean;
}

export interface ActivityDay {
    date: string;
    count: number;
}

export interface LeaderboardUser {
    id: string;
    name: string;
    college: string;
    totalXp: number;
    problemsSolved: number;
    testsCompleted: number;
    certificates: string[];
}

export interface WpmDataPoint {
    time: number;
    wpm: number;
}
