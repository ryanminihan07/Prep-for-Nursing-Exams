import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PackageCard from "@/components/PackageCard";
import { BookOpen, Clock, Users, Stethoscope, Heart, Brain } from "lucide-react";
import type { Course } from "@shared/schema";

export default function Courses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");

  const { data: courses = [], isLoading, error } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || course.category === selectedCategory;
    const matchesLevel = selectedLevel === "all" || course.level === selectedLevel;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const categories = Array.from(new Set(courses.map(course => course.category)));
  const levels = Array.from(new Set(courses.map(course => course.level)));

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Error Loading Courses</h2>
          <p className="text-gray-600">Unable to load courses. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-neutral-dark mb-4">Nursing Courses</h1>
          <p className="text-xl text-gray-600">Comprehensive nursing education for every stage of your career</p>
        </div>

        {/* Search and Filter */}
        <div className="card-gradient-blue rounded-lg p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="col-span-2">
              <Input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All Specialties" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specialties</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="All Levels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  {levels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden">
                <div className="w-full h-48 bg-gray-200 animate-pulse" />
                <CardContent className="p-6">
                  <div className="h-4 bg-gray-200 animate-pulse rounded mb-2" />
                  <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4 mb-4" />
                  <div className="flex justify-between">
                    <div className="h-6 bg-gray-200 animate-pulse rounded w-20" />
                    <div className="h-8 bg-gray-200 animate-pulse rounded w-24" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No courses found</h3>
            <p className="text-gray-500">Try adjusting your search criteria or browse all courses.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredCourses.map((course) => {
              // Convert course data to PackageCard format
              const features = Array.isArray(course.features) 
                ? course.features as string[]
                : [
                    `${course.duration} hours of comprehensive content`,
                    `Expert instruction from ${course.instructorName}`,
                    `${course.level} level nursing education`,
                    "Interactive learning modules and assessments"
                  ];

              const getIconByCategory = (category: string) => {
                switch (category.toLowerCase()) {
                  case 'nclex': return <Stethoscope className="h-16 w-16 mx-auto mb-2 text-white" />;
                  case 'fundamentals': return <BookOpen className="h-16 w-16 mx-auto mb-2 text-white" />;
                  case 'medical surgical': return <Heart className="h-16 w-16 mx-auto mb-2 text-white" />;
                  case 'mental health': return <Brain className="h-16 w-16 mx-auto mb-2 text-white" />;
                  default: return <BookOpen className="h-16 w-16 mx-auto mb-2 text-white" />;
                }
              };

              const getGradientColors = (category: string) => {
                switch (category.toLowerCase()) {
                  case 'nclex': return { from: 'blue-500', to: 'blue-700' };
                  case 'fundamentals': return { from: 'green-400', to: 'green-600' };
                  case 'medical surgical': return { from: 'red-400', to: 'red-600' };
                  case 'mental health': return { from: 'purple-400', to: 'purple-600' };
                  default: return { from: 'blue-400', to: 'blue-600' };
                }
              };

              const colors = getGradientColors(course.category);

              return (
                <PackageCard
                  key={course.id}
                  id={course.id.toString()}
                  title={course.title}
                  description={course.shortDescription}
                  imageIcon={getIconByCategory(course.category)}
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
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
