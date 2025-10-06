import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Zap, Trophy, Brain, Target, Sparkles, ArrowRight, FileText } from "lucide-react";
import heroGame from "@/assets/hero-game.jpg";

const Index = () => {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(${heroGame})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
        
        <div className="relative max-w-7xl mx-auto px-4 py-24 text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-7xl md:text-8xl font-bold gradient-text text-glow animate-fade-in">
              MindFall
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground max-w-3xl mx-auto">
              Transform your study notes into an{" "}
              <span className="text-primary font-bold">epic arcade game</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button
              variant="hero"
              size="xl"
              onClick={() => setLocation("/input")}
              className="group"
              data-testid="button-start-playing"
            >
              Start Playing
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="neon" size="xl" onClick={() => setLocation("/research")} data-testid="button-view-research">
              <FileText className="w-5 h-5 mr-2" />
              View Research
            </Button>
          </div>

          <div className="flex gap-8 justify-center pt-12 text-sm">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-accent" />
              <span className="text-muted-foreground">Fast-Paced</span>
            </div>
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              <span className="text-muted-foreground">AI-Powered</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-secondary" />
              <span className="text-muted-foreground">Gamified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-5xl font-bold gradient-text">How It Works</h2>
          <p className="text-xl text-muted-foreground">
            Three simple steps to gamified learning
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-2 border-primary glow-primary p-8 hover:scale-105 transition-transform">
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary">1. Input Text</h3>
              <p className="text-muted-foreground">
                Paste your study notes, articles, or any educational content. Our AI
                understands any subject!
              </p>
            </div>
          </Card>

          <Card className="border-2 border-secondary glow-secondary p-8 hover:scale-105 transition-transform">
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
                <Target className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-secondary">2. Catch Questions</h3>
              <p className="text-muted-foreground">
                Answer falling questions before they hit the bottom. Type fast, think
                faster!
              </p>
            </div>
          </Card>

          <Card className="border-2 border-accent glow-accent p-8 hover:scale-105 transition-transform">
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                <Trophy className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-accent">3. Earn Rewards</h3>
              <p className="text-muted-foreground">
                Build combos, earn XP, and unlock achievements. Learning has never been
                this fun!
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Game Features */}
      <section className="bg-card py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-5xl font-bold gradient-text">Game Features</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: "Progressive Speed", desc: "Questions fall faster as you improve" },
              { icon: Trophy, title: "Combo System", desc: "Chain correct answers for multipliers" },
              { icon: Brain, title: "AI Validation", desc: "Smart answer checking with semantic similarity" },
              { icon: Target, title: "Two Game Modes", desc: "Multiple choice or free typing" },
            ].map((feature, i) => (
              <div key={i} className="bg-background border border-primary/30 rounded-lg p-6 hover:border-primary transition-colors">
                <feature.icon className="w-10 h-10 text-primary mb-4" />
                <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-24 text-center space-y-6">
        <h2 className="text-5xl font-bold gradient-text text-glow">
          Ready to Level Up Your Learning?
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Join thousands of students who made studying addictive
        </p>
        <Button
          variant="hero"
          size="xl"
          onClick={() => setLocation("/input")}
          className="group"
          data-testid="button-start-game"
        >
          Start Your First Game
          <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </Button>
      </section>
    </div>
  );
};

export default Index;
