// Separate charts component to reduce main bundle size
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface ChartsProps {
  progressData: any[];
  categoryPerformance: any[];
  COLORS: string[];
}

export default function PerformanceCharts({ progressData, categoryPerformance, COLORS }: ChartsProps) {
  return (
    <>
      {/* Progress Chart */}
      <Card className="shadow-lg border-gray-200">
        <CardHeader>
          <h3 className="text-lg font-semibold text-brand-navy">Weekly Progress</h3>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="date" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#2C7BE5" 
                strokeWidth={2}
                dot={{ fill: '#2C7BE5', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Category Performance Chart */}
      <Card className="shadow-lg border-gray-200">
        <CardHeader>
          <h3 className="text-lg font-semibold text-brand-navy">Performance by Category</h3>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="name" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Legend />
              <Bar dataKey="score" fill="#00BFA6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </>
  );
}

// Export the recharts components for use in the main file if needed
export { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer };