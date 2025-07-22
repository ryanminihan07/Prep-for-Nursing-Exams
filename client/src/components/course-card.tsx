import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import type { Course } from "@shared/schema";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const { currentTheme } = useTheme();
  
  const formatPrice = (priceInCents: number) => {
    return `$${(priceInCents / 100).toFixed(0)}/month`;
  };

  const formatRating = (rating: number) => {
    return (rating / 10).toFixed(1);
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
      <Link href={`/courses/${course.id}`}>
        <div className="relative">
          <img 
            src={course.imageUrl}
            alt={course.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-4 left-4">
            <Badge variant="secondary" className="bg-medical-blue text-white">
              {course.category}
            </Badge>
          </div>
          <div className="absolute top-4 right-4 flex items-center bg-white/90 rounded-full px-2 py-1">
            <Star className="h-4 w-4 text-yellow-500 mr-1" />
            <span className="text-sm font-medium">{formatRating(course.rating)}</span>
          </div>
        </div>
      </Link>
      
      <CardContent className="p-6">
        <div className="mb-4">
          <Link href={`/courses/${course.id}`}>
            <h3 className="text-xl font-semibold theme-text mb-2 hover:text-medical-blue transition-colors">
              {course.title}
            </h3>
          </Link>
          <p className="theme-text-secondary text-sm line-clamp-2">{course.shortDescription}</p>
        </div>
        
        <div className="flex items-center justify-between mb-4 text-sm theme-text-secondary">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            <span>{course.duration} hours</span>
          </div>
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            <span>{course.studentCount.toLocaleString()} students</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-success-green">
            {formatPrice(course.price)}
          </span>
          <Button className="bg-medical-blue hover:bg-deep-blue">
            Enroll Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
