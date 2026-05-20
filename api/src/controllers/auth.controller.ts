import type { Request, Response } from 'express';
import { DB } from '../db/index.js';
import type { User } from '../types.js';
import { verifyRecaptchaToken } from '../utils/recaptcha.js';

// Validation helper
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const signup = async (req: Request, res: Response) => {
  const { uid, email, displayName, photoURL, recaptchaToken } = req.body;

  if (recaptchaToken) {
    const isValidRecaptcha = await verifyRecaptchaToken(recaptchaToken, "signup");
    if (!isValidRecaptcha) {
      return res.status(403).json({ message: "reCAPTCHA verification failed" });
    }
  }
  
  // Validation
  if (!uid || !email) {
    return res.status(400).json({ message: "uid and email are required" });
  }
  
  if (!validateEmail(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }
  
  const db = DB.read();
  
  const existingUser = db.users.find((u: any) => u.id === uid || u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const newUser: User = {
    id: uid,
    email,
    name: displayName || email.split('@')[0],
    displayName,
    photoURL,
    role: "student",
    level: 1,
    xp: 0,
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  DB.write(db);

  res.status(201).json({ message: "User created", data: newUser });
};

export const signin = async (req: Request, res: Response) => {
  const { uid, email, recaptchaToken } = req.body;

  if (recaptchaToken) {
    const isValidRecaptcha = await verifyRecaptchaToken(recaptchaToken, "signin");
    if (!isValidRecaptcha) {
      return res.status(403).json({ message: "reCAPTCHA verification failed" });
    }
  }
  
  // Validation
  if (!uid || !email) {
    return res.status(400).json({ message: "uid and email are required" });
  }
  
  const db = DB.read();
  
  let user = db.users.find((u: any) => u.id === uid || u.email === email);
  
  if (!user && uid && email) {
    // Lazy creation if user authenticated via Firebase but not in our DB
    user = {
      id: uid,
      email,
      name: email.split('@')[0],
      role: "student",
      level: 1,
      xp: 0,
      grade: undefined,
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
    DB.write(db);
  }

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "Signed in", data: user });
};

export const getSession = (req: Request, res: Response) => {
  const uid = req.headers['x-user-id'] as string;
  
  if (!uid) {
    return res.json({ message: { isAuthenticated: false } });
  }
  
  const db = DB.read();
  const user = db.users.find((u: any) => u.id === uid);
  
  if (user) {
    return res.json({ message: { isAuthenticated: true, user } });
  }

  res.json({ message: { isAuthenticated: false } });
};

export const logout = (req: Request, res: Response) => {
  res.json({ message: "Logged out" });
};

// New onboarding endpoint
export const onboarding = (req: Request, res: Response) => {
  const uid = req.headers['x-user-id'] as string;
  const { grade } = req.body;
  
  // Validation
  if (!uid) {
    return res.status(401).json({ message: "User not authenticated" });
  }
  
  if (grade === undefined || grade === null || typeof grade !== 'number') {
    return res.status(400).json({ message: "grade is required and must be a number" });
  }
  
  if (grade < 1 || grade > 12) {
    return res.status(400).json({ message: "grade must be between 1 and 12" });
  }
  
  const db = DB.read();
  const user = db.users.find((u: any) => u.id === uid);
  
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  
  // Update user with grade
  user.grade = grade;
  DB.write(db);
  
  res.json({ message: "Onboarding completed", data: user });
};
