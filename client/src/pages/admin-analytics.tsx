import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, Users, Target, Clock, Award } from "lucide-react";

export default function AdminAnalytics() {
  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Analytics & Performance</h1>
          <p className="text-gray-400">Track student performance and platform usage</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Questions Answered</p>
                  <p className="text-2xl font-bold text-white">1,247</p>
                  <p className="text-xs text-green-400">+15% this week</p>
                </div>
                <Target className="h-8 w-8 text-teal-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Average Score</p>
                  <p className="text-2xl font-bold text-white">78%</p>
                  <p className="text-xs text-green-400">+5% improvement</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Study Time</p>
                  <p className="text-2xl font-bold text-white">42h</p>
                  <p className="text-xs text-gray-400">Total this month</p>
                </div>
                <Clock className="h-8 w-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance by Topic */}
        <Card className="bg-slate-800 border-slate-700 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Performance by Topic
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { topic: "Numbers and Operations", score: 85, attempts: 234 },
                { topic: "Algebra", score: 72, attempts: 189 },
                { topic: "Geometry", score: 68, attempts: 156 },
                { topic: "Statistics", score: 79, attempts: 145 },
                { topic: "Probability", score: 74, attempts: 123 },
                { topic: "Measurement", score: 81, attempts: 112 }
              ].map((item) => (
                <div key={item.topic} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                  <div className="flex-1">
                    <h4 className="text-white font-medium">{item.topic}</h4>
                    <p className="text-sm text-gray-400">{item.attempts} attempts</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-32 bg-slate-600 rounded-full h-2">
                      <div 
                        className="bg-teal-400 h-2 rounded-full" 
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                    <Badge 
                      className={`${
                        item.score >= 80 ? 'bg-green-500' : 
                        item.score >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                      } text-white`}
                    >
                      {item.score}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { user: "Sarah J.", action: "Completed Practice Test 3", score: "85%", time: "2 hours ago" },
                { user: "John D.", action: "Started Algebra section", score: "—", time: "4 hours ago" },
                { user: "Mike R.", action: "Completed Practice Test 1", score: "92%", time: "6 hours ago" },
                { user: "Lisa K.", action: "Viewed explanation for Q47", score: "—", time: "8 hours ago" }
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 border-b border-slate-700 last:border-b-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {activity.user.split(' ')[0][0]}{activity.user.split(' ')[1][0]}
                      </span>
                    </div>
                    <div>
                      <p className="text-white text-sm">{activity.user} {activity.action}</p>
                      <p className="text-gray-400 text-xs">{activity.time}</p>
                    </div>
                  </div>
                  {activity.score !== "—" && (
                    <Badge className="bg-teal-600 text-white">
                      {activity.score}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}