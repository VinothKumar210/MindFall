import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Question } from "../../shared/schema.js";

// Note that the newest Gemini model series is "gemini-2.0-flash-exp" 
// Updated from the outdated "gemini-1.5-flash" which was causing 404 errors
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function generateQuestions(
  text: string,
  gameMode: "option" | "typing"
): Promise<Question[]> {
  const systemPrompt = gameMode === "option" 
    ? `You are an expert educational quiz generator. Generate exactly 15 multiple-choice questions from the provided text.
Each question must have 4 options (A, B, C, D) and one correct answer.
Focus on key facts, concepts, and important details.
Keep questions clear and concise.
Respond with valid JSON in this exact format:
{
  "questions": [
    {
      "id": 1,
      "question": "Question text here?",
      "options": ["A. First option", "B. Second option", "C. Third option", "D. Fourth option"],
      "answer": "A",
      "explanation": "Brief explanation of why this is correct"
    }
  ]
}`
    : `You are an expert educational quiz generator. Generate exactly 15 short-answer questions from the provided text.
Each question should have a concise answer (1-5 words typically).
Focus on key facts, concepts, and important details.
Keep questions clear and direct.
Respond with valid JSON in this exact format:
{
  "questions": [
    {
      "id": 1,
      "question": "Question text here?",
      "options": [],
      "answer": "Correct answer here",
      "explanation": "Brief explanation of the answer"
    }
  ]
}`;

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash-exp",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const prompt = `${systemPrompt}\n\nGenerate questions from this text:\n\n${text}`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const content = response.text();

    if (!content) {
      throw new Error("No content received from Gemini");
    }

    const parsed = JSON.parse(content);
    const questions = Array.isArray(parsed) ? parsed : parsed.questions;
    
    if (!questions || !Array.isArray(questions)) {
      throw new Error("Invalid response format from Gemini");
    }

    return questions.map((q, index) => ({
      id: index + 1,
      question: q.question,
      options: q.options || [],
      answer: q.answer,
      explanation: q.explanation || "",
    }));
  } catch (error) {
    console.error("Error generating questions:", error);
    throw new Error(`Failed to generate questions: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function validateSemanticAnswer(
  userAnswer: string,
  correctAnswer: string,
  question: string
): Promise<boolean> {
  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash-exp",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const prompt = `You are an answer validation expert. Compare the user's answer with the correct answer for semantic similarity.
Consider the answer correct if it conveys the same meaning, even with different wording.
Be lenient with minor spelling mistakes or alternative phrasings.
Respond with valid JSON: { "correct": true } or { "correct": false }

Question: ${question}
Correct Answer: ${correctAnswer}
User's Answer: ${userAnswer}

Is the user's answer semantically correct?`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const content = response.text();

    if (!content) {
      return false;
    }

    const parsedResult = JSON.parse(content);
    return parsedResult.correct === true;
  } catch (error) {
    console.error("Error validating answer:", error);
    return userAnswer.toLowerCase().trim() === correctAnswer.toLowerCase().trim();
  }
}
