import { motion } from 'motion/react';
import { Calendar, Users, Award, Globe, Target, Lightbulb } from 'lucide-react';

export function AboutPage() {
  const timeline = [
    {
      year: "2018",
      title: "Company Founded",
      description: "Started with a vision to revolutionize business technology solutions."
    },
    {
      year: "2019",
      title: "First AI Product Launch",
      description: "Launched our flagship AI automation platform, serving 50+ early adopters."
    },
    {
      year: "2020",
      title: "Global Expansion",
      description: "Expanded operations to Europe and Asia, reaching 200+ clients worldwide."
    },
    {
      year: "2021",
      title: "Series A Funding",
      description: "Secured $25M in Series A funding to accelerate product development."
    },
    {
      year: "2022",
      title: "Industry Recognition",
      description: "Won 'Best AI Innovation' award and reached 500+ enterprise clients."
    },
    {
      year: "2023",
      title: "Cloud Integration Suite",
      description: "Launched comprehensive cloud integration platform with 99.9% uptime."
    },
    {
      year: "2024",
      title: "Market Leadership",
      description: "Established as a leading provider with 1000+ global clients across 50 countries."
    }
  ];

  const team = [
    {
      name: "Sarah Chen",
      role: "CEO & Co-Founder",
      bio: "Former VP of Engineering at Google, leading our vision for AI-powered business solutions.",
      expertise: ["AI Strategy", "Product Vision", "Leadership"]
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO & Co-Founder",
      bio: "Ex-Principal Engineer at Microsoft, architecting scalable cloud infrastructure.",
      expertise: ["Cloud Architecture", "System Design", "DevOps"]
    },
    {
      name: "Dr. Emily Watson",
      role: "Head of AI Research",
      bio: "PhD in Machine Learning from Stanford, driving breakthrough AI innovations.",
      expertise: ["Machine Learning", "Research", "Data Science"]
    },
    {
      name: "David Kim",
      role: "VP of Sales",
      bio: "20+ years in enterprise sales, building relationships with Fortune 500 companies.",
      expertise: ["Enterprise Sales", "Business Development", "Strategy"]
    },
    {
      name: "Lisa Zhang",
      role: "Head of Design",
      bio: "Award-winning UX designer, creating intuitive user experiences for complex systems.",
      expertise: ["UX Design", "Product Design", "User Research"]
    },
    {
      name: "Alex Thompson",
      role: "Security Lead",
      bio: "Cybersecurity expert ensuring enterprise-grade security across all our solutions.",
      expertise: ["Cybersecurity", "Compliance", "Risk Management"]
    }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Mission-Driven",
      description: "We're committed to democratizing advanced technology for businesses of all sizes."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation First",
      description: "We push the boundaries of what's possible with cutting-edge research and development."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Customer-Centric",
      description: "Our clients' success is our success. We build solutions that solve real problems."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Impact",
      description: "We're building technology that creates positive change on a global scale."
    }
  ];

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
            About NeoTech
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-silver-gray max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            We're a team of innovators, engineers, and visionaries dedicated to building the future of business technology.
          </motion.p>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Our Values
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-6 rounded-2xl hover-glow cursor-glow text-center"
              >
                <div className="text-neon-blue mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl mb-3 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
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

      {/* Timeline Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Our Journey
          </motion.h2>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-neon-blue opacity-30"></div>
            
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center mb-16 ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className="glass p-6 rounded-2xl hover-glow">
                    <div className="flex items-center gap-4 mb-3">
                      <Calendar className="w-5 h-5 text-neon-blue" />
                      <span className="text-neon-blue" style={{ fontFamily: 'var(--font-poppins)' }}>
                        {item.year}
                      </span>
                    </div>
                    <h3 className="text-xl mb-2 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                      {item.title}
                    </h3>
                    <p className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                      {item.description}
                    </p>
                  </div>
                </div>
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-neon-blue rounded-full border-4 border-dark-blue"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Leadership Team
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-6 rounded-2xl hover-glow cursor-glow group"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-neon-blue to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl text-dark-blue" style={{ fontFamily: 'var(--font-poppins)' }}>
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                
                <h3 className="text-xl mb-1 text-white text-center" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {member.name}
                </h3>
                
                <p className="text-neon-blue text-center mb-4" style={{ fontFamily: 'var(--font-inter)' }}>
                  {member.role}
                </p>
                
                <p className="text-silver-gray text-sm mb-4 text-center" style={{ fontFamily: 'var(--font-inter)' }}>
                  {member.bio}
                </p>
                
                <div className="flex flex-wrap gap-2 justify-center">
                  {member.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-neon-blue/20 text-neon-blue rounded-full text-sm"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <Users className="w-8 h-8" />, value: "1000+", label: "Global Clients" },
              { icon: <Globe className="w-8 h-8" />, value: "50+", label: "Countries" },
              { icon: <Award className="w-8 h-8" />, value: "15+", label: "Industry Awards" },
              { icon: <Target className="w-8 h-8" />, value: "99.9%", label: "Client Satisfaction" }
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
                <div className="text-3xl md:text-4xl mb-2 neon-text" style={{ fontFamily: 'var(--font-poppins)' }}>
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
    </div>
  );
}