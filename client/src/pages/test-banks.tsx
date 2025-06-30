import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PackageCard from "@/components/PackageCard";
import { CheckCircle, BookOpen, Clock, Users, Star, Stethoscope, Heart, Brain, GraduationCap, Pill, Activity } from "lucide-react";

interface TestBankPackage {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  testimonial: {
    name: string;
    role: string;
    rating: number;
    comment: string;
  };
  price: number;
  originalPrice?: number;
  popular?: boolean;
}

const testBankPackages: TestBankPackage[] = [
  {
    id: "hesi-a2",
    title: "HESI A2",
    description: "Get fully prepared for the HESI A2 exam with our comprehensive study materials.",
    image: "/api/placeholder/400/300",
    features: [
      "Get fully prepared for the HESI A2 exam with our comprehensive study materials.",
      "Engage in interactive learning modules designed to enhance understanding and retention.",
      "Cover all essential topics required for the HESI A2 exam, ensuring no gaps in knowledge."
    ],
    testimonial: {
      name: "Ann Romin",
      role: "Nurse",
      rating: 5,
      comment: "naxlex.com truly helped me conquer the HESI A2 exam! Got tailored study materials."
    },
    price: 4999,
    originalPrice: 7999,
    popular: true
  },
  {
    id: "nclex-rn",
    title: "NCLEX-RN",
    description: "Complete NCLEX-RN preparation with comprehensive practice questions and detailed explanations.",
    image: "/api/placeholder/400/300",
    features: [
      "Over 3,000 practice questions covering all NCLEX-RN categories",
      "Detailed explanations for every answer with nursing rationales",
      "Adaptive testing technology that mimics the real NCLEX-RN exam",
      "Performance tracking and personalized study recommendations"
    ],
    testimonial: {
      name: "Sarah Johnson",
      role: "RN Graduate",
      rating: 5,
      comment: "Passed my NCLEX-RN on the first try! The practice questions were spot on."
    },
    price: 5999,
    originalPrice: 8999
  },
  {
    id: "nclex-pn",
    title: "NCLEX-PN",
    description: "Comprehensive NCLEX-PN test preparation with focused practice questions and study materials.",
    image: "/api/placeholder/400/300",
    features: [
      "2,500+ NCLEX-PN specific practice questions",
      "Category-based practice sessions for targeted learning",
      "Detailed answer explanations with nursing concepts",
      "Progress tracking and weak area identification"
    ],
    testimonial: {
      name: "Maria Rodriguez",
      role: "LPN Graduate",
      rating: 5,
      comment: "The NCLEX-PN materials were comprehensive and helped me pass with confidence."
    },
    price: 3999,
    originalPrice: 5999
  },
  {
    id: "teas",
    title: "TEAS",
    description: "Complete TEAS exam preparation covering all four subject areas with practice tests.",
    image: "/api/placeholder/400/300",
    features: [
      "Comprehensive coverage of Reading, Math, Science, and English sections",
      "Multiple full-length practice tests with detailed scoring",
      "Subject-specific study guides and review materials",
      "Time management strategies and test-taking tips"
    ],
    testimonial: {
      name: "Jennifer Adams",
      role: "Pre-Nursing Student",
      rating: 5,
      comment: "Scored in the 90th percentile thanks to these amazing TEAS prep materials!"
    },
    price: 2999,
    originalPrice: 4499
  },
  {
    id: "fundamentals",
    title: "Nursing Fundamentals",
    description: "Master the core concepts of nursing practice with our fundamentals test bank.",
    image: "/api/placeholder/400/300",
    features: [
      "1,800+ questions covering basic nursing principles",
      "Focus on safety, infection control, and patient care basics",
      "Critical thinking scenarios and case studies",
      "Perfect for nursing school exams and board preparation"
    ],
    testimonial: {
      name: "David Chen",
      role: "Nursing Student",
      rating: 5,
      comment: "These fundamentals questions helped me ace my nursing school exams!"
    },
    price: 3499,
    originalPrice: 4999
  },
  {
    id: "pharmacology",
    title: "Pharmacology",
    description: "Comprehensive pharmacology test bank covering drug classifications and mechanisms.",
    image: "/api/placeholder/400/300",
    features: [
      "2,200+ pharmacology questions with detailed explanations",
      "Drug classification and mechanism of action focus",
      "Nursing implications and patient safety considerations",
      "Side effects, contraindications, and drug interactions coverage"
    ],
    testimonial: {
      name: "Lisa Park",
      role: "BSN Student",
      rating: 5,
      comment: "Pharmacology became so much clearer with these practice questions!"
    },
    price: 3999,
    originalPrice: 5499
  }
];

