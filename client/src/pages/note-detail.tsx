import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GradientHeader } from "@/components/gradient-header";
import { Lightbulb, List, Quote, Brain, Play, Heart } from "lucide-react";
import { useLocation } from "wouter";

const mockNote = {
  title: "Quantum Physics Explained",
  duration: "15 min",
  channel: "Veritasium",
  thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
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
};

export default function NoteDetail() {
  const [, setLocation] = useLocation();

  const getConceptCardClass = (color: string) => {
    switch (color) {
      case "blue":
        return "concept-card-blue";
      case "purple":
        return "concept-card-purple";
      case "green":
        return "concept-card-green";
      default:
        return "concept-card-blue";
    }
  };

  const getConceptTextClass = (color: string) => {
    switch (color) {
      case "blue":
        return "text-blue-900";
      case "purple":
        return "text-purple-900";
      case "green":
        return "text-green-900";
      default:
        return "text-blue-900";
    }
  };

  const getConceptDescClass = (color: string) => {
    switch (color) {
      case "blue":
        return "text-blue-700";
      case "purple":
        return "text-purple-700";
      case "green":
        return "text-green-700";
      default:
        return "text-blue-700";
    }
  };

  return (
    <div className="app-container">
      <div className="min-h-screen pb-24">
        <GradientHeader
          title={mockNote.title}
          subtitle={`${mockNote.duration} • ${mockNote.channel}`}
          showBack
          onBack={() => setLocation("/dashboard")}
        />
        
        <div className="p-6 space-y-6 animate-fade-in-up">
          {/* Video Info */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <img
                src={mockNote.thumbnail}
                alt={mockNote.title}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <div className="flex items-center justify-between">
                <Button className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm touch-feedback">
                  <Play className="h-4 w-4 mr-2" />
                  Watch Video
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-red-500 touch-feedback">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Key Concepts */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Lightbulb className="h-5 w-5 text-yellow-500 mr-2" />
                Key Concepts
              </h2>
              <div className="space-y-3">
                {mockNote.keyConcepts.map((concept, index) => (
                  <div key={index} className={`p-3 rounded-lg ${getConceptCardClass(concept.color)}`}>
                    <h3 className={`font-medium ${getConceptTextClass(concept.color)}`}>
                      {concept.title}
                    </h3>
                    <p className={`text-sm ${getConceptDescClass(concept.color)}`}>
                      {concept.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Main Points */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <List className="h-5 w-5 text-primary mr-2" />
                Main Points
              </h2>
              <div className="space-y-3">
                {mockNote.mainPoints.map((point, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center mr-3 text-xs flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-sm">{point}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Key Quotes */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Quote className="h-5 w-5 text-secondary mr-2" />
                Key Quotes
              </h2>
              <div className="space-y-4">
                {mockNote.keyQuotes.map((quote, index) => (
                  <blockquote key={index} className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                    "{quote}"
                  </blockquote>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Study Tips */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Brain className="h-5 w-5 text-accent mr-2" />
                Study Tips
              </h2>
              <div className="space-y-2">
                {mockNote.studyTips.map((tip, index) => (
                  <div key={index} className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
