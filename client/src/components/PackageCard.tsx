import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Star, BookOpen, Clock, Users, Trophy } from "lucide-react";

interface PackageCardProps {
  id: string;
  title: string;
  description: string;
  image?: string;
  imageIcon?: React.ReactNode;
  features: string[];
  testimonial?: {
    name: string;
    role: string;
    rating: number;
    comment: string;
  };
  price: number;
  originalPrice?: number;
  popular?: boolean;
  buttonText?: string;
  onButtonClick?: () => void;
  gradientFrom?: string;
  gradientTo?: string;
  stats?: {
    duration?: string;
    students?: number;
    lessons?: number;
  };
}

export default function PackageCard({
  id,
  title,
  description,
  image,
  imageIcon,
  features,
  testimonial,
  price,
  originalPrice,
  popular = false,
  buttonText = "View More Details",
  onButtonClick,
  gradientFrom = "blue-400",
  gradientTo = "blue-600",
  stats
}: PackageCardProps) {
  const handleButtonClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else {
      // Default action - could navigate to course detail or checkout
      window.location.href = `/courses/${id}`;
    }
  };

  return (
    <Card className="overflow-hidden border-2 hover:shadow-lg transition-all duration-300 group">
      <div className="flex flex-col lg:flex-row">
        {/* Image/Visual Section */}
        <div className={`lg:w-2/5 relative bg-gradient-to-br from-${gradientFrom} to-${gradientTo} p-8 flex items-center justify-center`}>
          <div className="text-center text-white">
            <h3 className="text-3xl font-bold mb-4">{title}</h3>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              {imageIcon || <BookOpen className="h-16 w-16 mx-auto mb-2 text-white" />}
              <p className="text-sm opacity-90">Comprehensive Study Materials</p>
            </div>
            
            {/* Stats */}
            {stats && (
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                {stats.duration && (
                  <div className="bg-white/10 rounded p-2">
                    <Clock className="h-4 w-4 mx-auto mb-1" />
                    <div>{stats.duration}</div>
                  </div>
                )}
                {stats.students && (
                  <div className="bg-white/10 rounded p-2">
                    <Users className="h-4 w-4 mx-auto mb-1" />
                    <div>{stats.students.toLocaleString()}</div>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {popular && (
            <Badge className="absolute top-4 right-4 bg-yellow-500 text-yellow-900">
              Most Popular
            </Badge>
          )}
        </div>

        {/* Content Section */}
        <CardContent className="lg:w-3/5 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold group-hover:text-blue-600 transition-colors">
                {title}
              </h2>
              <div className="text-right">
                {originalPrice && (
                  <div className="text-sm text-gray-500 line-through">
                    ${(originalPrice / 100).toFixed(2)}
                  </div>
                )}
                <div className="text-xl font-bold text-blue-600">
                  ${(price / 100).toFixed(2)}
                </div>
                {originalPrice && (
                  <Badge variant="destructive" className="mt-1">
                    Save {Math.round(((originalPrice - price) / originalPrice) * 100)}%
                  </Badge>
                )}
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>

            <div className="space-y-3 mb-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700 dark:text-gray-300">{feature}</p>
                </div>
              ))}
            </div>

            <Button 
              className="w-full mb-6 bg-blue-500 hover:bg-blue-600 text-white group-hover:shadow-md transition-all"
              onClick={handleButtonClick}
            >
              {buttonText}
            </Button>
          </div>

          {/* Testimonial */}
          {testimonial && (
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm">{testimonial.name}</span>
                    <span className="text-xs text-gray-500">{testimonial.role}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                    "{testimonial.comment}"
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Additional Stats */}
          {stats && stats.lessons && (
            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="flex items-center justify-center gap-2 text-blue-700 dark:text-blue-300">
                <Trophy className="h-4 w-4" />
                <span className="text-sm font-medium">{stats.lessons} Lessons Included</span>
              </div>
            </div>
          )}
        </CardContent>
      </div>
    </Card>
  );
}