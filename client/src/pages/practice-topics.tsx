import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Target } from "lucide-react";
import { Link } from "wouter";
import { ThemeSelector } from "@/components/ThemeSelector";
import { useTheme } from "@/contexts/ThemeContext";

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
  // Math icons
  "ati-teas-7-math-practice-1": "/math-icon.svg",
  "ati-teas-7-math-practice-2": "/math-icon.svg",
  "ati-teas-7-math-practice-3": "/math-icon.svg",
  "ati-teas-7-math-practice-4": "/math-icon.svg",
  "ati-teas-7-math-practice-5": "/math-icon.svg",
  "ati-teas-7-math-practice-6": "/math-icon.svg",
  "ati-teas-7-math-practice-7": "/math-icon.svg",
  "ati-teas-7-math-practice-8": "/math-icon.svg",
  "ati-teas-7-math-practice-9": "/math-icon.svg",
  "ati-teas-7-math-practice-10": "/math-icon.svg",
  // Reading icons
  "ati-teas-7-reading-practice-1": "/reading-icon.svg",
  "ati-teas-7-reading-practice-2": "/reading-icon.svg",
  "ati-teas-7-reading-practice-3": "/reading-icon.svg",
  "ati-teas-7-reading-practice-4": "/reading-icon.svg",
  "ati-teas-7-reading-practice-5": "/reading-icon.svg",
  "ati-teas-7-reading-practice-6": "/reading-icon.svg",
  "ati-teas-7-reading-practice-7": "/reading-icon.svg",
  // English icons
  "ati-teas-7-english-practice-1": "/english-icon.svg",
  "ati-teas-7-english-practice-2": "/english-icon.svg",
  "ati-teas-7-english-practice-3": "/english-icon.svg",
  "ati-teas-7-english-practice-4": "/english-icon.svg",
  "ati-teas-7-english-practice-5": "/english-icon.svg",
  // Science icons
  "ati-teas-7-science-practice-1": "/science-icon.svg",
  "ati-teas-7-science-practice-2": "/science-icon.svg",
  "ati-teas-7-science-practice-3": "/science-icon.svg",
  "ati-teas-7-science-practice-4": "/science-icon.svg",
  "ati-teas-7-science-practice-5": "/science-icon.svg",
  "ati-teas-7-science-practice-6": "/science-icon.svg",
  "ati-teas-7-science-practice-7": "/science-icon.svg",
  "ati-teas-7-science-practice-8": "/science-icon.svg",
  "ati-teas-7-science-practice-9": "/science-icon.svg",
  // Generic subject icons
  "science": "/science-icon.svg",
  "reading": "/reading-icon.svg",
  "english": "/english-icon.svg",
  // HESI A2 Biology icons
  "hesi-a2-biology-practice-1": "/biology-icon.svg",
  "hesi-a2-biology-practice-2": "/biology-icon.svg",
  "hesi-a2-biology-practice-3": "/biology-icon.svg",
  "hesi-a2-biology-practice-4": "/biology-icon.svg",
  // HESI A2 Mathematics icons
  "hesi-a2-mathematics-practice-1": "/math-icon.svg",
  "hesi-a2-mathematics-practice-2": "/math-icon.svg",
  "hesi-a2-mathematics-practice-3": "/math-icon.svg",
  "hesi-a2-mathematics-practice-4": "/math-icon.svg",
  "hesi-a2-mathematics-practice-5": "/math-icon.svg",
  "hesi-a2-grammar-practice-1": "/english-icon.svg",
  "hesi-a2-grammar-practice-2": "/english-icon.svg",
  "hesi-a2-grammar-practice-3": "/english-icon.svg",
  "hesi-a2-grammar-practice-4": "/english-icon.svg",
  "hesi-a2-vocabulary-practice-1": "/vocab-icon.svg",
  "hesi-a2-vocabulary-practice-2": "/vocab-icon.svg",
  "hesi-a2-vocabulary-practice-3": "/vocab-icon.svg",
  "hesi-a2-vocabulary-practice-4": "/vocab-icon.svg",
  "hesi-a2-anatomy-physiology-practice-1": "/anatomy-icon.svg",
  "hesi-a2-anatomy-physiology-practice-2": "/anatomy-icon.svg",
  "hesi-a2-anatomy-physiology-practice-3": "/anatomy-icon.svg",
  "hesi-a2-anatomy-physiology-practice-4": "/anatomy-icon.svg",
  "hesi-a2-anatomy-physiology-practice-5": "/anatomy-icon.svg",
  // NCLEX icons
  "nclex-readiness-assessment-1": "/nclex-icon.svg",
  "nclex-readiness-assessment-2": "/nclex-icon.svg",
  "nclex-readiness-assessment-3": "/nclex-icon.svg",
  "nclex-readiness-assessment-4": "/nclex-icon.svg",
  "nclex-readiness-assessment-5": "/nclex-icon.svg",
  "nclex-readiness-assessment-9": "/nclex-icon.svg",
  "nclex-readiness-assessment-10": "/nclex-icon.svg",
  "nclex-readiness-assessment-11": "/nclex-icon.svg",
  "nclex-readiness-assessment-12": "/nclex-icon.svg"
};

