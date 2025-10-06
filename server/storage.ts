import type { GameSession, InsertGameSession, Question } from "../shared/schema.js";

export interface IStorage {
  createGameSession(session: InsertGameSession & { questions: Question[] }): Promise<GameSession>;
  getGameSession(id: string): Promise<GameSession | null>;
  updateGameSession(id: string, updates: Partial<GameSession>): Promise<GameSession | null>;
  deleteGameSession(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private sessions: Map<string, GameSession> = new Map();
  private idCounter = 0;

  async createGameSession(session: InsertGameSession & { questions: Question[] }): Promise<GameSession> {
    const id = `session_${++this.idCounter}_${Date.now()}`;
    const gameSession: GameSession = {
      id,
      textInput: session.textInput,
      questions: session.questions,
      gameMode: session.gameMode,
      score: 0,
      lives: 3,
      combo: 0,
      maxCombo: 0,
      xp: 0,
      coins: 0,
      answeredCount: 0,
      correctCount: 0,
      createdAt: new Date(),
    };
    
    this.sessions.set(id, gameSession);
    return gameSession;
  }

  async getGameSession(id: string): Promise<GameSession | null> {
    return this.sessions.get(id) || null;
  }

  async updateGameSession(id: string, updates: Partial<GameSession>): Promise<GameSession | null> {
    const session = this.sessions.get(id);
    if (!session) return null;

    const updated = { ...session, ...updates };
    this.sessions.set(id, updated);
    return updated;
  }

  async deleteGameSession(id: string): Promise<boolean> {
    return this.sessions.delete(id);
  }
}

export const storage = new MemStorage();
