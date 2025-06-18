import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Bookmark, Flag } from "lucide-react";

interface QuizOption {
  id: string;
  text: string;
  explanation: string;
}

interface QuizQuestionProps {
  question: {
    id: number;
    question: string;
    options: QuizOption[];
    correctAnswer: string;
    rationale: string;
  };
  onAnswer: (answer: string) => void;
  onNext: () => void;
  onPrevious: () => void;
  showPrevious?: boolean;
  isLastQuestion?: boolean;
}

export default function QuizQuestion({ 
  question, 
  onAnswer, 
  onNext, 
  onPrevious, 
  showPrevious = true,
  isLastQuestion = false 
}: QuizQuestionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isFlagged, setIsFlagged] = useState(false);

  const handleAnswerChange = (value: string) => {
    setSelectedAnswer(value);
    onAnswer(value);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="mb-6">
        <CardContent className="p-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-neutral-dark mb-4">
              {question.question}
            </h2>
          </div>

          <RadioGroup value={selectedAnswer} onValueChange={handleAnswerChange}>
            <div className="space-y-4">
              {question.options.map((option) => (
                <div key={option.id} className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <RadioGroupItem value={option.id} id={option.id} className="mt-1" />
                  <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                    <div className="font-medium text-neutral-dark">{option.id}. {option.text}</div>
                    <div className="text-sm text-gray-600 mt-1">{option.explanation}</div>
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            className={`flex items-center space-x-2 ${isBookmarked ? 'text-medical-blue' : 'text-gray-500'}`}
            onClick={() => setIsBookmarked(!isBookmarked)}
          >
            <Bookmark className="h-4 w-4" />
            <span>Bookmark Question</span>
          </Button>
          <Button
            variant="ghost"
            className={`flex items-center space-x-2 ${isFlagged ? 'text-red-500' : 'text-gray-500'}`}
            onClick={() => setIsFlagged(!isFlagged)}
          >
            <Flag className="h-4 w-4" />
            <span>Flag for Review</span>
          </Button>
        </div>
        <div className="flex items-center space-x-4">
          {showPrevious && (
            <Button variant="outline" onClick={onPrevious}>
              Previous
            </Button>
          )}
          <Button 
            className="bg-medical-blue hover:bg-deep-blue" 
            onClick={onNext}
            disabled={!selectedAnswer}
          >
            {isLastQuestion ? "Finish Quiz" : "Next Question"}
          </Button>
        </div>
      </div>
    </div>
  );
}
