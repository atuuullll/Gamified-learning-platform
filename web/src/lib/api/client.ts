"use client";
import axios from "axios";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import type { User as FirebaseUser } from "firebase/auth";

export interface User {
  id: string;
  uid?: string;
  name: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: string;
  level: number;
  xp: number;
  grade?: number;
  createdAt: string;
}

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" }
});

async function waitForFirebaseUser(): Promise<FirebaseUser | null> {
  if (auth.currentUser) {
    return auth.currentUser;
  }

  if (typeof auth.authStateReady === "function") {
    await auth.authStateReady();
    return auth.currentUser;
  }

  return new Promise<FirebaseUser | null>((resolve) => {
    const timeoutId = window.setTimeout(() => {
      unsubscribe();
      resolve(auth.currentUser);
    }, 2000);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      window.clearTimeout(timeoutId);
      unsubscribe();
      resolve(user);
    });
  });
}

api.interceptors.request.use(async (config) => {
  const user = await waitForFirebaseUser();
  if (user) {
    config.headers['x-user-id'] = user.uid;
  }
  return config;
});

// --- Authentication ---
export async function getSession() {
  const { data } = await api.get("/api/v1/auth/user/session");
  return data as { message: { isAuthenticated: boolean; user?: User } };
}

export async function signout() {
  await api.post("/api/v1/auth/user/logout");
}

export async function onboardingApi(grade: number) {
  const { data } = await api.post("/api/v1/auth/user/onboarding", { grade });
  return data as { message: string; data: User };
}

// --- Community ---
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

export async function listPosts() {
  const { data } = await api.get("/api/v1/community/posts");
  return data as Post[];
}

export async function createPostApi(payload: {
  authorId: string;
  authorName?: string;
  displayName?: string;
  content: string;
  attachmentUrl?: string;
  attachmentType?: string;
  attachmentPublicId?: string;
  subjectTag?: string;
}) {
  const { data } = await api.post("/api/v1/community/posts", payload);
  return data as { message: string; postId: string };
}

export async function getPostById(postId: string) {
  const { data } = await api.get(`/api/v1/community/posts/${postId}`);
  return data as Post;
}

interface Reply {
  _id: string;
  authorId: string;
  authorName: string;
  displayName?: string;
  photoURL?: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export type { Reply };

export async function upvote(postId: string, userId: string) {
  const { data } = await api.post(`/api/v1/community/posts/${postId}/upvote`, { userId });
  return data as { message: string };
}

export async function downvote(postId: string, userId: string) {
  const { data } = await api.post(`/api/v1/community/posts/${postId}/downvote`, { userId });
  return data as { message: string };
}

export async function listReplies(postId: string) {
  const { data } = await api.get(`/api/v1/community/posts/${postId}/replies`);
  return data as Reply[];
}

export async function addReply(postId: string, payload: { authorId: string; authorName?: string; content: string }) {
  const { data } = await api.post(`/api/v1/community/posts/${postId}/replies`, payload);
  return data as { message: string };
}

export async function getCloudinarySignatureApi() {
  const { data } = await api.get('/api/v1/community/cloudinary/signature');
  return data as { signature: string; timestamp: number };
}

// --- Content ---
interface Subject {
  id: string;
  name: string;
  description?: string;
}

interface Chapter {
  id: string;
  subjectId: string;
  title: string;
  description?: string;
  order: number;
}

interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

interface Mission {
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

export async function getSubjects() {
  const { data } = await api.get("/api/v1/content/subjects");
  return data as Subject[];
}

export async function getUserSubjects() {
  const { data } = await api.get("/api/v1/content/me/subjects");
  return data as Subject[];
}

export async function getAllMissions() {
  const { data } = await api.get("/api/v1/content/missions");
  return data as Mission[];
}

export async function getChapters(subjectId: string) {
  const { data } = await api.get(`/api/v1/content/subjects/${subjectId}/chapters`);
  return data as Chapter[];
}

export async function getMissions(chapterId: string) {
  const { data } = await api.get(`/api/v1/content/chapters/${chapterId}/missions`);
  return data as Mission[];
}

export async function getMissionById(missionId: string) {
  const { data } = await api.get(`/api/v1/content/missions/${missionId}`);
  return data as Mission;
}

export async function generateMissionApi(payload: {
  topic: string;
  gradeLevel: number;
  numQuestions: number;
  subjectId?: string;
  chapterId?: string;
}) {
  const { data } = await api.post("/api/v1/content/generate-mission", payload);
  return data as { message: string; missionId: string; data: Mission };
}

// --- Game Results ---
export interface GameResultPayload {
  gameName: string;
  score: number;
  accuracy: number;
  questionsAnswered: number;
  correctAnswers: number;
  maxStreak: number;
  timeLeft?: number;
  totalTime?: number;
}

export async function submitGameResult(payload: GameResultPayload) {
  const { data } = await api.post("/api/v1/game/results", payload);
  return data as {
    message: string;
    data: {
      xpGained: number;
      leveledUp: boolean;
      newLevel: number;
      totalXP: number;
      user: User;
    };
  };
}

export async function getUserGameStats() {
  const { data } = await api.get("/api/v1/game/stats");
  return data as {
    message: string;
    data: {
      stats: Record<string, any>;
      totalGamesPlayed: number;
      totalXPFromGames: number;
    };
  };
}

export async function getGameLeaderboard(gameName: string) {
  const { data } = await api.get(`/api/v1/game/leaderboard/${gameName}`);
  return data as {
    message: string;
    data: Array<{
      userId: string;
      userName: string;
      bestScore: number;
      totalXP: number;
      plays: number;
      averageAccuracy: number;
    }>;
  };
}
