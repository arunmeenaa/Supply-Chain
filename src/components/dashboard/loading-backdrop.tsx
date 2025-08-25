"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface LoadingBackdropProps {
  isVisible: boolean;
  onComplete?: () => void;
}

const loadingSteps = [
  "Analyzing all the risk factor",
  "Analyzing all the possible routes",
  "Finding best route",
];

export function LoadingBackdrop({
  isVisible,
  onComplete,
}: LoadingBackdropProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);

  useEffect(() => {
    if (!isVisible) {
      setCurrentStep(0);
      setVisibleSteps([]);
      return;
    }

    const timer = setTimeout(
      () => {
        if (currentStep < loadingSteps.length) {
          setVisibleSteps((prev) => [...prev, currentStep]);
          setCurrentStep((prev) => prev + 1);
        } else {
          // All steps completed, wait a bit then call onComplete
          setTimeout(() => {
            onComplete?.();
          }, 1000);
        }
      },
      currentStep === 0 ? 500 : 1500
    ); // First step after 500ms, others after 1.5s

    return () => clearTimeout(timer);
  }, [currentStep, isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-sm">
      <div className="flex flex-col items-center space-y-8">
        {/* Animated spinner */}
        <div className="relative">
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
          <div className="absolute inset-0 h-16 w-16 animate-pulse rounded-full border-4 border-transparent border-t-primary/20"></div>
        </div>

        {/* Loading steps */}
        <div className="flex flex-col items-center space-y-4 min-h-[120px]">
          {loadingSteps.map((step, index) => (
            <div
              key={index}
              className={cn(
                "text-lg font-medium transition-all duration-700 ease-in-out",
                visibleSteps.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4",
                index === currentStep - 1
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              {step}
              {visibleSteps.includes(index) && (
                <span className="ml-2 inline-block animate-pulse">
                  <span className="animate-bounce">.</span>
                  <span
                    className="animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  >
                    .
                  </span>
                  <span
                    className="animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  >
                    .
                  </span>
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Progress indicator */}
        <div className="flex space-x-2">
          {loadingSteps.map((_, index) => (
            <div
              key={index}
              className={cn(
                "h-2 w-8 rounded-full transition-all duration-500",
                visibleSteps.includes(index) ? "bg-primary" : "bg-muted"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
