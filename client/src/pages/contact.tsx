import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "Message sent!",
      description: "We'll get back to you within 24 hours.",
    });
    
    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const faqs = [
    {
      question: "How do I access my courses?",
      answer: "Once enrolled, you can access all your courses through your dashboard. Simply log in to your account and click on 'My Courses'."
    },
    {
      question: "What is your refund policy?",
      answer: "We offer a 30-day money-back guarantee for all courses. If you're not satisfied, contact our support team for a full refund."
    },
    {
      question: "Do you offer technical support?",
      answer: "Yes, our technical support team is available 24/7 to help with any platform-related issues you may encounter."
    },
    {
      question: "Can I study on mobile devices?",
      answer: "Absolutely! Our platform is fully responsive and works seamlessly on all devices including smartphones and tablets."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Naxlex Style */}
      <section className="mesh-background-div relative py-24 overflow-hidden">
        <div className="mesh-hero-gradient h-100">
          <div className="container-lg d-flex flex-row gap-4" style={{ marginTop: '95px' }}>
            <div className="col-lg-12 d-flex flex-column d-lg-flex align-items-center justify-content-center h-100 my-5 text-center">
              <h1 className="mesh-page-title animate__slideDownSlightly text-white">
                Contact <span className="text-warning text-lowercase">Us</span>
              </h1>
              <p className="mesh-page-description my-3 animate__slideUpSlightly text-white max-w-4xl">
                We're here to help you succeed in your nursing journey
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="Your first name"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Your last name"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Select value={formData.subject} onValueChange={(value) => handleInputChange("subject", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="course">Course Support</SelectItem>
                      <SelectItem value="technical">Technical Issue</SelectItem>
                      <SelectItem value="billing">Billing Question</SelectItem>
                      <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    rows={6}
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full bg-medical-blue hover:bg-deep-blue">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-medical-blue/10 p-3 rounded-full mr-4">
                    <MapPin className="h-5 w-5 text-medical-blue" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-dark mb-1">Address</h4>
                    <p className="text-gray-600">123 Medical Education Blvd<br/>Healthcare District, HD 12345</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-medical-blue/10 p-3 rounded-full mr-4">
                    <Phone className="h-5 w-5 text-medical-blue" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-dark mb-1">Phone</h4>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-medical-blue/10 p-3 rounded-full mr-4">
                    <Mail className="h-5 w-5 text-medical-blue" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-dark mb-1">Email</h4>
                    <p className="text-gray-600">support@keystudy.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-medical-blue/10 p-3 rounded-full mr-4">
                    <Clock className="h-5 w-5 text-medical-blue" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-dark mb-1">Support Hours</h4>
                    <p className="text-gray-600">Monday - Friday: 8:00 AM - 8:00 PM EST<br/>Saturday - Sunday: 10:00 AM - 6:00 PM EST</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* FAQ Section */}
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index} className={`${index < faqs.length - 1 ? 'border-b border-gray-200 pb-4' : ''}`}>
                      <h4 className="font-medium text-neutral-dark mb-2">{faq.question}</h4>
                      <p className="text-sm text-gray-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
