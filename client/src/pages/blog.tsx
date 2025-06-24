import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const blogPosts = [
  {
    id: 1,
    title: "75 Essential NCLEX-RN Practice Questions with Detailed Explanations",
    excerpt: "Master the most challenging NCLEX-RN concepts with these expert-selected practice questions. Each question includes comprehensive explanations and test-taking strategies.",
    content: "Complete guide covering pharmacology, medical-surgical nursing, and critical thinking questions that frequently appear on the NCLEX-RN exam.",
    author: "Dr. Sarah Johnson, RN, MSN",
    publishDate: "2024-12-20",
    readTime: "15 min read",
    category: "NCLEX Practice",
    tags: ["NCLEX-RN", "Practice Questions", "Study Guide"],
    featured: true,
    slug: "75-essential-nclex-rn-practice-questions"
  },
  {
    id: 2,
    title: "TEAS 7 Study Guide: Complete Preparation Strategy for 2024",
    excerpt: "Everything you need to know about the TEAS 7 exam including study timeline, content breakdown, and proven strategies for achieving high scores.",
    content: "Comprehensive preparation guide covering all four TEAS 7 sections: Reading, Mathematics, Science, and English Language Usage.",
    author: "Prof. Michael Chen, PhD",
    publishDate: "2024-12-18",
    readTime: "20 min read", 
    category: "TEAS Preparation",
    tags: ["TEAS 7", "Study Strategy", "Exam Prep"],
    featured: true,
    slug: "teas-7-complete-study-guide-2024"
  },
  {
    id: 3,
    title: "HESI A2 Math: Common Question Types and Step-by-Step Solutions",
    excerpt: "Overcome math anxiety with our comprehensive guide to HESI A2 mathematics. Includes practice problems for fractions, decimals, percentages, and dosage calculations.",
    content: "Master HESI A2 math concepts with detailed explanations, practice questions, and calculator tips for nursing entrance exam success.",
    author: "Jennifer Martinez, RN, BSN",
    publishDate: "2024-12-15",
    readTime: "12 min read",
    category: "HESI Preparation", 
    tags: ["HESI A2", "Mathematics", "Dosage Calculations"],
    featured: false,
    slug: "hesi-a2-math-question-types-solutions"
  },
  {
    id: 4,
    title: "Nursing School Success: From NCLEX to Career Excellence",
    excerpt: "Navigate your nursing education journey with proven strategies for academic success, clinical rotations, and NCLEX preparation.",
    content: "Complete roadmap for nursing students covering study techniques, time management, clinical skills, and career preparation.",
    author: "Dr. Lisa Thompson, RN, DNP",
    publishDate: "2024-12-12",
    readTime: "18 min read",
    category: "Nursing Education",
    tags: ["Nursing School", "Career Planning", "Student Success"],
    featured: false,
    slug: "nursing-school-success-nclex-to-career"
  },
  {
    id: 5,
    title: "NCLEX-RN vs NCLEX-PN: Key Differences and Preparation Strategies",
    excerpt: "Understand the critical differences between NCLEX-RN and NCLEX-PN exams, including content focus, question types, and targeted study approaches.",
    content: "Detailed comparison of registered nurse vs practical nurse licensing exams with specific preparation recommendations for each.",
    author: "Robert Kim, RN, MSN, CCRN",
    publishDate: "2024-12-10",
    readTime: "14 min read",
    category: "NCLEX Comparison",
    tags: ["NCLEX-RN", "NCLEX-PN", "Exam Comparison"],
    featured: false,
    slug: "nclex-rn-vs-nclex-pn-differences-strategies"
  },
  {
    id: 6,
    title: "Pharmacology for NCLEX: Top 200 Medications Every Nurse Must Know",
    excerpt: "Master essential pharmacology concepts with our comprehensive guide to the most frequently tested medications on the NCLEX examination.",
    content: "Complete pharmacology review covering drug classifications, mechanisms of action, side effects, and nursing considerations for NCLEX success.",
    author: "Dr. Amanda Foster, PharmD, RN",
    publishDate: "2024-12-08",
    readTime: "25 min read",
    category: "Pharmacology",
    tags: ["Pharmacology", "NCLEX", "Medications"],
    featured: false,
    slug: "pharmacology-nclex-top-200-medications"
  }
];

