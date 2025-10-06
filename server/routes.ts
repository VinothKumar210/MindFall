import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage.js";
import { generateQuestions, validateSemanticAnswer } from "./services/openai.js";
import { 
  generateQuestionsSchema, 
  validateAnswerSchema,
  type GameSession 
} from "../shared/schema.js";

export function registerRoutes(app: Express): Server {
  
  // Generate questions from text and create game session
  app.post("/api/generate-questions", async (req, res) => {
    try {
      const validated = generateQuestionsSchema.parse(req.body);
      
      const questions = await generateQuestions(validated.text, validated.gameMode);
      
      const session = await storage.createGameSession({
        textInput: validated.text,
        gameMode: validated.gameMode,
        questions,
      });
      
      res.json({ 
        sessionId: session.id,
        questions: session.questions,
        gameMode: session.gameMode
      });
    } catch (error) {
      console.error("Error generating questions:", error);
      res.status(400).json({ 
        message: error instanceof Error ? error.message : "Failed to generate questions" 
      });
    }
  });

  // Validate answer
  app.post("/api/validate-answer", async (req, res) => {
    try {
      const validated = validateAnswerSchema.parse(req.body);
      
      const session = await storage.getGameSession(validated.sessionId);
      if (!session) {
        return res.status(404).json({ message: "Game session not found" });
      }

      const question = session.questions.find(q => q.id === validated.questionId);
      if (!question) {
        return res.status(404).json({ message: "Question not found" });
      }

      let isCorrect = false;
      
      if (validated.gameMode === "option") {
        isCorrect = validated.userAnswer.toUpperCase() === question.answer.toUpperCase();
      } else {
        isCorrect = await validateSemanticAnswer(
          validated.userAnswer,
          question.answer,
          question.question
        );
      }

      const currentCombo = isCorrect ? session.combo + 1 : 0;
      const comboMultiplier = Math.floor(currentCombo / 3) + 1;
      const baseScore = 10;
      const scoreGain = isCorrect ? baseScore * comboMultiplier : 0;
      const xpGain = isCorrect ? 10 * comboMultiplier : 0;
      const coinsGain = isCorrect ? Math.floor(comboMultiplier / 2) : 0;
      
      const newScore = session.score + scoreGain;
      const newLives = isCorrect ? session.lives : Math.max(0, session.lives - 1);
      const newXp = session.xp + xpGain;
      const newCoins = session.coins + coinsGain;
      const newMaxCombo = Math.max(session.maxCombo, currentCombo);
      const newAnsweredCount = session.answeredCount + 1;
      const newCorrectCount = isCorrect ? session.correctCount + 1 : session.correctCount;

      await storage.updateGameSession(validated.sessionId, {
        score: newScore,
        lives: newLives,
        combo: currentCombo,
        maxCombo: newMaxCombo,
        xp: newXp,
        coins: newCoins,
        answeredCount: newAnsweredCount,
        correctCount: newCorrectCount,
      });

      res.json({
        correct: isCorrect,
        score: scoreGain,
        streak: currentCombo,
        xp: xpGain,
        coins: coinsGain,
        correctAnswer: !isCorrect ? question.answer : undefined,
        explanation: !isCorrect ? question.explanation : undefined,
      });
    } catch (error) {
      console.error("Error validating answer:", error);
      res.status(400).json({ 
        message: error instanceof Error ? error.message : "Failed to validate answer" 
      });
    }
  });

  // Get game session
  app.get("/api/session/:id", async (req, res) => {
    try {
      const session = await storage.getGameSession(req.params.id);
      if (!session) {
        return res.status(404).json({ message: "Game session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to get session" 
      });
    }
  });

  // End game session and get review
  app.post("/api/end-game/:id", async (req, res) => {
    try {
      const session = await storage.getGameSession(req.params.id);
      if (!session) {
        return res.status(404).json({ message: "Game session not found" });
      }

      const totalQuestions = session.questions.length;
      const answeredQuestions = session.answeredCount;
      const accuracy = answeredQuestions > 0 ? (session.correctCount / answeredQuestions) * 100 : 0;

      res.json({
        finalScore: session.score,
        totalXp: session.xp,
        totalCoins: session.coins,
        maxCombo: session.maxCombo,
        accuracy: Math.round(accuracy),
        questionsAnswered: answeredQuestions,
        totalQuestions,
      });
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to end game" 
      });
    }
  });

  return createServer(app);
}
