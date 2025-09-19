import { motion } from 'motion/react';
import { useState } from 'react';
import { Heart, Zap, Users, Globe, Trophy, Coffee, Laptop, Plane, BookOpen, Target, Star, ChevronRight, CheckCircle } from 'lucide-react';

export function JoinUsPage() {
  const [applicationStep, setApplicationStep] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    position: '',
    experience: '',
    portfolio: '',
    motivation: ''
  });

  const cultureValues = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "People First",
      description: "We believe our people are our greatest asset. We foster an environment where everyone can thrive, grow, and make a meaningful impact."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation Driven",
      description: "We encourage bold thinking and creative problem-solving. Every team member is empowered to contribute ideas that shape our future."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaborative Spirit",
      description: "We work together across disciplines and time zones, sharing knowledge and supporting each other to achieve extraordinary results."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Impact",
      description: "Our work touches millions of lives worldwide. We're building technology that creates positive change on a global scale."
    }
  ];

  const perks = [
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Equity for Everyone",
      description: "Every employee gets equity in the company's success"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Comprehensive Health",
      description: "100% covered medical, dental, vision, and mental health"
    },
    {
      icon: <Coffee className="w-6 h-6" />,
      title: "Unlimited PTO",
      description: "Take time off when you need it, no questions asked"
    },
    {
      icon: <Laptop className="w-6 h-6" />,
      title: "Remote First",
      description: "Work from anywhere with flexible hours"
    },
    {
      icon: <Plane className="w-6 h-6" />,
      title: "Annual Retreats",
      description: "Company-wide gatherings in amazing locations"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Learning Budget",
      description: "$5,000 annually for courses, conferences, and books"
    }
  ];

  const testimonials = [
    {
      name: "Alex Chen",
      role: "Senior AI Engineer",
      image: "AC",
      quote: "Working at NeoTech has been the most rewarding experience of my career. The problems we solve are meaningful, and the team is incredibly supportive.",
      rating: 5,
      tenure: "2 years"
    },
    {
      name: "Maria Rodriguez",
      role: "Product Designer",
      image: "MR", 
      quote: "The creative freedom here is unmatched. I'm able to work on cutting-edge designs that actually make it to production and impact millions of users.",
      rating: 5,
      tenure: "1.5 years"
    },
    {
      name: "David Kim",
      role: "DevOps Lead",
      image: "DK",
      quote: "The work-life balance is genuine, not just a buzzword. I can be present for my family while building the most advanced infrastructure I've ever worked on.",
      rating: 5,
      tenure: "3 years"
    }
  ];

  const openRoles = [
    {
      title: "Senior Full-Stack Engineer",
      team: "Engineering",
      location: "Remote",
      type: "Full-time",
      urgent: true
    },
    {
      title: "AI Research Scientist", 
      team: "Research",
      location: "San Francisco",
      type: "Full-time",
      urgent: true
    },
    {
      title: "Product Marketing Manager",
      team: "Marketing", 
      location: "New York",
      type: "Full-time",
      urgent: false
    },
    {
      title: "Customer Success Manager",
      team: "Customer Success",
      location: "Remote", 
      type: "Full-time",
      urgent: false
    },
    {
      title: "Security Engineer",
      team: "Engineering",
      location: "Austin",
      type: "Full-time", 
      urgent: true
    },
    {
      title: "Data Scientist",
      team: "Analytics",
      location: "Remote",
      type: "Full-time",
      urgent: false
    }
  ];

  const applicationSteps = [
    {
      title: "Tell us about yourself",
      description: "Basic information and background"
    },
    {
      title: "Share your experience", 
      description: "Work history and skills"
    },
    {
      title: "Show your work",
      description: "Portfolio and projects"
    },
    {
      title: "Why NeoTech?",
      description: "Your motivation to join us"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate application submission
    setApplicationStep(applicationSteps.length);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl mb-6 neon-text"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Join Our Mission
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-silver-gray max-w-4xl mx-auto mb-8"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Be part of a revolutionary team that's shaping the future of technology. Join us in building AI-powered solutions that transform businesses worldwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button 
              className="px-8 py-4 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300"
              onClick={() => document.getElementById('application')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Apply Now
            </button>
            <button 
              className="px-8 py-4 border-2 border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 cursor-glow"
              onClick={() => document.getElementById('culture')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Learn About Our Culture
            </button>
          </motion.div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { value: "150+", label: "Team Members", icon: <Users className="w-8 h-8" /> },
              { value: "25+", label: "Countries", icon: <Globe className="w-8 h-8" /> },
              { value: "4.9★", label: "Glassdoor Rating", icon: <Star className="w-8 h-8" /> },
              { value: "95%", label: "Employee Satisfaction", icon: <Heart className="w-8 h-8" /> }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center glass p-8 rounded-2xl hover-glow"
              >
                <div className="text-neon-blue mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl neon-text mb-2" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {stat.value}
                </div>
                <div className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture & Values */}
      <section id="culture" className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Our Culture & Values
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {cultureValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass p-8 rounded-2xl hover-glow cursor-glow"
              >
                <div className="text-neon-blue mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl mb-4 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {value.title}
                </h3>
                <p className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks & Benefits */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Perks & Benefits
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, index) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-6 rounded-xl hover-glow cursor-glow"
              >
                <div className="text-neon-blue mb-3">
                  {perk.icon}
                </div>
                <h3 className="text-white mb-2" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {perk.title}
                </h3>
                <p className="text-silver-gray text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                  {perk.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Employee Testimonials */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            What Our Team Says
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass p-6 rounded-2xl hover-glow"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-silver-gray mb-6 italic" style={{ fontFamily: 'var(--font-inter)' }}>
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-neon-blue rounded-full flex items-center justify-center">
                    <span className="text-dark-blue" style={{ fontFamily: 'var(--font-poppins)' }}>
                      {testimonial.image}
                    </span>
                  </div>
                  <div>
                    <div className="text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                      {testimonial.name}
                    </div>
                    <div className="text-silver-gray text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                      {testimonial.role} • {testimonial.tenure}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Open Positions
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {openRoles.map((role, index) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-6 rounded-xl hover-glow cursor-glow group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                        {role.title}
                      </h3>
                      {role.urgent && (
                        <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs" style={{ fontFamily: 'var(--font-inter)' }}>
                          Urgent
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-silver-gray text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                      <span>{role.team}</span>
                      <span>•</span>
                      <span>{role.location}</span>
                      <span>•</span>
                      <span>{role.type}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-neon-blue group-hover:translate-x-1 transition-transform" />
                </div>
                
                <button className="w-full py-2 border border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                  View Details
                </button>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300" style={{ fontFamily: 'var(--font-inter)' }}>
              View All Open Positions
            </button>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application" className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Start Your Journey
          </motion.h2>
          
          <div className="glass p-8 rounded-3xl">
            {applicationStep < applicationSteps.length ? (
              <>
                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    {applicationSteps.map((step, index) => (
                      <div key={index} className={`flex items-center ${index < applicationSteps.length - 1 ? 'flex-1' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                          index <= applicationStep ? 'border-neon-blue bg-neon-blue text-dark-blue' : 'border-silver-gray text-silver-gray'
                        }`}>
                          {index < applicationStep ? <CheckCircle className="w-4 h-4" /> : index + 1}
                        </div>
                        {index < applicationSteps.length - 1 && (
                          <div className={`flex-1 h-0.5 mx-4 ${
                            index < applicationStep ? 'bg-neon-blue' : 'bg-silver-gray'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                  <h3 className="text-xl text-white text-center" style={{ fontFamily: 'var(--font-poppins)' }}>
                    {applicationSteps[applicationStep].title}
                  </h3>
                  <p className="text-silver-gray text-center" style={{ fontFamily: 'var(--font-inter)' }}>
                    {applicationSteps[applicationStep].description}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {applicationStep === 0 && (
                    <>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-white mb-2" style={{ fontFamily: 'var(--font-inter)' }}>
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-silver-gray focus:border-neon-blue focus:outline-none transition-colors"
                            placeholder="Your full name"
                            style={{ fontFamily: 'var(--font-inter)' }}
                          />
                        </div>
                        <div>
                          <label className="block text-white mb-2" style={{ fontFamily: 'var(--font-inter)' }}>
                            Email *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-silver-gray focus:border-neon-blue focus:outline-none transition-colors"
                            placeholder="your.email@company.com"
                            style={{ fontFamily: 'var(--font-inter)' }}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-white mb-2" style={{ fontFamily: 'var(--font-inter)' }}>
                          Position of Interest
                        </label>
                        <select
                          name="position"
                          value={formData.position}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-neon-blue focus:outline-none transition-colors"
                          style={{ fontFamily: 'var(--font-inter)' }}
                        >
                          <option value="">Select a position</option>
                          {openRoles.map((role) => (
                            <option key={role.title} value={role.title} className="bg-dark-blue">
                              {role.title}
                            </option>
                          ))}
                          <option value="other" className="bg-dark-blue">Other</option>
                        </select>
                      </div>
                    </>
                  )}

                  {applicationStep === 1 && (
                    <div>
                      <label className="block text-white mb-2" style={{ fontFamily: 'var(--font-inter)' }}>
                        Tell us about your experience *
                      </label>
                      <textarea
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-silver-gray focus:border-neon-blue focus:outline-none transition-colors resize-none"
                        placeholder="Describe your relevant work experience, skills, and achievements..."
                        style={{ fontFamily: 'var(--font-inter)' }}
                      />
                    </div>
                  )}

                  {applicationStep === 2 && (
                    <div>
                      <label className="block text-white mb-2" style={{ fontFamily: 'var(--font-inter)' }}>
                        Portfolio/Work Samples
                      </label>
                      <input
                        type="url"
                        name="portfolio"
                        value={formData.portfolio}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-silver-gray focus:border-neon-blue focus:outline-none transition-colors"
                        placeholder="https://yourportfolio.com"
                        style={{ fontFamily: 'var(--font-inter)' }}
                      />
                      <p className="text-silver-gray text-sm mt-2" style={{ fontFamily: 'var(--font-inter)' }}>
                        Share links to your portfolio, GitHub, LinkedIn, or relevant work samples
                      </p>
                    </div>
                  )}

                  {applicationStep === 3 && (
                    <div>
                      <label className="block text-white mb-2" style={{ fontFamily: 'var(--font-inter)' }}>
                        Why do you want to join NeoTech? *
                      </label>
                      <textarea
                        name="motivation"
                        value={formData.motivation}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-silver-gray focus:border-neon-blue focus:outline-none transition-colors resize-none"
                        placeholder="What excites you about NeoTech and this opportunity? How do you see yourself contributing to our mission?"
                        style={{ fontFamily: 'var(--font-inter)' }}
                      />
                    </div>
                  )}

                  <div className="flex gap-4 justify-between">
                    {applicationStep > 0 && (
                      <button
                        type="button"
                        onClick={() => setApplicationStep(applicationStep - 1)}
                        className="px-6 py-3 border-2 border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 cursor-glow"
                        style={{ fontFamily: 'var(--font-inter)' }}
                      >
                        Previous
                      </button>
                    )}
                    <button
                      type={applicationStep === applicationSteps.length - 1 ? "submit" : "button"}
                      onClick={() => {
                        if (applicationStep < applicationSteps.length - 1) {
                          setApplicationStep(applicationStep + 1);
                        }
                      }}
                      className="px-6 py-3 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300 ml-auto"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      {applicationStep === applicationSteps.length - 1 ? 'Submit Application' : 'Next'}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <CheckCircle className="w-16 h-16 text-neon-blue mx-auto mb-4" />
                <h3 className="text-2xl text-white mb-4" style={{ fontFamily: 'var(--font-poppins)' }}>
                  Application Submitted!
                </h3>
                <p className="text-silver-gray mb-6" style={{ fontFamily: 'var(--font-inter)' }}>
                  Thank you for your interest in joining NeoTech. Our team will review your application and get back to you within 5 business days.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                    onClick={() => {
                      setApplicationStep(0);
                      setFormData({
                        fullName: '',
                        email: '',
                        position: '',
                        experience: '',
                        portfolio: '',
                        motivation: ''
                      });
                    }}
                    className="px-6 py-3 border-2 border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 cursor-glow"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    Submit Another Application
                  </button>
                  <button className="px-6 py-3 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300" style={{ fontFamily: 'var(--font-inter)' }}>
                    Join Our Newsletter
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}