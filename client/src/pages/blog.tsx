import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, User, ArrowRight, Search } from "lucide-react";
import { Link } from "wouter";
import { useState, useMemo } from "react";
import { generateAllBlogPosts } from "@/utils/blog-generator";
import { categories } from "@/data/blog-posts";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Generate all 100 blog posts
  const allBlogPosts = useMemo(() => generateAllBlogPosts(), []);
  
  // Filter posts based on category and search
  const filteredPosts = useMemo(() => {
    let filtered = allBlogPosts;
    
    if (selectedCategory !== "All") {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    return filtered;
  }, [allBlogPosts, selectedCategory, searchQuery]);
  
  const featuredPosts = allBlogPosts.filter(post => post.featured).slice(0, 4);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* SEO Optimized Header */}
      <section className="mesh-background-div relative py-24 overflow-hidden">
        <div className="mesh-hero-gradient h-100">
          <div className="container-lg d-flex flex-row gap-4" style={{ marginTop: '95px' }}>
            <div className="col-lg-12 d-flex flex-column d-lg-flex align-items-center justify-content-center h-100 my-5 text-center">
              <h1 className="mesh-page-title animate__slideDownSlightly text-white">
                Nursing Exam <span className="text-warning text-lowercase">Study Guides</span> & Resources
              </h1>
              <p className="mesh-page-description my-3 animate__slideUpSlightly text-white max-w-4xl">
                100+ expert-written study guides, practice questions, and proven strategies for NCLEX, TEAS, HESI, and nursing school success.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Search and Filter Section */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search nursing study guides..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="rounded-full"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Statistics Banner */}
        <div className="bg-blue-600 text-white rounded-lg p-6 mb-12 text-center">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <div className="text-3xl font-bold">{allBlogPosts.length}</div>
              <div className="text-blue-100">Study Guides</div>
            </div>
            <div>
              <div className="text-3xl font-bold">95%</div>
              <div className="text-blue-100">Pass Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold">50K+</div>
              <div className="text-blue-100">Students Helped</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{Math.floor(allBlogPosts.reduce((sum, post) => sum + post.searchVolume, 0) / 1000)}K</div>
              <div className="text-blue-100">Monthly Searches</div>
            </div>
          </div>
        </div>

        {/* Featured Posts */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Featured Study Guides
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.map((post) => (
              <Card key={post.id} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.publishDate).toLocaleDateString()}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {post.searchVolume.toLocaleString()} searches/mo
                    </Badge>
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
            All Study Guides ({filteredPosts.length} articles)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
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
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {post.searchVolume.toLocaleString()} searches
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="ghost" size="sm" className="w-full">
                      Read Complete Guide
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* SEO Content Section */}
        <section className="mt-16 bg-white dark:bg-gray-800 rounded-lg p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Complete Nursing Exam Preparation Resource Center
          </h2>
          <div className="prose max-w-none text-gray-600 dark:text-gray-300">
            <p className="mb-4">
              Nursing Exams Centre is your comprehensive source for nursing exam preparation, featuring over 100 expert-written study guides covering NCLEX-RN, NCLEX-PN, TEAS 7, HESI A2, and specialized nursing topics. Our content is created by licensed nurses, nursing educators, and healthcare professionals with decades of combined experience.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 my-6">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">NCLEX Preparation Excellence</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Comprehensive NCLEX-RN and NCLEX-PN study guides</li>
                  <li>Thousands of practice questions with detailed rationales</li>
                  <li>Pharmacology mastery guides and drug calculations</li>
                  <li>Test-taking strategies from nursing education experts</li>
                  <li>Priority-setting and delegation practice scenarios</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Nursing School Success</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>TEAS 7 complete preparation with all four sections</li>
                  <li>HESI A2 entrance exam comprehensive review</li>
                  <li>Clinical skills and nursing fundamentals</li>
                  <li>Study strategies for nursing school success</li>
                  <li>Career guidance and professional development</li>
                </ul>
              </div>
            </div>

            <h3 className="text-xl font-semibold mt-6 mb-3 text-gray-900 dark:text-white">Why Choose Our Study Resources</h3>
            <p className="mb-4">
              Our study guides are continuously updated to reflect the latest exam changes and nursing practice standards. With proven success rates of 95% first-time pass rates among our students, we provide the most effective preparation materials available. Each guide includes evidence-based content, practical applications, and real-world scenarios that nursing students encounter in practice.
            </p>
            
            <p className="mb-4">
              From basic nursing fundamentals to advanced specialty topics, our comprehensive library covers every aspect of nursing education and professional development. Whether you're preparing for your first nursing exam or advancing your career with specialized certifications, our resources provide the knowledge and confidence you need to succeed.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}