const categories = [
  { id: "all", label: "Nursing test bank", active: true },
  { id: "maternal", label: "Maternal & Newborn" },
  { id: "fundamentals", label: "Fundamentals" },
  { id: "pharmacology", label: "Pharmacology" },
  { id: "exit", label: "Exit Exams" },
  { id: "medical", label: "Medical Surgical" },
  { id: "pathophysiology", label: "Pathophysiology" }
];

const nursingLevels = [
  { id: "rn", label: "RN" },
  { id: "lpn", label: "LPN" }
];

export default function TestBanks() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("rn");

  const filteredPackages = testBankPackages.filter(pkg => {
    if (selectedCategory === "all") return true;
    return pkg.id.includes(selectedCategory) || pkg.title.toLowerCase().includes(selectedCategory);
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Comprehensive Nursing test bank</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Access our extensive collection of nursing test banks covering all major exam areas. 
          Prepare with confidence using our comprehensive question banks and detailed explanations.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="mb-8">
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-7 h-auto p-1 bg-gray-100 dark:bg-gray-800">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className={`px-4 py-3 text-sm font-medium rounded-md transition-all ${
                  selectedCategory === category.id
                    ? "bg-blue-500 text-white shadow-sm"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                }`}
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Nursing Level Selection */}
      <div className="mb-8 flex justify-center gap-4">
        {nursingLevels.map((level) => (
          <Button
            key={level.id}
            variant={selectedLevel === level.id ? "default" : "outline"}
            onClick={() => setSelectedLevel(level.id)}
            className="px-8 py-2 min-w-[100px]"
          >
            {level.label}
          </Button>
        ))}
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {filteredPackages.map((pkg) => {
          const getIconByType = (type: string) => {
            switch (type.toLowerCase()) {
              case 'hesi-a2': return <GraduationCap className="h-16 w-16 mx-auto mb-2 text-white" />;
              case 'nclex-rn': case 'nclex-pn': return <Stethoscope className="h-16 w-16 mx-auto mb-2 text-white" />;
              case 'teas': return <BookOpen className="h-16 w-16 mx-auto mb-2 text-white" />;
              case 'fundamentals': return <Heart className="h-16 w-16 mx-auto mb-2 text-white" />;
              case 'pharmacology': return <Pill className="h-16 w-16 mx-auto mb-2 text-white" />;
              default: return <Activity className="h-16 w-16 mx-auto mb-2 text-white" />;
            }
          };

          const getGradientColors = (type: string) => {
            switch (type.toLowerCase()) {
              case 'hesi-a2': return { from: 'purple-400', to: 'purple-600' };
              case 'nclex-rn': return { from: 'blue-500', to: 'blue-700' };
              case 'nclex-pn': return { from: 'indigo-400', to: 'indigo-600' };
              case 'teas': return { from: 'green-400', to: 'green-600' };
              case 'fundamentals': return { from: 'red-400', to: 'red-600' };
              case 'pharmacology': return { from: 'orange-400', to: 'orange-600' };
              default: return { from: 'blue-400', to: 'blue-600' };
            }
          };

          const colors = getGradientColors(pkg.id);

          return (
            <PackageCard
              key={pkg.id}
              id={pkg.id}
              title={pkg.title}
              description={pkg.description}
              imageIcon={getIconByType(pkg.id)}
              features={pkg.features}
              price={pkg.price}
              originalPrice={pkg.originalPrice}
              popular={pkg.popular}
              testimonial={pkg.testimonial}
              buttonText="View More Details"
              gradientFrom={colors.from}
              gradientTo={colors.to}
              onButtonClick={() => {
                // Handle test bank package selection
                window.location.href = `/checkout?package=${pkg.id}`;
              }}
            />
          );
        })}
      </div>

      {/* Stats Section */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Trusted by Thousands of Nursing Students</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Join the community of successful nurses who used our test banks
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">50,000+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Practice Questions</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Pass Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Students Served</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">4.9/5</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Average Rating</div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-12">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Your Success Journey?</h2>
        <p className="text-xl mb-8 opacity-90">
          Choose your test bank package and join thousands of successful nursing professionals
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary" className="px-8">
            Browse All Packages
          </Button>
          <Button size="lg" variant="outline" className="px-8 border-white text-blue-600 hover:bg-white hover:text-blue-700">
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
}