import { motion } from 'motion/react';
import { Zap, Cloud, BarChart3, Brain, Shield, Cpu, Database, Globe, ArrowRight } from 'lucide-react';

export function SolutionsPage() {
  const solutions = [
    {
      icon: <Zap className="w-12 h-12" />,
      title: "AI Automation",
      description: "Revolutionize your workflow with intelligent automation that learns and adapts to your business needs.",
      features: ["Smart Process Optimization", "Predictive Analytics", "Real-time Decision Making"],
      caseStudy: {
        client: "TechCorp Industries",
        result: "40% efficiency increase",
        timeline: "3 months"
      }
    },
    {
      icon: <Cloud className="w-12 h-12" />,
      title: "Cloud Integration",
      description: "Seamlessly migrate and integrate your systems with our enterprise-grade cloud solutions.",
      features: ["Scalable Infrastructure", "Multi-cloud Support", "Zero-downtime Migration"],
      caseStudy: {
        client: "DataFlow Systems",
        result: "60% cost reduction",
        timeline: "6 months"
      }
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Data Insights",
      description: "Transform raw data into actionable insights with our advanced analytics platform.",
      features: ["Real-time Dashboards", "Custom Reports", "ML-powered Predictions"],
      caseStudy: {
        client: "Analytics Pro",
        result: "300% ROI increase",
        timeline: "4 months"
      }
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: "Machine Learning",
      description: "Deploy custom ML models that solve your unique business challenges with precision.",
      features: ["Custom Model Development", "Model Training & Optimization", "Production Deployment"],
      caseStudy: {
        client: "AI Vision Corp",
        result: "95% accuracy achieved",
        timeline: "8 months"
      }
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Cybersecurity",
      description: "Protect your digital assets with our comprehensive security solutions and monitoring.",
      features: ["24/7 Threat Monitoring", "Advanced Firewall", "Security Audits"],
      caseStudy: {
        client: "SecureNet Ltd",
        result: "Zero security breaches",
        timeline: "12 months"
      }
    },
    {
      icon: <Database className="w-12 h-12" />,
      title: "Data Management",
      description: "Organize, store, and manage your data with our robust data management solutions.",
      features: ["Data Warehousing", "ETL Pipelines", "Data Governance"],
      caseStudy: {
        client: "BigData Inc",
        result: "50% faster queries",
        timeline: "5 months"
      }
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
            Our Solutions
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-silver-gray max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Cutting-edge technology solutions designed to transform your business and drive innovation across every aspect of your operations.
          </motion.p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-8 rounded-2xl hover-glow cursor-glow group"
              >
                <div className="flex items-start gap-6">
                  <div className="text-neon-blue group-hover:scale-110 transition-transform duration-300">
                    {solution.icon}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl mb-4 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                      {solution.title}
                    </h3>
                    
                    <p className="text-silver-gray mb-6" style={{ fontFamily: 'var(--font-inter)' }}>
                      {solution.description}
                    </p>
                    
                    <div className="mb-6">
                      <h4 className="text-white mb-3" style={{ fontFamily: 'var(--font-poppins)' }}>
                        Key Features:
                      </h4>
                      <ul className="space-y-2">
                        {solution.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                            <ArrowRight className="w-4 h-4 text-neon-blue" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="glass-dark p-4 rounded-lg">
                      <h4 className="text-neon-blue mb-2" style={{ fontFamily: 'var(--font-poppins)' }}>
                        Case Study
                      </h4>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>Client</div>
                          <div className="text-white" style={{ fontFamily: 'var(--font-inter)' }}>{solution.caseStudy.client}</div>
                        </div>
                        <div>
                          <div className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>Result</div>
                          <div className="text-neon-blue" style={{ fontFamily: 'var(--font-inter)' }}>{solution.caseStudy.result}</div>
                        </div>
                        <div>
                          <div className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>Timeline</div>
                          <div className="text-white" style={{ fontFamily: 'var(--font-inter)' }}>{solution.caseStudy.timeline}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl mb-6 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Ready to Transform Your Business?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-silver-gray mb-8"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Let's discuss how our solutions can drive innovation and growth for your organization.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="px-8 py-4 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300" style={{ fontFamily: 'var(--font-inter)' }}>
              Schedule Consultation
            </button>
            <button className="px-8 py-4 border-2 border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 cursor-glow" style={{ fontFamily: 'var(--font-inter)' }}>
              Download Brochure
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}