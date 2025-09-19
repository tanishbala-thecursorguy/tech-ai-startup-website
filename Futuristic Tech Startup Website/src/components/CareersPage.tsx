import { motion } from 'motion/react';
import { useState } from 'react';
import { MapPin, Clock, DollarSign, ChevronDown, ChevronUp, Users, Briefcase, Heart, Zap } from 'lucide-react';

export function CareersPage() {
  const [expandedJob, setExpandedJob] = useState<number | null>(null);

  const jobs = [
    {
      title: "Senior AI Engineer",
      department: "Engineering",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$150k - $200k",
      description: "Join our AI team to develop cutting-edge machine learning models and AI-powered solutions for enterprise clients.",
      requirements: [
        "5+ years experience in machine learning and AI",
        "Strong proficiency in Python, TensorFlow, and PyTorch",
        "Experience with cloud platforms (AWS, GCP, Azure)",
        "PhD in Computer Science or related field preferred"
      ],
      benefits: [
        "Equity package with high growth potential",
        "Comprehensive health, dental, and vision insurance",
        "Unlimited PTO and flexible work arrangements",
        "Annual learning and development budget"
      ]
    },
    {
      title: "Cloud Solutions Architect",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      salary: "$140k - $180k",
      description: "Design and implement scalable cloud architectures for our enterprise clients across multiple cloud providers.",
      requirements: [
        "7+ years experience in cloud architecture",
        "AWS/Azure/GCP certifications",
        "Experience with containerization and microservices",
        "Strong understanding of DevOps and CI/CD"
      ],
      benefits: [
        "Remote-first culture with global team",
        "Home office setup allowance",
        "Annual company retreats",
        "Professional certification reimbursement"
      ]
    },
    {
      title: "Product Manager - AI Solutions",
      department: "Product",
      location: "New York, NY",
      type: "Full-time",
      salary: "$130k - $170k",
      description: "Lead product strategy and development for our AI automation platform, working closely with engineering and design teams.",
      requirements: [
        "5+ years product management experience",
        "Experience with AI/ML products",
        "Strong analytical and communication skills",
        "MBA or technical background preferred"
      ],
      benefits: [
        "Opportunity to shape product direction",
        "Direct impact on customer success",
        "Cross-functional collaboration",
        "Career growth opportunities"
      ]
    },
    {
      title: "UX/UI Designer",
      department: "Design",
      location: "Austin, TX",
      type: "Full-time",
      salary: "$90k - $130k",
      description: "Create intuitive and beautiful user experiences for complex enterprise software solutions.",
      requirements: [
        "4+ years experience in UX/UI design",
        "Proficiency in Figma, Sketch, and prototyping tools",
        "Experience with design systems",
        "Portfolio demonstrating enterprise software design"
      ],
      benefits: [
        "Creative freedom and autonomy",
        "Access to latest design tools",
        "Design conference attendance",
        "Collaborative design culture"
      ]
    },
    {
      title: "Sales Development Representative",
      department: "Sales",
      location: "Chicago, IL",
      type: "Full-time",
      salary: "$60k - $80k + Commission",
      description: "Generate and qualify leads for our enterprise sales team, focusing on AI and cloud solutions.",
      requirements: [
        "2+ years experience in B2B sales",
        "Strong communication and interpersonal skills",
        "Experience with CRM systems",
        "Interest in technology and AI"
      ],
      benefits: [
        "Uncapped commission structure",
        "Career progression to Account Executive",
        "Sales training and mentorship",
        "Team-based incentives"
      ]
    },
    {
      title: "DevOps Engineer",
      department: "Engineering",
      location: "Seattle, WA",
      type: "Full-time",
      salary: "$120k - $160k",
      description: "Build and maintain our infrastructure, ensuring reliability, scalability, and security across all systems.",
      requirements: [
        "4+ years DevOps/Infrastructure experience",
        "Experience with Kubernetes, Docker, Terraform",
        "Strong scripting skills (Python, Bash)",
        "Cloud platform expertise"
      ],
      benefits: [
        "On-call rotation with compensation",
        "Infrastructure budget for improvements",
        "Conference and training opportunities",
        "Remote work flexibility"
      ]
    }
  ];

  const benefits = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Health & Wellness",
      description: "Comprehensive medical, dental, and vision coverage plus wellness stipends."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Growth & Learning",
      description: "$5,000 annual learning budget and access to online learning platforms."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Work-Life Balance",
      description: "Unlimited PTO, flexible hours, and remote work options."
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Equity & Compensation",
      description: "Competitive salaries with equity packages for all employees."
    }
  ];

  const toggleJob = (index: number) => {
    setExpandedJob(expandedJob === index ? null : index);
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
            className="text-xl text-silver-gray max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Be part of a team that's shaping the future of technology. We're looking for passionate individuals who want to make a real impact.
          </motion.p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Why Work With Us
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-6 rounded-2xl hover-glow cursor-glow text-center"
              >
                <div className="text-neon-blue mb-4 flex justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-xl mb-3 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {benefit.title}
                </h3>
                <p className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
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
          
          <div className="space-y-6">
            {jobs.map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden hover-glow"
              >
                <div
                  className="p-6 cursor-pointer"
                  onClick={() => toggleJob(index)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-4 mb-3">
                        <h3 className="text-xl text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                          {job.title}
                        </h3>
                        <span className="px-3 py-1 bg-neon-blue/20 text-neon-blue rounded-full text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                          {job.department}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-6 text-silver-gray text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {job.type}
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          {job.salary}
                        </div>
                      </div>
                    </div>
                    
                    <motion.div
                      animate={{ rotate: expandedJob === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-neon-blue"
                    >
                      <ChevronDown className="w-6 h-6" />
                    </motion.div>
                  </div>
                </div>
                
                {expandedJob === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-white/10"
                  >
                    <div className="p-6 space-y-6">
                      <div>
                        <h4 className="text-white mb-3" style={{ fontFamily: 'var(--font-poppins)' }}>
                          Job Description
                        </h4>
                        <p className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                          {job.description}
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="text-white mb-3" style={{ fontFamily: 'var(--font-poppins)' }}>
                          Requirements
                        </h4>
                        <ul className="space-y-2">
                          {job.requirements.map((req, reqIndex) => (
                            <li key={reqIndex} className="flex items-start gap-2 text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                              <div className="w-2 h-2 bg-neon-blue rounded-full mt-2 flex-shrink-0"></div>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-white mb-3" style={{ fontFamily: 'var(--font-poppins)' }}>
                          Benefits
                        </h4>
                        <ul className="space-y-2">
                          {job.benefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="flex items-start gap-2 text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                              <div className="w-2 h-2 bg-neon-blue rounded-full mt-2 flex-shrink-0"></div>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="flex gap-4 pt-4">
                        <button className="px-6 py-3 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300" style={{ fontFamily: 'var(--font-inter)' }}>
                          Apply Now
                        </button>
                        <button className="px-6 py-3 border-2 border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 cursor-glow" style={{ fontFamily: 'var(--font-inter)' }}>
                          Save Job
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass p-12 rounded-3xl"
          >
            <h2 className="text-3xl md:text-4xl mb-6 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
              Don't See Your Perfect Role?
            </h2>
            
            <p className="text-xl text-silver-gray mb-8" style={{ fontFamily: 'var(--font-inter)' }}>
              We're always looking for talented individuals to join our team. Send us your resume and let's start a conversation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300" style={{ fontFamily: 'var(--font-inter)' }}>
                Send Resume
              </button>
              <button className="px-8 py-4 border-2 border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 cursor-glow" style={{ fontFamily: 'var(--font-inter)' }}>
                Join Our Talent Network
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}