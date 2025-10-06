import { z } from "zod";

// Question schema
export const questionSchema = z.object({
  id: z.number(),
  question: z.string(),
  options: z.array(z.string()),
  answer: z.string(),
  explanation: z.string(),
});

export const insertQuestionSchema = questionSchema.omit({ id: true });
export type Question = z.infer<typeof questionSchema>;
export type InsertQuestion = z.infer<typeof insertQuestionSchema>;

// Game session schema
export const gameSessionSchema = z.object({
  id: z.string(),
  textInput: z.string(),
  questions: z.array(questionSchema),
  gameMode: z.enum(["option", "typing"]),
  score: z.number().default(0),
  lives: z.number().default(3),
  combo: z.number().default(0),
  maxCombo: z.number().default(0),
  xp: z.number().default(0),
  coins: z.number().default(0),
  answeredCount: z.number().default(0),
  correctCount: z.number().default(0),
  createdAt: z.date(),
});

export const insertGameSessionSchema = gameSessionSchema.omit({ 
  id: true, 
  createdAt: true,
  score: true,
  lives: true,
  combo: true,
  maxCombo: true,
  xp: true,
  coins: true,
  answeredCount: true,
  correctCount: true,
}).extend({
  textInput: z.string().min(50, "Text must be at least 50 characters"),
  gameMode: z.enum(["option", "typing"]),
});

export type GameSession = z.infer<typeof gameSessionSchema>;
export type InsertGameSession = z.infer<typeof insertGameSessionSchema>;

// Answer validation request
export const validateAnswerSchema = z.object({
  sessionId: z.string(),
  questionId: z.number(),
  userAnswer: z.string(),
  gameMode: z.enum(["option", "typing"]),
});

export type ValidateAnswer = z.infer<typeof validateAnswerSchema>;

// Answer validation response
export const answerResultSchema = z.object({
  correct: z.boolean(),
  score: z.number(),
  streak: z.number(),
  xp: z.number(),
  coins: z.number(),
  correctAnswer: z.string().optional(),
  explanation: z.string().optional(),
});

export type AnswerResult = z.infer<typeof answerResultSchema>;

// Question generation request
export const generateQuestionsSchema = z.object({
  text: z.string().min(50, "Text must be at least 50 characters"),
  gameMode: z.enum(["option", "typing"]),
});

export type GenerateQuestions = z.infer<typeof generateQuestionsSchema>;
