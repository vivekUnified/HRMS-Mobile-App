import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { 
  Clock, 
  Calendar, 
  BarChart3, 
  Users,
  ChevronLeft,
  ChevronRight,
  Check
} from "lucide-react";

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const onboardingSteps = [
    {
      icon: Clock,
      title: "Track Your Time",
      description: "Log your daily work hours with detailed timesheet entries. Track projects, activities, and billable hours effortlessly.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Calendar,
      title: "Manage Leave",
      description: "Apply for leave, check your balance, and track approval status. Stay on top of your time off with ease.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: BarChart3,
      title: "View Reports",
      description: "Get insights into your work patterns, productivity, and attendance. Monitor your performance over time.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Users,
      title: "Stay Connected",
      description: "Access employee directory, company news, and collaborate with your team members seamlessly.",
      color: "from-orange-500 to-orange-600"
    }
  ];

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const currentData = onboardingSteps[currentStep];
  const Icon = currentData.icon;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 flex flex-col justify-center items-center p-6 max-w-md mx-auto w-full">
        {/* Progress Indicators */}
        <div className="flex space-x-2 mb-8">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index <= currentStep ? 'bg-primary' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Main Content */}
        <Card className="w-full mb-8">
          <CardContent className="p-8 text-center">
            <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${currentData.color} flex items-center justify-center`}>
              <Icon className="w-10 h-10 text-white" />
            </div>
            
            <h2 className="mb-4">{currentData.title}</h2>
            <p className="text-muted-foreground leading-relaxed">
              {currentData.description}
            </p>
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="w-full space-y-4">
          <Button 
            onClick={handleNext} 
            className="w-full h-12"
          >
            {currentStep === onboardingSteps.length - 1 ? (
              <>
                <Check className="w-5 h-5 mr-2" />
                Get Started
              </>
            ) : (
              <>
                Next
                <ChevronRight className="w-5 h-5 ml-2" />
              </>
            )}
          </Button>

          <div className="flex justify-between">
            <Button 
              variant="ghost" 
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="flex items-center"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
            
            <Button 
              variant="ghost" 
              onClick={handleSkip}
              className="text-muted-foreground"
            >
              Skip
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 text-center">
        <p className="text-sm text-muted-foreground">
          HRMS Mobile App • Version 2.1.0
        </p>
      </div>
    </div>
  );
}