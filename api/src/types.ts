// Backend User type
export interface User {
  id: string;
  uid?: string;
  email: string;
  name: string;
  displayName?: string;
  photoURL?: string;
  role: "student" | "teacher" | "admin";
  level: number;
  xp: number;
  grade?: number;
  createdAt: string;
}

// Community Post type
export interface Post {
  _id: string;
  authorId: string;
  authorName: string;
  displayName?: string;
  photoURL?: string;
  content: string;
  attachmentUrl?: string;
  attachmentType?: string;
  attachmentPublicId?: string;
  subjectTag?: string;
  upvotes: string[];
  downvotes: string[];
  replies: Reply[];
  createdAt: string;
  updatedAt: string;
}

// Reply type
export interface Reply {
  _id: string;
  authorId: string;
  authorName: string;
  displayName?: string;
  photoURL?: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

// Chapter type
export interface Chapter {
  id: string;
  subjectId: string;
  title: string;
  description?: string;
  order: number;
}

// Subject type
export interface Subject {
  id: string;
  name: string;
  description?: string;
  icon?: string;
}

// Mission type
export interface Mission {
  id: string;
  chapterId: string;
  title: string;
  description?: string;
  type: "lesson_quiz" | "game" | "project";
  lessonContent?: string;
  quizQuestions?: QuizQuestion[];
  gameIdea?: {
    title: string;
    materials: string[];
    steps: string[];
  };
  createdAt: string;
}

// Quiz Question type
export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
}

// Game Result type for tracking performance
export interface GameResult {
  userId: string;
  gameName: string;
  score: number;
  accuracy: number; // 0-100
  questionsAnswered: number;
  correctAnswers: number;
  maxStreak: number;
  timeLeft?: number;
  totalTime?: number;
  xpGained: number;
  createdAt: string;
}

// Course Progress type for tracking study
export interface CourseProgress {
  userId: string;
  chapterId: string;
  missionId: string;
  progress: number; // 0-100
  completedAt?: string;
  xpGained: number;
  createdAt: string;
}

// API Response types
export interface ApiResponse<T> {
  message: string;
  data?: T;
  error?: string;
}
