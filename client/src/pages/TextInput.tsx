import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Sparkles, ArrowRight, Zap, Keyboard } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const TextInput = () => {
  const [, setLocation] = useLocation();
  const [text, setText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [gameMode, setGameMode] = useState<"option" | "typing">("option");
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (text.trim().length < 50) {
      toast({
        variant: "destructive",
        title: "Text too short",
        description: "Please enter at least 50 characters of text to generate questions.",
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      const response = await apiRequest("/api/generate-questions", {
        method: "POST",
        data: { text: text.trim(), gameMode },
      }) as { sessionId: string; questions: any[]; gameMode: string };

      if (response && response.sessionId) {
        setLocation(`/game?session=${response.sessionId}`);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate questions. Please try again.",
      });
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold gradient-text text-glow">
            Paste Your Study Material
          </h1>
          <p className="text-xl text-muted-foreground">
            Our AI will transform your notes into an exciting game!
          </p>
        </div>

        <Card className="border-2 border-primary glow-primary p-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold mb-3 block">Game Mode</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setGameMode("option")}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    gameMode === "option"
                      ? "border-primary bg-primary/10 glow-primary"
                      : "border-muted hover:border-primary/50"
                  }`}
                  data-testid="button-mode-option"
                >
                  <div className="flex items-center gap-3">
                    <Zap className={`w-6 h-6 ${gameMode === "option" ? "text-primary" : "text-muted-foreground"}`} />
                    <div className="text-left">
                      <div className={`font-semibold ${gameMode === "option" ? "text-primary" : ""}`}>
                        Multiple Choice
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Fast-paced A/B/C/D questions
                      </div>
                    </div>
                  </div>
                </button>
                <button
                  onClick={() => setGameMode("typing")}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    gameMode === "typing"
                      ? "border-secondary bg-secondary/10 glow-secondary"
                      : "border-muted hover:border-secondary/50"
                  }`}
                  data-testid="button-mode-typing"
                >
                  <div className="flex items-center gap-3">
                    <Keyboard className={`w-6 h-6 ${gameMode === "typing" ? "text-secondary" : "text-muted-foreground"}`} />
                    <div className="text-left">
                      <div className={`font-semibold ${gameMode === "typing" ? "text-secondary" : ""}`}>
                        Short Answer
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Type the exact answer
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <div className="relative">
              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your notes, articles, or study material here... (minimum 50 characters)"
                className="min-h-[300px] text-base border-2 border-muted bg-background resize-none"
                data-testid="textarea-study-material"
              />
              <div className="absolute bottom-3 right-3 text-sm text-muted-foreground">
                {text.length} characters
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="font-semibold text-accent">Pro Tips:</span>
              </div>
              <ul className="text-sm text-muted-foreground space-y-1 pl-6 list-disc">
                <li>Include key facts, definitions, and important concepts</li>
                <li>The more detailed your text, the better questions we'll generate</li>
                <li>Works with any subject: science, history, languages, and more!</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setLocation("/")}
                className="flex-1"
                data-testid="button-back"
              >
                Back
              </Button>
              <Button
                variant="hero"
                size="lg"
                onClick={handleGenerate}
                disabled={isGenerating || text.length < 50}
                className="flex-1 group"
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="w-5 h-5 animate-spin" />
                    Generating Questions...
                  </>
                ) : (
                  <>
                    Start Game
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-card border border-primary/30 rounded-lg p-4">
            <p className="text-3xl font-bold text-primary">15+</p>
            <p className="text-sm text-muted-foreground">Questions Generated</p>
          </div>
          <div className="bg-card border border-secondary/30 rounded-lg p-4">
            <p className="text-3xl font-bold text-secondary">AI</p>
            <p className="text-sm text-muted-foreground">Powered Learning</p>
          </div>
          <div className="bg-card border border-accent/30 rounded-lg p-4">
            <p className="text-3xl font-bold text-accent">∞</p>
            <p className="text-sm text-muted-foreground">Replay Value</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextInput;