const practiceTopics: PracticeTopic[] = [
  // NCLEX Readiness Assessments
  {
    id: "nclex-readiness-assessment-1",
    title: "NCLEX Readiness Assessment 1",
    description: "Comprehensive assessment covering all NCLEX-RN categories with detailed rationales",
    questionCount: 244,
    estimatedTime: "305 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "nclex-readiness-assessment-2",
    title: "NCLEX Readiness Assessment 2", 
    description: "Advanced practice questions focusing on critical thinking and clinical judgment",
    questionCount: 236,
    estimatedTime: "295 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "nclex-readiness-assessment-3",
    title: "NCLEX Readiness Assessment 3",
    description: "Next Generation NCLEX format questions with complex scenarios",
    questionCount: 242,
    estimatedTime: "302 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "nclex-readiness-assessment-4",
    title: "NCLEX Readiness Assessment 4",
    description: "Comprehensive review of nursing fundamentals and clinical applications",
    questionCount: 238,
    estimatedTime: "297 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "nclex-readiness-assessment-5",
    title: "NCLEX Readiness Assessment 5",
    description: "Advanced nursing concepts and complex patient care scenarios",
    questionCount: 234,
    estimatedTime: "292 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "nclex-readiness-assessment-9",
    title: "NCLEX Readiness Assessment 9",
    description: "Focused practice on high-yield NCLEX topics and test-taking strategies",
    questionCount: 120,
    estimatedTime: "150 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "nclex-readiness-assessment-10",
    title: "NCLEX Readiness Assessment 10",
    description: "Simulation of actual NCLEX exam conditions with adaptive questions",
    questionCount: 119,
    estimatedTime: "149 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "nclex-readiness-assessment-11",
    title: "NCLEX Readiness Assessment 11",
    description: "Final preparation assessment with comprehensive content review",
    questionCount: 119,
    estimatedTime: "149 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "nclex-readiness-assessment-12",
    title: "NCLEX Readiness Assessment 12",
    description: "Capstone assessment covering all nursing domains and competencies",
    questionCount: 120,
    estimatedTime: "150 min",
    difficulty: "Hard",
    available: true
  },
  // Mathematics Practice Tests
  {
    id: "ati-teas-7-math-practice-1",
    title: "TEAS 7 Math Practice 1",
    description: "Fundamental math concepts including percentages, basic algebra, and word problems",
    questionCount: 30,
    estimatedTime: "38 min",
    difficulty: "Easy",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-2",
    title: "TEAS 7 Math Practice 2", 
    description: "Geometry, fractions, and data interpretation problems",
    questionCount: 38,
    estimatedTime: "48 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-3",
    title: "TEAS 7 Math Practice 3",
    description: "Statistics, correlations, and advanced problem solving",
    questionCount: 23,
    estimatedTime: "29 min", 
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-4",
    title: "TEAS 7 Math Practice 4",
    description: "Mixed review covering all math topics with moderate difficulty",
    questionCount: 37,
    estimatedTime: "46 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-5",
    title: "TEAS 7 Math Practice 5",
    description: "Advanced algebra, ratios, and complex word problems",
    questionCount: 24,
    estimatedTime: "30 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-6",
    title: "TEAS 7 Math Practice 6",
    description: "Proportions, percentages, and measurement conversions",
    questionCount: 40,
    estimatedTime: "50 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-7",
    title: "TEAS 7 Math Practice 7",
    description: "Comprehensive review with challenging problems",
    questionCount: 40,
    estimatedTime: "50 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-8",
    title: "TEAS 7 Math Practice 8",
    description: "Mixed practice focusing on application problems",
    questionCount: 29,
    estimatedTime: "36 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-9",
    title: "TEAS 7 Math Practice 9",
    description: "Advanced concepts and complex problem solving",
    questionCount: 31,
    estimatedTime: "39 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "ati-teas-7-math-practice-10",
    title: "TEAS 7 Math Practice 10",
    description: "Final comprehensive review with exam-level difficulty",
    questionCount: 15,
    estimatedTime: "19 min",
    difficulty: "Hard",
    available: true
  },
  
  // Reading Practice Tests
  {
    id: "ati-teas-7-reading-practice-1",
    title: "TEAS 7 Reading Practice 1",
    description: "Reading comprehension, main ideas, inferences, and text analysis",
    questionCount: 39,
    estimatedTime: "78 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-reading-practice-2",
    title: "TEAS 7 Reading Practice 2",
    description: "Facts vs. opinions, author's purpose, and analytical reading",
    questionCount: 13,
    estimatedTime: "26 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-reading-practice-3",
    title: "TEAS 7 Reading Practice 3",
    description: "Supporting details, evidence, and paragraph structure",
    questionCount: 24,
    estimatedTime: "48 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-reading-practice-4",
    title: "TEAS 7 Reading Practice 4",
    description: "Sequence, chronological order, and logical progression",
    questionCount: 30,
    estimatedTime: "60 min",
    difficulty: "Easy",
    available: true
  },
  {
    id: "ati-teas-7-reading-practice-5",
    title: "TEAS 7 Reading Practice 5",
    description: "Identifying bias, emotional language, and critical analysis",
    questionCount: 24,
    estimatedTime: "48 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "ati-teas-7-reading-practice-6",
    title: "TEAS 7 Reading Practice 6",
    description: "Transition words, text connections, and flow",
    questionCount: 18,
    estimatedTime: "36 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-reading-practice-7",
    title: "TEAS 7 Reading Practice 7",
    description: "Explicit vs. implicit information and inference skills",
    questionCount: 5,
    estimatedTime: "10 min",
    difficulty: "Hard",
    available: true
  },
  
  // English and Language Usage Practice Tests
  {
    id: "ati-teas-7-english-practice-1",
    title: "TEAS 7 English Practice 1",
    description: "Grammar, punctuation, sentence structure, and language usage",
    questionCount: 20,
    estimatedTime: "40 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-english-practice-2",
    title: "TEAS 7 English Practice 2",
    description: "Suffixes, pronouns, citations, punctuation, and sentence structure",
    questionCount: 21,
    estimatedTime: "42 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-english-practice-3",
    title: "TEAS 7 English Practice 3",
    description: "Plagiarism, subject-verb agreement, prefixes, punctuation, and advanced grammar",
    questionCount: 21,
    estimatedTime: "42 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-english-practice-4",
    title: "TEAS 7 English Practice 4",
    description: "Direct objects, semicolons, suffixes, modifiers, and sentence types",
    questionCount: 20,
    estimatedTime: "40 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-english-practice-5",
    title: "TEAS 7 English Practice 5",
    description: "Spelling, conjunctions, capitalization, adverbs, and formal language",
    questionCount: 21,
    estimatedTime: "42 min",
    difficulty: "Medium",
    available: true
  },
  
  // Science Practice Tests
  {
    id: "ati-teas-7-science-practice-1",
    title: "TEAS 7 Science Practice 1",
    description: "Biology, chemistry, anatomy, and scientific reasoning",
    questionCount: 23,
    estimatedTime: "46 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-science-practice-2",
    title: "TEAS 7 Science Practice 2",
    description: "Body systems, circulation, and oxygen transport",
    questionCount: 20,
    estimatedTime: "40 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-science-practice-3",
    title: "TEAS 7 Science Practice 3",
    description: "DNA, genetics, and heredity",
    questionCount: 44,
    estimatedTime: "88 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "ati-teas-7-science-practice-4",
    title: "TEAS 7 Science Practice 4",
    description: "Elements, human body composition, and chemistry",
    questionCount: 45,
    estimatedTime: "90 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-science-practice-5",
    title: "TEAS 7 Science Practice 5",
    description: "Photosynthesis, plant biology, and energy processes",
    questionCount: 30,
    estimatedTime: "60 min",
    difficulty: "Easy",
    available: true
  },
  {
    id: "ati-teas-7-science-practice-6",
    title: "TEAS 7 Science Practice 6",
    description: "Muscle types, cardiac function, and anatomy",
    questionCount: 33,
    estimatedTime: "66 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-science-practice-7",
    title: "TEAS 7 Science Practice 7",
    description: "Cell division, mitosis vs. meiosis, and reproduction",
    questionCount: 18,
    estimatedTime: "36 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "ati-teas-7-science-practice-8",
    title: "TEAS 7 Science Practice 8",
    description: "Hormones, insulin, and blood glucose regulation",
    questionCount: 10,
    estimatedTime: "20 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "ati-teas-7-science-practice-9",
    title: "TEAS 7 Science Practice 9",
    description: "Enzymes, catalysis, and biochemical reactions",
    questionCount: 35,
    estimatedTime: "70 min",
    difficulty: "Hard",
    available: true
  },
  // HESI A2 Biology Practice Tests
  {
    id: "hesi-a2-biology-practice-1",
    title: "HESI A2 Biology Practice 1",
    description: "Inner ear, vision, bone growth, hormones, muscles, blood components, skin layers, respiratory regulation, organ systems",
    questionCount: 32,
    estimatedTime: "64 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-biology-practice-2",
    title: "HESI A2 Biology Practice 2",
    description: "Circulatory system, liver function, digestion, hormone regulation, respiratory system, neurons, energy carriers",
    questionCount: 25,
    estimatedTime: "50 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-biology-practice-3",
    title: "HESI A2 Biology Practice 3",
    description: "Cell types, taxonomy, biomolecules, homeostasis, genetics, transport mechanisms, cellular processes, immune system",
    questionCount: 51,
    estimatedTime: "102 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "hesi-a2-biology-practice-4",
    title: "HESI A2 Biology Practice 4",
    description: "Nuclear structure, cell membrane functions, cellular transport, mitosis, organelles, biological processes, ATP production",
    questionCount: 28,
    estimatedTime: "56 min",
    difficulty: "Medium",
    available: true
  },
  // HESI A2 Mathematics Practice Tests
  {
    id: "hesi-a2-mathematics-practice-1",
    title: "HESI A2 Mathematics Practice 1",
    description: "Percentages, ratios, proportions, basic algebra, conversions, and word problems",
    questionCount: 28,
    estimatedTime: "56 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-mathematics-practice-2",
    title: "HESI A2 Mathematics Practice 2",
    description: "Fractions, decimals, percentages, units of measurement, and practical applications",
    questionCount: 25,
    estimatedTime: "50 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-mathematics-practice-3",
    title: "HESI A2 Mathematics Practice 3",
    description: "Ratios, proportions, fractions, division, conversions, and algebraic expressions",
    questionCount: 30,
    estimatedTime: "60 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-mathematics-practice-4",
    title: "HESI A2 Mathematics Practice 4",
    description: "Comprehensive review: ratios, decimals, percentages, conversions, geometry, and problem solving",
    questionCount: 59,
    estimatedTime: "118 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "hesi-a2-mathematics-practice-5",
    title: "HESI A2 Mathematics Practice 5",
    description: "Advanced mathematics: fractions, percentages, conversions, geometry, time calculations, and complex word problems",
    questionCount: 42,
    estimatedTime: "84 min",
    difficulty: "Hard",
    available: true
  },
  // HESI A2 Grammar Practice Tests
  {
    id: "hesi-a2-grammar-practice-1",
    title: "HESI A2 Grammar Practice 1",
    description: "Sentence structure, verb forms, pronouns, contractions, and basic grammar rules",
    questionCount: 46,
    estimatedTime: "92 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-grammar-practice-2",
    title: "HESI A2 Grammar Practice 2",
    description: "Subject-verb agreement, verb tenses, word usage, and pronoun agreement",
    questionCount: 34,
    estimatedTime: "68 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-grammar-practice-3",
    title: "HESI A2 Grammar Practice 3",
    description: "Punctuation, contractions, comparative forms, and advanced grammar concepts",
    questionCount: 32,
    estimatedTime: "64 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-grammar-practice-4",
    title: "HESI A2 Grammar Practice 4",
    description: "Complex sentence structures, verb usage, prepositions, and advanced grammar applications",
    questionCount: 35,
    estimatedTime: "70 min",
    difficulty: "Hard",
    available: true
  },
  // HESI A2 Vocabulary Practice Tests
  {
    id: "hesi-a2-vocabulary-practice-1",
    title: "HESI A2 Vocabulary Practice 1",
    description: "Word meanings, opposites, medical terminology, and academic vocabulary in healthcare contexts",
    questionCount: 43,
    estimatedTime: "86 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-vocabulary-practice-2",
    title: "HESI A2 Vocabulary Practice 2",
    description: "Medical terms, spelling, root words, prefixes, suffixes, and healthcare vocabulary",
    questionCount: 40,
    estimatedTime: "80 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-vocabulary-practice-3",
    title: "HESI A2 Vocabulary Practice 3",
    description: "Complex vocabulary, medical conditions, anatomical terms, and nursing terminology",
    questionCount: 40,
    estimatedTime: "80 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-vocabulary-practice-4",
    title: "HESI A2 Vocabulary Practice 4",
    description: "Advanced vocabulary, medical procedures, patient care terminology, and healthcare communication",
    questionCount: 52,
    estimatedTime: "104 min",
    difficulty: "Hard",
    available: true
  },
  // HESI A2 Anatomy & Physiology Practice Tests
  {
    id: "hesi-a2-anatomy-physiology-practice-1",
    title: "HESI A2 Anatomy & Physiology Practice 1",
    description: "Body systems, muscle types, skeletal structure, nervous system, and basic physiological processes",
    questionCount: 46,
    estimatedTime: "92 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-anatomy-physiology-practice-2",
    title: "HESI A2 Anatomy & Physiology Practice 2",
    description: "Advanced anatomy, organ functions, cardiovascular system, respiratory system, and cellular processes",
    questionCount: 55,
    estimatedTime: "110 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "hesi-a2-anatomy-physiology-practice-3",
    title: "HESI A2 Anatomy & Physiology Practice 3",
    description: "Integumentary system, immune system, sensory organs, skin layers, and specialized cell functions",
    questionCount: 42,
    estimatedTime: "84 min",
    difficulty: "Medium",
    available: true
  },
  {
    id: "hesi-a2-anatomy-physiology-practice-4",
    title: "HESI A2 Anatomy & Physiology Practice 4",
    description: "Reproductive system, urinary system, endocrine system, hormonal regulation, and organ interactions",
    questionCount: 42,
    estimatedTime: "84 min",
    difficulty: "Hard",
    available: true
  },
  {
    id: "hesi-a2-anatomy-physiology-practice-5",
    title: "HESI A2 Anatomy & Physiology Practice 5",
    description: "Advanced integration, clinical applications, physiological mechanisms, and complex system interactions",
    questionCount: 43,
    estimatedTime: "86 min",
    difficulty: "Hard",
    available: true
  }
];

