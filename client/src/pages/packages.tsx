import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import PackageCard from "@/components/PackageCard";
import { 
  BookOpen, 
  GraduationCap, 
  Stethoscope, 
  Heart, 
  Brain, 
  Pill, 
  Activity,
  Clock,
  Users,
  Star,
  TrendingUp
} from "lucide-react";
import type { Course } from "@shared/schema";

// Test bank packages data
const testBankPackages = [
  {
    id: "hesi-a2",
    title: "HESI A2",
    description: "Get fully prepared for the HESI A2 exam with our comprehensive study materials.",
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
    popular: true,
    type: "test-bank"
  },
  {
    id: "nclex-rn",
    title: "NCLEX-RN",
    description: "Complete NCLEX-RN preparation with comprehensive practice questions and detailed explanations.",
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
    originalPrice: 8999,
    type: "test-bank"
  },
  {
    id: "teas",
    title: "TEAS",
    description: "Complete TEAS exam preparation covering all four subject areas with practice tests.",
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
    originalPrice: 4499,
    type: "test-bank"
  }
];

export default function Packages() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: courses = [], isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const getIconByType = (type: string, category?: string) => {
    if (type === "test-bank") {
      switch (category?.toLowerCase()) {
        case 'hesi-a2': return <GraduationCap className="h-16 w-16 mx-auto mb-2 text-white" />;
        case 'nclex-rn': case 'nclex-pn': return <Stethoscope className="h-16 w-16 mx-auto mb-2 text-white" />;
        case 'teas': return <BookOpen className="h-16 w-16 mx-auto mb-2 text-white" />;
        default: return <Activity className="h-16 w-16 mx-auto mb-2 text-white" />;
      }
    } else {
      switch (category?.toLowerCase()) {
        case 'nclex': return <Stethoscope className="h-16 w-16 mx-auto mb-2 text-white" />;
        case 'fundamentals': return <BookOpen className="h-16 w-16 mx-auto mb-2 text-white" />;
        case 'medical surgical': return <Heart className="h-16 w-16 mx-auto mb-2 text-white" />;
        case 'mental health': return <Brain className="h-16 w-16 mx-auto mb-2 text-white" />;
        default: return <BookOpen className="h-16 w-16 mx-auto mb-2 text-white" />;
      }
    }
  };

  const getGradientColors = (type: string, category?: string) => {
    if (type === "test-bank") {
      switch (category?.toLowerCase()) {
        case 'hesi-a2': return { from: 'purple-400', to: 'purple-600' };
        case 'nclex-rn': return { from: 'blue-500', to: 'blue-700' };
        case 'teas': return { from: 'green-400', to: 'green-600' };
        default: return { from: 'blue-400', to: 'blue-600' };
      }
    } else {
      switch (category?.toLowerCase()) {
        case 'nclex': return { from: 'blue-500', to: 'blue-700' };
        case 'fundamentals': return { from: 'green-400', to: 'green-600' };
        case 'medical surgical': return { from: 'red-400', to: 'red-600' };
        case 'mental health': return { from: 'purple-400', to: 'purple-600' };
        default: return { from: 'blue-400', to: 'blue-600' };
      }
    }
  };

  const filteredCourses = courses.filter(course => {
    if (selectedCategory === "all") return true;
    return course.category.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  const filteredTestBanks = testBankPackages.filter(pkg => {
    if (selectedCategory === "all") return true;
    return pkg.id.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Nursing Education Packages</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Choose from our comprehensive collection of nursing courses and test preparation materials. 
          Everything you need to succeed in your nursing education and career.
        </p>
      </div>

      {/* Package Categories */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full mb-12">
        <TabsList className="grid w-full grid-cols-5 h-auto p-1 bg-gray-100 dark:bg-gray-800">
          <TabsTrigger
            value="all"
            className={`px-4 py-3 text-sm font-medium rounded-md transition-all ${
              selectedCategory === "all"
                ? "bg-blue-500 text-white shadow-sm"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            }`}
          >
            All Packages
          </TabsTrigger>
          <TabsTrigger
            value="nclex"
            className={`px-4 py-3 text-sm font-medium rounded-md transition-all ${
              selectedCategory === "nclex"
                ? "bg-blue-500 text-white shadow-sm"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            }`}
          >
            NCLEX Prep
          </TabsTrigger>
          <TabsTrigger
            value="hesi"
            className={`px-4 py-3 text-sm font-medium rounded-md transition-all ${
              selectedCategory === "hesi"
                ? "bg-blue-500 text-white shadow-sm"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            }`}
          >
            HESI
          </TabsTrigger>
          <TabsTrigger
            value="teas"
            className={`px-4 py-3 text-sm font-medium rounded-md transition-all ${
              selectedCategory === "teas"
                ? "bg-blue-500 text-white shadow-sm"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            }`}
          >
            TEAS
          </TabsTrigger>
          <TabsTrigger
            value="fundamentals"
            className={`px-4 py-3 text-sm font-medium rounded-md transition-all ${
              selectedCategory === "fundamentals"
                ? "bg-blue-500 text-white shadow-sm"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            }`}
          >
            Courses
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Test Banks Section */}
      {(selectedCategory === "all" || selectedCategory === "nclex" || selectedCategory === "hesi" || selectedCategory === "teas") && (
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-2">Test Banks & Exam Prep</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Comprehensive test preparation materials with thousands of practice questions
              </p>
            </div>
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
              95% Pass Rate
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredTestBanks.map((pkg) => {
              const colors = getGradientColors("test-bank", pkg.id);
              return (
                <PackageCard
                  key={pkg.id}
                  id={pkg.id}
                  title={pkg.title}
                  description={pkg.description}
                  imageIcon={getIconByType("test-bank", pkg.id)}
                  features={pkg.features}
                  price={pkg.price}
                  originalPrice={pkg.originalPrice}
                  popular={pkg.popular}
                  testimonial={pkg.testimonial}
                  buttonText="Start Preparation"
                  gradientFrom={colors.from}
                  gradientTo={colors.to}
                  onButtonClick={() => {
                    window.location.href = `/test-banks`;
                  }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Courses Section */}
      {(selectedCategory === "all" || selectedCategory === "fundamentals" || selectedCategory === "nclex") && !isLoading && (
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-2">Nursing Courses</h2>
              <p className="text-gray-600 dark:text-gray-400">
                In-depth nursing education courses with expert instruction and interactive content
              </p>
            </div>
            <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
              Expert Led
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredCourses.slice(0, 4).map((course) => {
              const features = Array.isArray(course.features) 
                ? course.features as string[]
                : [
                    `${course.duration} hours of comprehensive content`,
                    `Expert instruction from ${course.instructorName}`,
                    `${course.level} level nursing education`,
                    "Interactive learning modules and assessments"
                  ];

              const colors = getGradientColors("course", course.category);

              return (
                <PackageCard
                  key={course.id}
                  id={course.id.toString()}
                  title={course.title}
                  description={course.shortDescription}
                  imageIcon={getIconByType("course", course.category)}
                  features={features}
                  price={course.price}
                  buttonText="Enroll Now"
                  gradientFrom={colors.from}
                  gradientTo={colors.to}
                  stats={{
                    duration: `${course.duration}h`,
                    students: course.studentCount,
                    lessons: Array.isArray(course.modules) ? course.modules.length : 12
                  }}
                  testimonial={{
                    name: "Sarah M.",
                    role: "Nursing Student",
                    rating: 5,
                    comment: `This ${course.category} course helped me excel in my studies with clear explanations and practical examples.`
                  }}
                  onButtonClick={() => {
                    window.location.href = `/courses/${course.id}`;
                  }}
                />
              );
            })}
          </div>
          
          {filteredCourses.length > 4 && (
            <div className="text-center mt-8">
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.location.href = '/courses'}
              >
                View All Courses ({filteredCourses.length})
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Why Choose Our Packages?</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Trusted by thousands of nursing students and professionals worldwide
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">50,000+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Practice Questions</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Pass Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">10,000+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Students Served</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-600 mb-2">4.9/5</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Average Rating</div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-12">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Your Success Journey?</h2>
        <p className="text-xl mb-8 opacity-90">
          Choose your package and join thousands of successful nursing professionals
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