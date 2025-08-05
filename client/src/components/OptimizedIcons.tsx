// Optimized icon imports - only load what's needed
// This reduces lucide-react bundle size significantly

// Landing page icons (critical)
export { 
  ArrowRight, 
  CheckCircle, 
  Clock, 
  Shield, 
  Target, 
  Star,
  Users,
  BookOpen,
  Trophy
} from "lucide-react";

// Dashboard icons (lazy loaded)
export const DashboardIcons = {
  async BarChart() {
    const { BarChart3 } = await import("lucide-react");
    return BarChart3;
  },
  async TrendingUp() {
    const { TrendingUp } = await import("lucide-react");
    return TrendingUp;
  },
  async Calendar() {
    const { Calendar } = await import("lucide-react");
    return Calendar;
  }
};

// Practice icons (lazy loaded) 
export const PracticeIcons = {
  async Brain() {
    const { Brain } = await import("lucide-react");
    return Brain;
  },
  async FileText() {
    const { FileText } = await import("lucide-react");
    return FileText;
  },
  async Lightbulb() {
    const { Lightbulb } = await import("lucide-react");
    return Lightbulb;
  }
};

// Admin icons (lazy loaded)
export const AdminIcons = {
  async Settings() {
    const { Settings } = await import("lucide-react");
    return Settings;
  },
  async Database() {
    const { Database } = await import("lucide-react");
    return Database;
  },
  async Upload() {
    const { Upload } = await import("lucide-react");
    return Upload;
  }
};

// Icon loading utility
export const loadIconAsync = async (iconName: string, iconSet: any) => {
  if (iconSet[iconName]) {
    return await iconSet[iconName]();
  }
  throw new Error(`Icon ${iconName} not found in set`);
};

export default {
  DashboardIcons,
  PracticeIcons, 
  AdminIcons,
  loadIconAsync
};