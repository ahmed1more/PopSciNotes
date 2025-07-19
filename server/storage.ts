import { users, videos, notes, type User, type Video, type Note, type InsertUser } from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Video operations
  getVideosByUserId(userId: number): Promise<Video[]>;
  getVideo(id: number): Promise<Video | undefined>;
  createVideo(video: Omit<Video, 'id' | 'createdAt'>): Promise<Video>;
  
  // Note operations
  getNotesByUserId(userId: number): Promise<Note[]>;
  getNotesByVideoId(videoId: number): Promise<Note[]>;
  getNote(id: number): Promise<Note | undefined>;
  createNote(note: Omit<Note, 'id' | 'createdAt'>): Promise<Note>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private videos: Map<number, Video>;
  private notes: Map<number, Note>;
  private currentUserId: number;
  private currentVideoId: number;
  private currentNoteId: number;

  constructor() {
    this.users = new Map();
    this.videos = new Map();
    this.notes = new Map();
    this.currentUserId = 1;
    this.currentVideoId = 1;
    this.currentNoteId = 1;

    // Add some mock data
    this.seedData();
  }

  private seedData() {
    // Mock user
    const user: User = {
      id: 1,
      username: "alexjohnson",
      email: "alex.johnson@email.com",
      password: "hashedpassword",
      fullName: "Alex Johnson",
      createdAt: new Date(),
    };
    this.users.set(user.id, user);
    this.currentUserId = 2;
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = {
      ...insertUser,
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Video operations
  async getVideosByUserId(userId: number): Promise<Video[]> {
    return Array.from(this.videos.values()).filter(video => video.userId === userId);
  }

  async getVideo(id: number): Promise<Video | undefined> {
    return this.videos.get(id);
  }

  async createVideo(videoData: Omit<Video, 'id' | 'createdAt'>): Promise<Video> {
    const id = this.currentVideoId++;
    const video: Video = {
      ...videoData,
      id,
      createdAt: new Date(),
    };
    this.videos.set(id, video);
    return video;
  }

  // Note operations
  async getNotesByUserId(userId: number): Promise<Note[]> {
    return Array.from(this.notes.values()).filter(note => note.userId === userId);
  }

  async getNotesByVideoId(videoId: number): Promise<Note[]> {
    return Array.from(this.notes.values()).filter(note => note.videoId === videoId);
  }

  async getNote(id: number): Promise<Note | undefined> {
    return this.notes.get(id);
  }

  async createNote(noteData: Omit<Note, 'id' | 'createdAt'>): Promise<Note> {
    const id = this.currentNoteId++;
    const note: Note = {
      ...noteData,
      id,
      createdAt: new Date(),
    };
    this.notes.set(id, note);
    return note;
  }
}

export const storage = new MemStorage();
