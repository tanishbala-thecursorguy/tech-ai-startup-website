import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { ChevronRight, Zap, Cloud, BarChart3, Users, Shield, Globe, Clock } from 'lucide-react';

interface HomePageProps {
  onNavigate?: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [stats, setStats] = useState({
    clients: 0,
    uptime: 0,
    support: 0,
  });

  // Animated counter effect
  useEffect(() => {
    const animateCounter = (target: number, setter: (value: number) => void) => {
      let current = 0;
      const increment = target / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(current));
        }
      }, 50);
    };

    animateCounter(500, (value) => setStats(prev => ({ ...prev, clients: value })));
    animateCounter(99.9, (value) => setStats(prev => ({ ...prev, uptime: value })));
    animateCounter(24, (value) => setStats(prev => ({ ...prev, support: value })));
  }, []);

  const solutions = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "AI Automation",
      description: "Streamline your business processes with cutting-edge AI technology."
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud Integration",
      description: "Seamlessly connect your systems with our robust cloud solutions."
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Data Insights",
      description: "Transform your data into actionable insights with advanced analytics."
    }
  ];

  const features = ["Scalable", "Secure", "Global", "Reliable", "Innovative", "Fast"];

  const clients = [
    "TechCorp", "DataFlow", "CloudSync", "AIVision", "NeuralNet", "QuantumLab"
  ];

  const additionalSolutions = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Cybersecurity",
      description: "Advanced threat detection and protection for your digital assets.",
      highlight: "99.9% Threat Prevention"
    },
    {
      icon: <Globe className="w-8 h-8" />, 
      title: "Global Infrastructure",
      description: "Worldwide network ensuring low latency and high availability.",
      highlight: "150+ Global Nodes"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "24/7 Support",
      description: "Round-the-clock expert support and monitoring services.",
      highlight: "< 2min Response Time"
    }
  ];

  const industries = [
    { name: "Healthcare", growth: "+340%", clients: "120+" },
    { name: "Finance", growth: "+280%", clients: "85+" }, 
    { name: "Manufacturing", growth: "+190%", clients: "200+" },
    { name: "Retail", growth: "+160%", clients: "95+" },
    { name: "Technology", growth: "+420%", clients: "150+" },
    { name: "Education", growth: "+230%", clients: "65+" }
  ];

  const achievements = [
    {
      year: "2024",
      title: "AI Innovation Award", 
      description: "Recognized as the leading AI automation platform"
    },
    {
      year: "2023",
      title: "Best Cloud Solution",
      description: "Industry recognition for cloud integration excellence"  
    },
    {
      year: "2022", 
      title: "Fastest Growing Startup",
      description: "Top 10 fastest growing tech companies globally"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute inset-0">
          <div className="floating-shape w-64 h-64 top-10 left-10 opacity-20" style={{ animationDelay: '0s' }}></div>
          <div className="floating-shape w-32 h-32 top-1/3 right-20 opacity-30" style={{ animationDelay: '2s' }}></div>
          <div className="floating-shape w-48 h-48 bottom-20 left-1/4 opacity-25" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl mb-6 neon-text"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Innovating Tomorrow, Today.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-silver-gray mb-12 max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            We build AI-powered solutions for global businesses.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <button 
              className="group px-8 py-4 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300" 
              style={{ fontFamily: 'var(--font-inter)' }}
              onClick={() => onNavigate?.('explore-solutions')}
            >
              <span className="flex items-center justify-center gap-2">
                Explore Solutions
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            
            <button 
              className="px-8 py-4 border-2 border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 cursor-glow" 
              style={{ fontFamily: 'var(--font-inter)' }}
              onClick={() => onNavigate?.('join-us')}
            >
              Join Us
            </button>
          </motion.div>
        </div>
      </section>

      {/* Solutions Preview */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Our Solutions
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass p-8 rounded-2xl hover-glow cursor-glow group"
              >
                <div className="text-neon-blue mb-4 group-hover:scale-110 transition-transform duration-300">
                  {solution.icon}
                </div>
                <h3 className="text-xl mb-4 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {solution.title}
                </h3>
                <p className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                  {solution.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="py-16 overflow-hidden">
        <motion.div
          animate={{ x: [-1000, 1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex space-x-12 whitespace-nowrap"
        >
          {[...features, ...features].map((feature, index) => (
            <span
              key={index}
              className="text-2xl md:text-3xl text-neon-blue"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {feature}
            </span>
          ))}
        </motion.div>
      </section>

      {/* Client Logos */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl text-center mb-12 text-silver-gray"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Trusted by Industry Leaders
          </motion.h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {clients.map((client, index) => (
              <motion.div
                key={client}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 glass rounded-lg hover:text-neon-blue transition-colors duration-300 cursor-glow"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                <div className="text-silver-gray hover:text-neon-blue transition-colors duration-300">
                  {client}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Solutions */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Complete Technology Ecosystem
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {additionalSolutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass p-8 rounded-2xl hover-glow cursor-glow group text-center"
              >
                <div className="text-neon-blue mb-4 group-hover:scale-110 transition-transform duration-300 flex justify-center">
                  {solution.icon}
                </div>
                <h3 className="text-xl mb-4 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {solution.title}
                </h3>
                <p className="text-silver-gray mb-4" style={{ fontFamily: 'var(--font-inter)' }}>
                  {solution.description}
                </p>
                <div className="px-4 py-2 bg-neon-blue/20 text-neon-blue rounded-full text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                  {solution.highlight}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Industries We Transform
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-6 rounded-xl hover-glow cursor-glow"
              >
                <h3 className="text-lg text-white mb-3" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {industry.name}
                </h3>
                <div className="flex justify-between items-center">
                  <div className="text-neon-blue" style={{ fontFamily: 'var(--font-inter)' }}>
                    {industry.growth} Growth
                  </div>
                  <div className="text-silver-gray text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                    {industry.clients} Clients
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Awards & Recognition
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass p-8 rounded-2xl hover-glow cursor-glow text-center"
              >
                <div className="text-3xl mb-4">🏆</div>
                <div className="text-neon-blue mb-2" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {achievement.year}
                </div>
                <h3 className="text-xl mb-3 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {achievement.title}
                </h3>
                <p className="text-silver-gray text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                  {achievement.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center glass p-8 rounded-2xl hover-glow"
            >
              <div className="flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-neon-blue" />
              </div>
              <div className="text-4xl md:text-5xl mb-2 neon-text" style={{ fontFamily: 'var(--font-poppins)' }}>
                {stats.clients}+
              </div>
              <div className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                Global Clients
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center glass p-8 rounded-2xl hover-glow"
            >
              <div className="flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-neon-blue" />
              </div>
              <div className="text-4xl md:text-5xl mb-2 neon-text" style={{ fontFamily: 'var(--font-poppins)' }}>
                {stats.uptime}%
              </div>
              <div className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                Uptime
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center glass p-8 rounded-2xl hover-glow"
            >
              <div className="flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-neon-blue" />
              </div>
              <div className="text-4xl md:text-5xl mb-2 neon-text" style={{ fontFamily: 'var(--font-poppins)' }}>
                {stats.support}/7
              </div>
              <div className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                Support
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass p-12 rounded-3xl"
          >
            <h2 className="text-3xl md:text-4xl mb-6 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
              Ready to Transform Your Business?
            </h2>
            
            <p className="text-xl text-silver-gray mb-8" style={{ fontFamily: 'var(--font-inter)' }}>
              Join thousands of companies already using our AI-powered solutions to drive innovation and growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300" style={{ fontFamily: 'var(--font-inter)' }}>
                Get Started Today
              </button>
              <button className="px-8 py-4 border-2 border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 cursor-glow" style={{ fontFamily: 'var(--font-inter)' }}>
                Schedule Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl mb-4 neon-text" style={{ fontFamily: 'var(--font-poppins)' }}>
                NeoTech
              </h3>
              <p className="text-silver-gray mb-4" style={{ fontFamily: 'var(--font-inter)' }}>
                Building the future of technology, one innovation at a time.
              </p>
              <div className="flex space-x-4">
                {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-silver-gray hover:text-neon-blue transition-colors duration-300 cursor-glow"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white mb-4" style={{ fontFamily: 'var(--font-poppins)' }}>Solutions</h4>
              <div className="space-y-2">
                {['AI Automation', 'Cloud Integration', 'Data Analytics', 'Consulting'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="block text-silver-gray hover:text-neon-blue transition-colors duration-300 cursor-glow"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white mb-4" style={{ fontFamily: 'var(--font-poppins)' }}>Company</h4>
              <div className="space-y-2">
                {['About', 'Careers', 'News', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="block text-silver-gray hover:text-neon-blue transition-colors duration-300 cursor-glow"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white mb-4" style={{ fontFamily: 'var(--font-poppins)' }}>Contact</h4>
              <div className="space-y-2 text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                <p>San Francisco, CA</p>
                <p>contact@neotech.com</p>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
            © 2024 NeoTech. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}