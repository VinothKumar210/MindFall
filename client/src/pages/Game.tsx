import { useState, useEffect, useCallback } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Zap, Trophy, Loader2, Droplet } from "lucide-react";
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
  xPosition: number;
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
  const [isWideScreen, setIsWideScreen] = useState(window.innerWidth >= 640);

  // Get sessionId from URL query parameters
  const urlParams = new URLSearchParams(window.location.search);
  const sessionId = urlParams.get("session");

  // Fetch game session from API
  const { data: session, isLoading, isError } = useQuery<GameSession>({
    queryKey: [`/api/session/${sessionId}`],
    enabled: !!sessionId,
  });

  // Helper function to generate random X offset in pixels
  // Returns very small random offset that keeps cards visible even on narrow mobile viewports
  const getRandomXPosition = () => {
    const offsets = [-40, -20, 0, 20, 40];
    return offsets[Math.floor(Math.random() * offsets.length)];
  };

  // Demo questions for testing (fallback)
  const demoQuestions = [
    {
      id: 1,
      question: "What is the powerhouse of the cell?",
      options: ["A. Nucleus", "B. Mitochondria", "C. Ribosome", "D. Golgi"],
      answer: "B",
      explanation: "Mitochondria generate ATP, the cell's energy currency.",
      y: 0,
      speed: 0.2,
      xPosition: getRandomXPosition(),
    },
    {
      id: 2,
      question: "Who discovered gravity?",
      options: ["A. Newton", "B. Einstein", "C. Galileo", "D. Tesla"],
      answer: "A",
      explanation: "Isaac Newton discovered gravity when observing a falling apple.",
      y: -350,
      speed: 0.2,
      xPosition: getRandomXPosition(),
    },
    {
      id: 3,
      question: "What gas do plants release?",
      options: ["A. Oxygen", "B. CO2", "C. Nitrogen", "D. Hydrogen"],
      answer: "A",
      explanation: "Plants release oxygen during photosynthesis.",
      y: -700,
      speed: 0.2,
      xPosition: getRandomXPosition(),
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsWideScreen(window.innerWidth >= 640);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (session?.questions) {
      // Transform API questions to include game properties
      const transformedQuestions: Question[] = session.questions.map((q, index) => ({
        id: q.id,
        question: q.question,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
        y: index * -350,
        speed: 0.2,
        xPosition: getRandomXPosition(),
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
            return { ...q, y: -350, speed: q.speed + 0.02, xPosition: getRandomXPosition() };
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
                  data-testid={`heart-${i}`}
                />
              ))}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">SCORE</p>
              <p className="text-2xl font-bold text-primary" data-testid="text-score">{score}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">COMBO</p>
              <p className="text-2xl font-bold text-accent" data-testid="text-combo">{combo}x</p>
            </div>
          </div>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-1 relative overflow-hidden bg-gradient-to-b from-background via-background/95 to-card">
        {/* Rain effect background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 bg-gradient-to-b from-transparent via-primary/20 to-transparent animate-raindrop"
              style={{
                left: `${Math.random() * 100}%`,
                height: `${50 + Math.random() * 50}px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${1 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {questions.map((q) => (
          <div
            key={q.id}
            className={`absolute w-full max-w-lg px-6 transition-all duration-300 ${
              answeredQuestions.includes(q.id) ? "opacity-30 scale-95" : "raindrop-question"
            }`}
            style={{ 
              top: `${q.y}px`,
              left: '50%',
              transform: `translateX(calc(-50% + ${isWideScreen ? q.xPosition : 0}px))`
            }}
            data-testid={`question-${q.id}`}
          >
            <div className="relative group">
              {/* Droplet indicator */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-70">
                <Droplet className="w-5 h-5 text-primary animate-bounce" style={{ animationDuration: '2s' }} />
                <span className="text-xs font-bold text-primary/80">Q{q.id}</span>
              </div>
              
              {/* Main question card with teardrop styling */}
              <div className="water-droplet relative bg-gradient-to-br from-card via-card to-primary/5 border-2 border-primary p-6 
                            shadow-[0_0_30px_rgba(59,130,246,0.3)] 
                            backdrop-blur-sm
                            hover:shadow-[0_0_50px_rgba(59,130,246,0.5)]
                            transition-all duration-300
                            before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary/10 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:pointer-events-none
                            overflow-hidden">
                {/* Animated shimmer effect */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <div className="absolute w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer" />
                </div>
                
                {/* Water ripple effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                
                <div className="flex items-start gap-4 relative z-10">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center font-bold text-primary-foreground shadow-lg ring-2 ring-primary/30 ring-offset-2 ring-offset-card">
                    {q.id}
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-semibold mb-3 text-foreground/90 leading-relaxed">{q.question}</p>
                    {q.options && (
                      <div className="grid grid-cols-2 gap-2">
                        {q.options.map((opt, idx) => (
                          <div
                            key={idx}
                            className="text-sm text-muted-foreground bg-gradient-to-br from-muted/70 to-muted/50 rounded-xl px-3 py-2 border border-primary/10 hover:border-primary/30 transition-colors backdrop-blur-sm"
                            data-testid={`option-${q.id}-${idx}`}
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
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-card border-t-2 border-primary p-6 shadow-[0_-10px_30px_rgba(0,0,0,0.3)]">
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
              data-testid="input-answer"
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
