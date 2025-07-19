import { useEffect } from "react";
import { GradientHeader } from "@/components/gradient-header";
import { Progress } from "@/components/ui/progress";
import { Check, RotateCcw } from "lucide-react";
import { useLocation } from "wouter";

const processingSteps = [
  { label: "Video downloaded and analyzed", completed: true },
  { label: "Transcript extracted", completed: true },
  { label: "Generating key insights...", completed: false, current: true },
  { label: "Creating structured notes", completed: false },
  { label: "Finalizing output", completed: false },
];

export default function Processing() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation("/note-detail");
    }, 3000);

    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="app-container">
      <div className="min-h-screen flex flex-col">
        <GradientHeader
          title="Processing Video"
          showBack
          onBack={() => setLocation("/dashboard")}
        />
        
        <div className="flex-1 flex flex-col items-center justify-center p-6 animate-fade-in-up">
          {/* Loading Animation */}
          <div className="w-32 h-32 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-6"></div>
          
          <h2 className="text-xl font-semibold mb-4">Analyzing Video Content</h2>
          <p className="text-muted-foreground text-center mb-8 max-w-sm">
            Our AI is extracting key insights and generating comprehensive notes from your Pop Science video
          </p>
          
          {/* Progress Bar */}
          <div className="w-full max-w-sm mb-8">
            <Progress value={65} className="h-2 mb-4" />
            <div className="text-center text-sm text-muted-foreground">Processing... 65%</div>
          </div>
          
          {/* Processing Steps */}
          <div className="space-y-3 text-center max-w-sm">
            {processingSteps.map((step, index) => (
              <div
                key={index}
                className={`flex items-center text-sm ${
                  step.completed
                    ? "text-muted-foreground"
                    : step.current
                    ? "text-primary"
                    : "text-muted-foreground/60"
                }`}
              >
                {step.completed ? (
                  <Check className="h-4 w-4 mr-3 text-green-600" />
                ) : step.current ? (
                  <RotateCcw className="h-4 w-4 mr-3 animate-spin" />
                ) : (
                  <div className="h-4 w-4 mr-3 border border-muted-foreground/30 rounded-full" />
                )}
                <span>{step.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
