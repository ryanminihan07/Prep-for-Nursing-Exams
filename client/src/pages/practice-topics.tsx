import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Target } from "lucide-react";
import { Link } from "wouter";

interface PracticeTopic {
  id: string;
  title: string;
  description: string;
  questionCount: number;
  estimatedTime: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  available: boolean;
}

const topicIcons: { [key: string]: string } = {
  "ati-teas-7-math-practice-1": "/images/math-icon.svg",
  "ati-teas-7-math-practice-2": "/images/math-icon.svg",
  "ati-teas-7-math-practice-3": "/images/math-icon.svg",
  "ati-teas-7-math-practice-4": "/images/math-icon.svg",
  "ati-teas-7-math-practice-5": "/images/math-icon.svg",
  "ati-teas-7-math-practice-6": "/images/math-icon.svg",
  "ati-teas-7-math-practice-7": "/images/math-icon.svg",
  "ati-teas-7-math-practice-8": "/images/math-icon.svg",
  "ati-teas-7-math-practice-9": "/images/math-icon.svg",
  "ati-teas-7-math-practice-10": "/images/math-icon.svg",
  "science": "/images/science-icon.svg",
  "reading": "/images/reading-icon.svg",
  "english": "/images/english-icon.svg"
};

const practiceTopics: PracticeTopic[] = [
  {
    id: "ati-teas-7-math-practice-1",
    title: "TEAS 7 Math Practice 1",
    description: "Fundamental math concepts including percentages, basic algebra, and word problems",
    questionCount: 20,
    estimatedTime: "25 min",
    difficulty: "Easy",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-2",
    title: "TEAS 7 Math Practice 2", 
    description: "Geometry, fractions, and data interpretation problems",
    questionCount: 18,
    estimatedTime: "23 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-3",
    title: "TEAS 7 Math Practice 3",
    description: "Statistics, correlations, and advanced problem solving",
    questionCount: 22,
    estimatedTime: "28 min", 
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-4",
    title: "TEAS 7 Math Practice 4",
    description: "Mixed review covering all math topics with moderate difficulty",
    questionCount: 19,
    estimatedTime: "24 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-5",
    title: "TEAS 7 Math Practice 5",
    description: "Advanced algebra, ratios, and complex word problems",
    questionCount: 25,
    estimatedTime: "32 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-6",
    title: "TEAS 7 Math Practice 6",
    description: "Proportions, percentages, and measurement conversions",
    questionCount: 17,
    estimatedTime: "22 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-7",
    title: "TEAS 7 Math Practice 7",
    description: "Comprehensive review with challenging problems",
    questionCount: 26,
    estimatedTime: "35 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-8",
    title: "TEAS 7 Math Practice 8",
    description: "Mixed practice focusing on application problems",
    questionCount: 24,
    estimatedTime: "30 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-9",
    title: "TEAS 7 Math Practice 9",
    description: "Advanced concepts and complex problem solving",
    questionCount: 21,
    estimatedTime: "27 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-10",
    title: "TEAS 7 Math Practice 10",
    description: "Final comprehensive review with exam-level difficulty",
    questionCount: 20,
    estimatedTime: "25 min",
    difficulty: "Hard",
    available: true
  }
];

export default function PracticeTopics() {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Hard': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            ATI TEAS 7 Mathematics Practice
          </h1>
          <p className="text-xl text-gray-400">
            Choose a practice test to improve your math skills for the TEAS exam
          </p>
        </div>

        {/* Practice Topics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceTopics.map((topic) => (
            <Card key={topic.id} className="bg-slate-800 border-slate-700 hover:border-teal-500 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge className={`${getDifficultyColor(topic.difficulty)} text-white`}>
                    {topic.difficulty}
                  </Badge>
                  <Badge variant="outline" className="text-teal-400 border-teal-400">
                    {topic.questionCount} questions
                  </Badge>
                </div>
                <div className="flex items-center gap-3 mt-4">
                  <img 
                    src={topicIcons[topic.id] || "/images/math-icon.svg"} 
                    alt={topic.title} 
                    className="h-12 w-12"
                  />
                  <CardTitle className="text-xl text-white">
                    {topic.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 mb-4 text-sm">
                  {topic.description}
                </p>
                
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {topic.estimatedTime}
                  </div>
                  <div className="flex items-center gap-1">
                    <Target className="h-4 w-4" />
                    Practice Test
                  </div>
                </div>

                {topic.available ? (
                  <Link href={`/practice/${topic.id}`} className="block">
                    <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Start Practice
                    </Button>
                  </Link>
                ) : (
                  <Button disabled className="w-full">
                    Coming Soon
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Back Button */}
        <div className="mt-8 text-center">
          <Link href="/dashboard">
            <Button variant="outline" className="text-white border-slate-600 hover:bg-slate-700">
              ← Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}