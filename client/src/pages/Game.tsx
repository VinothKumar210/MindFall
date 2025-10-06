import { useState, useEffect, useCallback } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Zap, Trophy, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { GameSession } from "@shared/schema";

interface Question {
  id: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  y: number;
  speed: number;
}

const Game = () => {
  const [, setLocation] = useLocation();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);

  // Get sessionId from URL query parameters
  const urlParams = new URLSearchParams(window.location.search);
  const sessionId = urlParams.get("session");

  // Fetch game session from API
  const { data: session, isLoading, isError } = useQuery<GameSession>({
    queryKey: [`/api/session/${sessionId}`],
    enabled: !!sessionId,
  });

  // Demo questions for testing (fallback)
  const demoQuestions = [
    {
      id: 1,
      question: "What is the powerhouse of the cell?",
      options: ["A. Nucleus", "B. Mitochondria", "C. Ribosome", "D. Golgi"],
      answer: "B",
      explanation: "Mitochondria generate ATP, the cell's energy currency.",
      y: 0,
      speed: 0.5,
    },
    {
      id: 2,
      question: "Who discovered gravity?",
      options: ["A. Newton", "B. Einstein", "C. Galileo", "D. Tesla"],
      answer: "A",
      explanation: "Isaac Newton discovered gravity when observing a falling apple.",
      y: -150,
      speed: 0.5,
    },
    {
      id: 3,
      question: "What gas do plants release?",
      options: ["A. Oxygen", "B. CO2", "C. Nitrogen", "D. Hydrogen"],
      answer: "A",
      explanation: "Plants release oxygen during photosynthesis.",
      y: -300,
      speed: 0.5,
    },
  ];

  useEffect(() => {
    if (session?.questions) {
      // Transform API questions to include game properties
      const transformedQuestions: Question[] = session.questions.map((q, index) => ({
        id: q.id,
        question: q.question,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
        y: index * -150,
        speed: 0.5,
      }));
      setQuestions(transformedQuestions);
    } else if ((!sessionId || isError) && !isLoading) {
      // Use demo questions if no sessionId or if session fetch failed
      setQuestions(demoQuestions);
    }
  }, [session, sessionId, isLoading, isError]);

  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setQuestions((prev) =>
        prev.map((q) => {
          if (answeredQuestions.includes(q.id)) return q;
          
          const newY = q.y + q.speed;
          
          // Check if question reached bottom
          if (newY > window.innerHeight - 200) {
            setLives((l) => {
              const newLives = l - 1;
              if (newLives <= 0) {
                setGameOver(true);
              }
              return newLives;
            });
            setCombo(0);
            return { ...q, y: -150, speed: q.speed + 0.05 };
          }
          
          return { ...q, y: newY };
        })
      );
    }, 16);

    return () => clearInterval(interval);
  }, [gameOver, answeredQuestions]);

  const handleAnswer = useCallback(() => {
    if (!userInput.trim()) return;

    const parts = userInput.trim().split(" ");
    if (parts.length < 2) return;

    const serial = parseInt(parts[0]);
    const answer = parts.slice(1).join(" ").toUpperCase();

    const question = questions.find((q) => q.id === serial);
    if (!question || answeredQuestions.includes(serial)) return;

    const isCorrect = answer === question.answer;

    if (isCorrect) {
      const comboBonus = combo * 5;
      setScore((s) => s + 10 + comboBonus);
      setCombo((c) => c + 1);
      setAnsweredQuestions((prev) => [...prev, serial]);
    } else {
      setLives((l) => {
        const newLives = l - 1;
        if (newLives <= 0) {
          setGameOver(true);
        }
        return newLives;
      });
      setCombo(0);
    }

    setUserInput("");
  }, [userInput, questions, combo, answeredQuestions]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAnswer();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <Loader2 className="w-16 h-16 animate-spin text-primary mx-auto" />
          <h2 className="text-2xl font-bold gradient-text">Loading Questions...</h2>
          <p className="text-muted-foreground">Preparing your game</p>
        </div>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-2xl w-full text-center space-y-6">
          <h1 className="text-6xl font-bold gradient-text text-glow">GAME OVER</h1>
          <div className="bg-card border-2 border-primary rounded-xl p-8 glow-primary">
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3">
                <Trophy className="w-12 h-12 text-accent" />
                <div>
                  <p className="text-muted-foreground">Final Score</p>
                  <p className="text-5xl font-bold text-primary">{score}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div>
                  <p className="text-muted-foreground">Best Combo</p>
                  <p className="text-3xl font-bold text-secondary">{combo}x</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Accuracy</p>
                  <p className="text-3xl font-bold text-accent">
                    {Math.round((answeredQuestions.length / questions.length) * 100)}%
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-4 justify-center">
            <Button variant="hero" size="lg" onClick={() => window.location.reload()}>
              Play Again
            </Button>
            <Button variant="neon" size="lg" onClick={() => setLocation("/")} data-testid="button-main-menu">
              Main Menu
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top HUD */}
      <div className="bg-card border-b-2 border-primary p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-8 h-8 ${
                    i < lives ? "fill-destructive text-destructive" : "text-muted"
                  }`}
                />
              ))}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">SCORE</p>
              <p className="text-2xl font-bold text-primary">{score}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">COMBO</p>
              <p className="text-2xl font-bold text-accent">{combo}x</p>
            </div>
          </div>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-1 relative overflow-hidden bg-gradient-to-b from-background to-card">
        {questions.map((q) => (
          <div
            key={q.id}
            className={`absolute left-1/2 -translate-x-1/2 w-full max-w-2xl transition-opacity ${
              answeredQuestions.includes(q.id) ? "opacity-30" : ""
            }`}
            style={{ top: `${q.y}px` }}
          >
            <div className="bg-card border-2 border-primary rounded-lg p-6 mx-4 glow-primary">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-primary-foreground">
                  {q.id}
                </div>
                <div className="flex-1">
                  <p className="text-lg font-semibold mb-3">{q.question}</p>
                  {q.options && (
                    <div className="grid grid-cols-2 gap-2">
                      {q.options.map((opt, idx) => (
                        <div
                          key={idx}
                          className="text-sm text-muted-foreground bg-muted/50 rounded px-3 py-2"
                        >
                          {opt}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-card border-t-2 border-primary p-6">
        <div className="max-w-3xl mx-auto space-y-2">
          <p className="text-sm text-muted-foreground text-center">
            Type: <span className="text-accent font-bold">[Serial] [Answer]</span> then press Enter
          </p>
          <div className="flex gap-3">
            <Input
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., 1 B"
              className="flex-1 h-14 text-lg border-2 border-primary bg-background glow-primary"
              autoFocus
            />
            <Button variant="game" size="lg" onClick={handleAnswer} data-testid="button-submit-answer">
              Submit
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game;
