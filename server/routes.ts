import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { loginSchema, signupSchema, addVideoSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Mock authentication - login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Mock password verification (in real app, use proper hashing)
      // For demo purposes, any password works
      
      res.json({
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          fullName: user.fullName,
        },
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Mock authentication - signup
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { username, email, password, fullName } = signupSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ message: "User already exists" });
      }

      const user = await storage.createUser({
        username,
        email,
        password: "hashedpassword", // Mock hash
        fullName,
      });

      res.status(201).json({
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          fullName: user.fullName,
        },
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Process video and generate notes
  app.post("/api/videos/process", async (req, res) => {
    try {
      const { youtubeUrl } = addVideoSchema.parse(req.body);
      const userId = 1; // Mock current user
      
      // Mock video processing
      const video = await storage.createVideo({
        userId,
        title: "Quantum Physics Explained",
        youtubeUrl,
        thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        duration: "15 min",
        channel: "Veritasium",
      });

      // Mock note generation
      const note = await storage.createNote({
        videoId: video.id,
        userId,
        title: "Quantum Physics Explained",
        keyConcepts: [
          {
            title: "Wave-Particle Duality",
            description: "Light and matter exhibit both wave and particle properties depending on the experimental setup",
            color: "blue",
          },
          {
            title: "Quantum Entanglement",
            description: "Particles can become correlated in ways that measuring one instantly affects the other",
            color: "purple",
          },
          {
            title: "Superposition",
            description: "Quantum systems can exist in multiple states simultaneously until measured",
            color: "green",
          },
        ],
        mainPoints: [
          "Classical physics breaks down at the atomic scale - particles don't behave like tiny balls",
          "The double-slit experiment demonstrates wave-particle duality in a clear, observable way",
          "Quantum mechanics is probabilistic, not deterministic - we can only predict probabilities",
          "Modern technology like lasers, MRI machines, and computers rely on quantum principles",
        ],
        keyQuotes: [
          "If you think you understand quantum mechanics, you don't understand quantum mechanics - Richard Feynman",
          "The quantum world is not just strange - it's the foundation of everything we see around us",
        ],
        studyTips: [
          "Focus on understanding concepts rather than memorizing equations",
          "Practice visualizing quantum phenomena through analogies",
          "Connect quantum concepts to everyday technology examples",
        ],
        category: "Physics",
        readTime: "12 min read",
      });

      res.json({ video, note });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input", errors: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get user's videos
  app.get("/api/videos", async (req, res) => {
    try {
      const userId = 1; // Mock current user
      const videos = await storage.getVideosByUserId(userId);
      res.json(videos);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get user's notes
  app.get("/api/notes", async (req, res) => {
    try {
      const userId = 1; // Mock current user
      const notes = await storage.getNotesByUserId(userId);
      res.json(notes);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get specific note
  app.get("/api/notes/:id", async (req, res) => {
    try {
      const noteId = parseInt(req.params.id);
      const note = await storage.getNote(noteId);
      
      if (!note) {
        return res.status(404).json({ message: "Note not found" });
      }
      
      res.json(note);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
