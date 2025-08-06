import { Route, Switch } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import HeaderNaxlex from "@/components/layout/header-naxlex";
import Footer from "@/components/layout/footer";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Quiz from "@/pages/quiz";
import CourseDetail from "@/pages/course-detail";
import Login from "@/pages/login";
import About from "@/pages/about";
import Register from "@/pages/register";
import Blog from "@/pages/blog";
import BlogPost from "@/pages/blog-post";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col">
        <HeaderNaxlex />
        <main className="flex-grow">
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/dashboard" component={Dashboard} />
            <Route path="/quiz/:quizId" component={Quiz} />
            <Route path="/course/:courseId" component={CourseDetail} />
            <Route path="/login" component={Login} />
            <Route path="/about" component={About} />
            <Route path="/register" component={Register} />
            <Route path="/blog" component={Blog} />
            <Route path="/blog/:slug" component={BlogPost} />
            <Route path="/privacy-policy" component={PrivacyPolicy} />
            <Route path="/terms-of-service" component={TermsOfService} />
            <Route component={NotFound} />
          </Switch>
        </main>
        <Footer />
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}

export default App;