const categories = ["All", "NCLEX Practice", "TEAS Preparation", "HESI Preparation", "Nursing Education", "Pharmacology"];

export default function Blog() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* SEO Optimized Header */}
      <section className="mesh-background-div relative py-24 overflow-hidden">
        <div className="mesh-hero-gradient h-100">
          <div className="container-lg d-flex flex-row gap-4" style={{ marginTop: '95px' }}>
            <div className="col-lg-12 d-flex flex-column d-lg-flex align-items-center justify-content-center h-100 my-5 text-center">
              <h1 className="mesh-page-title animate__slideDownSlightly text-white">
                Nursing Exam <span className="text-warning text-lowercase">Study Guides</span> & Tips
              </h1>
              <p className="mesh-page-description my-3 animate__slideUpSlightly text-white max-w-4xl">
                Expert-written articles, study strategies, and practice resources to help you pass NCLEX, TEAS, HESI, and nursing school exams.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((category) => (
            <Button
              key={category}
              variant={category === "All" ? "default" : "outline"}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Featured Posts */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Featured Study Guides
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {blogPosts.filter(post => post.featured).map((post) => (
              <Card key={post.id} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.publishDate).toLocaleDateString()}
                    </span>
                  </div>
                  <CardTitle className="text-xl leading-tight hover:text-blue-600 transition-colors">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {post.author.split(',')[0]}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <Link href={`/blog/${post.slug}`}>
                      <Button variant="ghost" size="sm" className="group">
                        Read More
                        <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* All Posts */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Latest Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Card key={post.id} className="shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">{post.category}</Badge>
                    <span className="text-xs text-gray-500">
                      {new Date(post.publishDate).toLocaleDateString()}
                    </span>
                  </div>
                  <CardTitle className="text-lg leading-tight hover:text-blue-600 transition-colors line-clamp-2">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                    <Link href={`/blog/${post.slug}`}>
                      <Button variant="ghost" size="sm" className="text-xs">
                        Read More
                      </Button>
                    </Link>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* SEO Content Section */}
        <section className="mt-16 bg-white dark:bg-gray-800 rounded-lg p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Your Complete Guide to Nursing Exam Success
          </h2>
          <div className="prose max-w-none text-gray-600 dark:text-gray-300">
            <p className="mb-4">
              Nursing Exams Centre provides comprehensive study resources for aspiring nurses preparing for critical licensing and entrance examinations. Our expert-created content covers all major nursing exams including NCLEX-RN, NCLEX-PN, TEAS 7, and HESI A2.
            </p>
            <p className="mb-4">
              Our study guides are developed by experienced nursing educators and licensed professionals who understand the challenges students face. Each article includes evidence-based strategies, practice questions, and real-world applications to ensure thorough preparation.
            </p>
            
            <h3 className="text-xl font-semibold mt-6 mb-3 text-gray-900 dark:text-white">Featured Study Topics</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>NCLEX-RN practice questions with detailed rationales</li>
              <li>TEAS 7 comprehensive study strategies and content review</li>
              <li>HESI A2 mathematics and science preparation guides</li>
              <li>Pharmacology essentials for nursing students</li>
              <li>Critical thinking and clinical reasoning development</li>
              <li>Test-taking strategies and exam anxiety management</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3 text-gray-900 dark:text-white">Why Choose Our Study Resources</h3>
            <p className="mb-4">
              Our commitment to excellence in nursing education drives everything we do. We continuously update our content to reflect the latest exam changes and healthcare developments. With over 5,000 practice questions and study materials, we've helped thousands of students achieve their nursing career goals.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}