export default function PracticeTopics() {
  const { currentTheme } = useTheme();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'badge-difficulty-easy';
      case 'Medium': return 'badge-difficulty-medium';
      case 'Hard': return 'badge-difficulty-hard';
      default: return 'badge-difficulty-medium';
    }
  };

  return (
    <div 
      className={`min-h-screen p-4 ${currentTheme.spacing.compact ? 'compact-spacing' : ''}`}
      style={{ backgroundColor: currentTheme.colors.background }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Hero Header with Photo */}
        <div className="mb-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-8">
            <div>
              <div className="flex items-center justify-start mb-4">
                <h1 className="text-4xl font-bold theme-text mr-4">
                  Practice <span style={{ color: currentTheme.colors.accent }}>Topics</span>
                </h1>
                <ThemeSelector />
              </div>
              <p className="text-xl theme-text-secondary mb-8">
                Choose from 1,693+ comprehensive practice questions covering all nursing exam subjects. 
                Perfect your skills with realistic exam simulations for ATI TEAS 7 and HESI A2.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                  <p className="text-2xl font-bold theme-text">53</p>
                  <p className="theme-text-secondary">Practice Tests</p>
                </div>
                <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                  <p className="text-2xl font-bold theme-text">1,693+</p>
                  <p className="theme-text-secondary">Questions</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-4">
                  <div className="w-6 h-6 bg-cyan-500 rounded-full"></div>
                  <span className="theme-text-secondary">Mathematics (10 tests)</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                  <span className="theme-text-secondary">Reading (7 tests)</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-6 h-6 bg-purple-500 rounded-full"></div>
                  <span className="theme-text-secondary">English (5 tests)</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-6 h-6 bg-green-500 rounded-full"></div>
                  <span className="theme-text-secondary">Science (9 tests)</span>
                </div>
              </div>
            </div>
            
            <div className="relative lg:block hidden">
              <img 
                src="/images/exam-prep.svg" 
                alt="Comprehensive Exam Preparation Materials" 
                className="w-full h-auto max-w-lg mx-auto"
                width="600"
                height="338"
                style={{ aspectRatio: '16/9', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>

        {/* NCLEX Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold theme-text mb-6 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 icon-theme-primary" />
            NCLEX Readiness Assessments
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceTopics.filter(topic => topic.id.includes('nclex-readiness')).map((topic) => (
              <Card key={topic.id} className="practice-question-card hover:border-green-500 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(topic.difficulty)}>
                      {topic.difficulty}
                    </Badge>
                    <Badge variant="outline" className="theme-text border-current">
                      {topic.questionCount} questions
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <img 
                      src={topicIcons[topic.id] || "/images/nclex-icon.svg"} 
                      alt={topic.title} 
                      className="h-12 w-12"
                    />
                    <CardTitle className="text-xl theme-text">
                      {topic.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="theme-text-secondary mb-4 text-sm">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm theme-text-secondary">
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
                      <Button className="w-full btn-primary">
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
        </div>

        {/* Mathematics Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold theme-text mb-6 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 icon-theme-accent" />
            Mathematics Practice Tests
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceTopics.filter(topic => topic.id.includes('math')).map((topic) => (
              <Card key={topic.id} className="practice-question-card hover:border-teal-500 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(topic.difficulty)}>
                      {topic.difficulty}
                    </Badge>
                    <Badge variant="outline" className="theme-text border-current">
                      {topic.questionCount} questions
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <img 
                      src={topicIcons[topic.id] || "/images/math-icon.svg"} 
                      alt={topic.title} 
                      className="h-12 w-12"
                    />
                    <CardTitle className="text-xl theme-text">
                      {topic.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="theme-text-secondary mb-4 text-sm">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm theme-text-secondary">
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
                      <Button className="w-full btn-primary">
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
        </div>

        {/* Reading Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold theme-text mb-6 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 icon-theme-primary" />
            Reading Practice Tests
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceTopics.filter(topic => topic.id.includes('reading')).map((topic) => (
              <Card key={topic.id} className="practice-question-card hover:border-blue-500 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(topic.difficulty)}>
                      {topic.difficulty}
                    </Badge>
                    <Badge variant="outline" className="theme-text border-current">
                      {topic.questionCount} questions
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <img 
                      src={topicIcons[topic.id] || "/images/reading-icon.svg"} 
                      alt={topic.title} 
                      className="h-12 w-12"
                    />
                    <CardTitle className="text-xl theme-text">
                      {topic.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="theme-text-secondary mb-4 text-sm">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm theme-text-secondary">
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
                      <Button className="w-full btn-primary">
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
        </div>

        {/* English Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold theme-text mb-6 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 icon-theme-accent" />
            English and Language Usage Practice Tests
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceTopics.filter(topic => topic.id.includes('english')).map((topic) => (
              <Card key={topic.id} className="practice-question-card hover:border-purple-500 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(topic.difficulty)}>
                      {topic.difficulty}
                    </Badge>
                    <Badge variant="outline" className="theme-text border-current">
                      {topic.questionCount} questions
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <img 
                      src={topicIcons[topic.id] || "/images/english-icon.svg"} 
                      alt={topic.title} 
                      className="h-12 w-12"
                    />
                    <CardTitle className="text-xl theme-text">
                      {topic.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="theme-text-secondary mb-4 text-sm">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm theme-text-secondary">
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
                      <Button className="w-full btn-primary">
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
        </div>

        {/* Science Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold theme-text mb-6 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 icon-theme-primary" />
            Science Practice Tests
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceTopics.filter(topic => topic.id.includes('science')).map((topic) => (
              <Card key={topic.id} className="practice-question-card hover:border-green-500 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(topic.difficulty)}>
                      {topic.difficulty}
                    </Badge>
                    <Badge variant="outline" className="theme-text border-current">
                      {topic.questionCount} questions
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <img 
                      src={topicIcons[topic.id] || "/images/science-icon.svg"} 
                      alt={topic.title} 
                      className="h-12 w-12"
                    />
                    <CardTitle className="text-xl theme-text">
                      {topic.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="theme-text-secondary mb-4 text-sm">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm theme-text-secondary">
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
                      <Button className="w-full btn-primary">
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
        </div>

        {/* HESI A2 Biology Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold theme-text mb-6 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 icon-theme-accent" />
            HESI A2 Biology Practice Tests
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceTopics.filter(topic => topic.id.includes('hesi-a2-biology')).map((topic) => (
              <Card key={topic.id} className="practice-question-card hover:border-orange-500 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(topic.difficulty)}>
                      {topic.difficulty}
                    </Badge>
                    <Badge variant="outline" className="theme-text border-current">
                      {topic.questionCount} questions
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <img 
                      src={topicIcons[topic.id] || "/images/biology-icon.svg"} 
                      alt={topic.title} 
                      className="h-12 w-12"
                    />
                    <CardTitle className="text-xl theme-text">
                      {topic.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="theme-text-secondary mb-4 text-sm">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm theme-text-secondary">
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
                      <Button className="w-full btn-primary">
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
        </div>

        {/* HESI A2 Mathematics Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold theme-text mb-6 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 icon-theme-primary" />
            HESI A2 Mathematics Practice Tests
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceTopics.filter(topic => topic.id.includes('hesi-a2-mathematics')).map((topic) => (
              <Card key={topic.id} className="practice-question-card hover:border-cyan-500 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(topic.difficulty)}>
                      {topic.difficulty}
                    </Badge>
                    <Badge variant="outline" className="theme-text border-current">
                      {topic.questionCount} questions
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <img 
                      src={topicIcons[topic.id] || "/images/math-icon.svg"} 
                      alt={topic.title} 
                      className="h-12 w-12"
                    />
                    <CardTitle className="text-xl theme-text">
                      {topic.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="theme-text-secondary mb-4 text-sm">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm theme-text-secondary">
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
                      <Button className="w-full btn-primary">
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
        </div>

        {/* HESI A2 Grammar Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold theme-text mb-6 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 icon-theme-accent" />
            HESI A2 Grammar Practice Tests
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceTopics.filter(topic => topic.id.includes('hesi-a2-grammar')).map((topic) => (
              <Card key={topic.id} className="practice-question-card hover:border-violet-500 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(topic.difficulty)}>
                      {topic.difficulty}
                    </Badge>
                    <Badge variant="outline" className="theme-text border-current">
                      {topic.questionCount} questions
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <img 
                      src={topicIcons[topic.id] || "/english-icon.svg"} 
                      alt={topic.title} 
                      className="h-12 w-12"
                    />
                    <CardTitle className="text-xl theme-text">
                      {topic.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="theme-text-secondary mb-4 text-sm">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm theme-text-secondary">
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
                      <Button className="w-full btn-primary">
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
        </div>

        {/* HESI A2 Vocabulary Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold theme-text mb-6 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 icon-theme-primary" />
            HESI A2 Vocabulary Practice Tests
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceTopics.filter(topic => topic.id.includes('hesi-a2-vocabulary')).map((topic) => (
              <Card key={topic.id} className="practice-question-card hover:border-emerald-500 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(topic.difficulty)}>
                      {topic.difficulty}
                    </Badge>
                    <Badge variant="outline" className="theme-text border-current">
                      {topic.questionCount} questions
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <img 
                      src={topicIcons[topic.id] || "/vocab-icon.svg"} 
                      alt={topic.title} 
                      className="h-12 w-12"
                    />
                    <CardTitle className="text-xl theme-text">
                      {topic.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="theme-text-secondary mb-4 text-sm">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm theme-text-secondary">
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
                      <Button className="w-full btn-primary">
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
        </div>

        {/* HESI A2 Anatomy & Physiology Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold theme-text mb-6 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 icon-theme-accent" />
            HESI A2 Anatomy & Physiology Practice Tests
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceTopics.filter(topic => topic.id.includes('hesi-a2-anatomy-physiology')).map((topic) => (
              <Card key={topic.id} className="practice-question-card hover:border-pink-500 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(topic.difficulty)}>
                      {topic.difficulty}
                    </Badge>
                    <Badge variant="outline" className="theme-text border-current">
                      {topic.questionCount} questions
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <img 
                      src={topicIcons[topic.id] || "/anatomy-icon.svg"} 
                      alt={topic.title} 
                      className="h-12 w-12"
                    />
                    <CardTitle className="text-xl theme-text">
                      {topic.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="theme-text-secondary mb-4 text-sm">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm theme-text-secondary">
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
                      <Button className="w-full btn-primary">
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
        </div>

        {/* Back Button */}
        <div className="mt-8 text-center">
          <Link href="/dashboard">
            <Button variant="outline" className="theme-text theme-border">
              ← Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}