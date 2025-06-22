import { Card, CardContent } from "@/components/ui/card";
import { Heart, Shield, Lightbulb, Trophy } from "lucide-react";

export default function About() {
  const team = [
    {
      name: "Dr. Sarah Martinez",
      title: "Chief Nursing Officer",
      bio: "15+ years of nursing experience, MSN in Nursing Education",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
    },
    {
      name: "Dr. Michael Chen",
      title: "Critical Care Specialist", 
      bio: "12+ years ICU experience, PhD in Nursing Practice",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
    },
    {
      name: "Jennifer Rodriguez",
      title: "Pediatric Nursing Specialist",
      bio: "10+ years pediatric experience, MSN in Pediatric Nursing", 
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
    }
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description: "We care deeply about our students' success and well-being, providing support every step of the way."
    },
    {
      icon: Shield,
      title: "Integrity", 
      description: "We maintain the highest ethical standards in education and healthcare practice."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We continuously evolve our teaching methods and technology to enhance learning outcomes."
    },
    {
      icon: Trophy,
      title: "Excellence",
      description: "We strive for excellence in everything we do, from course content to student support."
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
                About <span className="text-warning text-lowercase">Nursing Exams Centre</span>
              </h1>
              <p className="mesh-page-description my-3 animate__slideUpSlightly text-white max-w-4xl">
                Empowering nursing professionals with comprehensive education and proven NCLEX preparation since 2018.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-dark mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                At Nursing Exams Centre (NEC), we're dedicated to providing the highest quality nursing education that prepares students for successful careers in healthcare. Our comprehensive platform combines evidence-based content with innovative learning technologies.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We believe that every nursing student deserves access to exceptional educational resources that not only help them pass their exams but also become confident, competent healthcare professionals who make a real difference in patients' lives.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-success-green rounded-full mr-3" />
                  <span>Evidence-based curriculum</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-success-green rounded-full mr-3" />
                  <span>Expert nursing faculty</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-success-green rounded-full mr-3" />
                  <span>Personalized learning paths</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-success-green rounded-full mr-3" />
                  <span>24/7 support system</span>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Healthcare professionals collaborating in a modern medical facility" 
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">Meet Our Expert Team</h2>
            <p className="text-xl text-gray-600">Experienced nursing professionals dedicated to your success</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
                  />
                  <h3 className="text-xl font-semibold text-neutral-dark mb-2">{member.name}</h3>
                  <p className="text-medical-blue font-medium mb-2">{member.title}</p>
                  <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
                  <div className="flex justify-center space-x-3">
                    <a href="#" className="text-gray-400 hover:text-medical-blue">
                      <i className="fab fa-linkedin"></i>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-medical-blue">
                      <i className="fab fa-twitter"></i>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-medical-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-medical-blue h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-dark mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
