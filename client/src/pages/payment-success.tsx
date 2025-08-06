import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";
import { CheckCircle, BookOpen, Clock, Award } from "lucide-react";

export default function PaymentSuccess() {
  const [, setLocation] = useLocation();
  const [courseId, setCourseId] = useState<string | null>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const course = urlParams.get('courseId');
    setCourseId(course);
  }, []);

  const goToDashboard = () => {
    setLocation('/dashboard');
  };

  return (
    <div className="min-h-screen bg-brand-gray py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="shadow-lg border-green-200 bg-green-50">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-green-800">Payment Successful!</CardTitle>
            <p className="text-green-700">Your enrollment has been confirmed</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <p className="text-lg text-green-800 mb-2">
                Welcome to Prep for Nursing Exams!
              </p>
              <p className="text-green-700">
                You now have full access to our comprehensive nursing exam preparation materials.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-green-200">
              <h3 className="font-semibold text-green-800 mb-3">What's included in your package:</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center text-green-700">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Complete access to TEAS, NCLEX, and HESI study materials
                </li>
                <li className="flex items-center text-green-700">
                  <Clock className="h-4 w-4 mr-2" />
                  Unlimited practice questions and mock exams
                </li>
                <li className="flex items-center text-green-700">
                  <Award className="h-4 w-4 mr-2" />
                  Progress tracking and performance analytics
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-2">Next Steps:</h3>
              <p className="text-blue-700 text-sm mb-3">
                Start your nursing exam preparation journey today!
              </p>
              <Button 
                onClick={goToDashboard}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Go to Your Dashboard
              </Button>
            </div>

            <div className="text-center text-sm text-gray-600">
              <p>
                Need help getting started? Contact us at{" "}
                <a href="mailto:support@prepfornursingexams.com" className="text-brand-teal hover:underline">
                  support@prepfornursingexams.com
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}