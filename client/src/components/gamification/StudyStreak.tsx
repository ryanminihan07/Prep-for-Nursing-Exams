import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Flame, Trophy } from "lucide-react";

interface StudyStreakProps {
  currentStreak: number;
  longestStreak: number;
  lastStudyDate?: string;
  studyDates: string[]; // Array of dates in YYYY-MM-DD format
}

export default function StudyStreak({
  currentStreak,
  longestStreak,
  lastStudyDate,
  studyDates
}: StudyStreakProps) {
  const today = new Date();
  const isStudiedToday = lastStudyDate === today.toISOString().split('T')[0];
  
  // Generate calendar grid for current month
  const generateCalendarDays = () => {
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const current = new Date(startDate);
    
    for (let i = 0; i < 42; i++) { // 6 weeks
      const dateStr = current.toISOString().split('T')[0];
      const isCurrentMonth = current.getMonth() === month;
      const isToday = current.toDateString() === today.toDateString();
      const hasStudied = studyDates.includes(dateStr);
      
      days.push({
        date: new Date(current),
        dateStr,
        day: current.getDate(),
        isCurrentMonth,
        isToday,
        hasStudied
      });
      
      current.setDate(current.getDate() + 1);
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getStreakMessage = () => {
    if (currentStreak === 0) {
      return "Start your study streak today!";
    } else if (currentStreak === 1) {
      return "Great start! Keep it going!";
    } else if (currentStreak < 7) {
      return `${currentStreak} days strong! You're building momentum!`;
    } else if (currentStreak < 30) {
      return `${currentStreak} days! You're on fire! 🔥`;
    } else {
      return `${currentStreak} days! You're a study champion! 🏆`;
    }
  };

  return (
    <div className="space-y-4">
      {/* Streak Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Flame className="h-5 w-5 text-orange-500" />
            <span>Study Streak</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500">{currentStreak}</div>
              <div className="text-sm text-gray-600">Current Streak</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-500 flex items-center">
                <Trophy className="h-6 w-6 mr-1" />
                {longestStreak}
              </div>
              <div className="text-sm text-gray-600">Best Streak</div>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-gray-700 font-medium">{getStreakMessage()}</p>
            {isStudiedToday && (
              <Badge className="mt-2 bg-green-100 text-green-800">
                ✅ Studied today!
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Calendar View */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-blue-500" />
            <span>Study Calendar</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {/* Week day headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map(day => (
                <div key={day} className="text-center text-xs font-medium text-gray-500 p-1">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, index) => (
                <div
                  key={index}
                  className={`
                    relative aspect-square flex items-center justify-center text-sm rounded
                    transition-colors duration-200
                    ${day.isCurrentMonth 
                      ? day.hasStudied
                        ? 'bg-green-500 text-white font-semibold'
                        : day.isToday
                          ? 'bg-blue-100 text-blue-600 font-semibold border-2 border-blue-300'
                          : 'text-gray-700 hover:bg-gray-100'
                      : 'text-gray-300'
                    }
                  `}
                >
                  {day.day}
                  {day.hasStudied && (
                    <div className="absolute top-0 right-0 w-2 h-2 bg-green-300 rounded-full" />
                  )}
                </div>
              ))}
            </div>
            
            {/* Legend */}
            <div className="flex items-center space-x-4 text-xs text-gray-600 mt-4 pt-2 border-t">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-green-500 rounded" />
                <span>Study day</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-blue-100 border-2 border-blue-300 rounded" />
                <span>Today</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}