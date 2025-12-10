import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src', 'db', 'data.json');
const LOCK_PATH = path.join(process.cwd(), 'src', 'db', 'data.json.lock');

const INITIAL_DB = {
  users: [
    {
      id: "user-1",
      name: "Demo User",
      email: "demo@example.com",
      role: "student",
      level: 1,
      xp: 0
    }
  ],
  posts: [
    {
      _id: "post-1",
      authorId: "user-1",
      authorName: "Demo User",
      content: "Welcome to the Gamified Learning Platform! This post is stored in the local file database.",
      upvotes: [],
      downvotes: [],
      replies: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      subjectTag: "Welcome"
    }
  ],
  subjects: [
    { id: "math", name: "Mathematics" },
    { id: "science", name: "Science" },
    { id: "history", name: "History" }
  ],
  chapters: [
    { id: "ch-1", subjectId: "science", title: "Photosynthesis", order: 1 },
    { id: "ch-2", subjectId: "math", title: "Algebra Basics", order: 1 }
  ],
  missions: [
    {
      id: "m-1",
      chapterId: "ch-1",
      title: "Introduction to Photosynthesis",
      description: "Learn how plants make their own food.",
      lessonContent: "Photosynthesis is the process used by plants, algae and certain bacteria to harness energy from sunlight and turn it into chemical energy.",
      quizQuestions: [
        {
          question: "What do plants need for photosynthesis?",
          options: ["Sunlight, Water, CO2", "Sugar, Spice, Everything Nice", "Moonlight, Soil, Oxygen"],
          answerIndex: 0
        }
      ],
      gameIdea: {
        title: "Leaf Lab",
        materials: ["Leaf", "Water", "Glass"],
        steps: ["Put leaf in water", "Watch bubbles form"]
      }
    }
  ],
  sessions: {}
};

// Initialize DB file if it doesn't exist
if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DB, null, 2));
}

// File locking mechanism
const acquireLock = (timeout = 5000): boolean => {
  const startTime = Date.now();
  while (fs.existsSync(LOCK_PATH)) {
    if (Date.now() - startTime > timeout) {
      console.warn('Lock timeout - proceeding without lock');
      break;
    }
    // Simple spin-lock with small delay
    const now = Date.now();
    while (Date.now() - now < 10) {
      // Busy wait for 10ms
    }
  }
  try {
    fs.writeFileSync(LOCK_PATH, Date.now().toString());
    return true;
  } catch {
    return false;
  }
};

const releaseLock = (): void => {
  try {
    if (fs.existsSync(LOCK_PATH)) {
      fs.unlinkSync(LOCK_PATH);
    }
  } catch (error) {
    console.error('Error releasing lock:', error);
  }
};

export class DB {
  static read() {
    acquireLock();
    try {
      if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DB, null, 2));
      }
      const data = fs.readFileSync(DB_PATH, 'utf-8');
      const json = JSON.parse(data);
      
      // Ensure all collections exist
      if (!json.subjects) json.subjects = INITIAL_DB.subjects;
      if (!json.chapters) json.chapters = INITIAL_DB.chapters;
      if (!json.missions) json.missions = INITIAL_DB.missions;
      if (!json.users) json.users = INITIAL_DB.users;
      if (!json.posts) json.posts = INITIAL_DB.posts;
      
      return json;
    } catch (error) {
      console.error("Error reading DB:", error);
      return INITIAL_DB;
    } finally {
      releaseLock();
    }
  }

  static write(data: any) {
    acquireLock();
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error("Error writing DB:", error);
    } finally {
      releaseLock();
    }
  }
}
