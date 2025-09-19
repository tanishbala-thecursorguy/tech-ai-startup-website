import { motion } from 'motion/react';
import { useState } from 'react';
import { Zap, Cloud, BarChart3, Brain, Shield, Database, ArrowRight, Play, CheckCircle, Star, Users, TrendingUp } from 'lucide-react';

export function ExploreSolutionsPage() {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState('enterprise');

  const solutions = [
    {
      id: 'ai-automation',
      icon: <Zap className="w-12 h-12" />,
      title: "AI Automation Platform",
      subtitle: "Intelligent Process Automation",
      description: "Transform your business operations with our cutting-edge AI automation platform that learns, adapts, and optimizes your workflows in real-time.",
      features: [
        "Smart Process Mining & Discovery",
        "Predictive Analytics & Forecasting", 
        "Natural Language Processing",
        "Computer Vision Integration",
        "Real-time Decision Making",
        "Custom AI Model Training"
      ],
      metrics: {
        efficiency: "85% Faster Processing",
        accuracy: "99.7% Accuracy Rate",
        roi: "340% ROI in 6 months"
      },
      pricing: {
        starter: "$2,999/month",
        professional: "$7,999/month", 
        enterprise: "Custom Pricing"
      },
      industries: ["Manufacturing", "Healthcare", "Finance", "Retail", "Logistics"]
    },
    {
      id: 'cloud-integration',
      icon: <Cloud className="w-12 h-12" />,
      title: "Cloud Integration Suite",
      subtitle: "Seamless Multi-Cloud Management",
      description: "Unify your cloud infrastructure across AWS, Azure, and GCP with our comprehensive integration platform designed for enterprise scalability.",
      features: [
        "Multi-Cloud Orchestration",
        "Automated Scaling & Load Balancing",
        "Zero-Downtime Migration Tools",
        "Advanced Security & Compliance",
        "Cost Optimization Engine",
        "24/7 Infrastructure Monitoring"
      ],
      metrics: {
        uptime: "99.99% Uptime SLA",
        cost: "45% Cost Reduction",
        performance: "3x Faster Deployments"
      },
      pricing: {
        starter: "$1,999/month",
        professional: "$5,999/month",
        enterprise: "Custom Pricing"
      },
      industries: ["Technology", "E-commerce", "Media", "Financial Services", "Government"]
    },
    {
      id: 'data-insights',
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Advanced Data Analytics",
      subtitle: "Real-time Business Intelligence",
      description: "Unlock the power of your data with our advanced analytics platform featuring real-time dashboards, predictive modeling, and actionable insights.",
      features: [
        "Real-time Data Processing",
        "Interactive Dashboards & Reports",
        "Predictive Analytics Engine",
        "Machine Learning Integration",
        "Custom KPI Tracking",
        "Automated Insights Generation"
      ],
      metrics: {
        speed: "10x Faster Queries",
        insights: "500+ Automated Insights",
        decision: "60% Faster Decisions"
      },
      pricing: {
        starter: "$1,499/month",
        professional: "$4,999/month",
        enterprise: "Custom Pricing"
      },
      industries: ["Retail", "Marketing", "Operations", "Sales", "Product Development"]
    }
  ];

  const testimonials = [
    {
      company: "TechCorp Industries",
      logo: "TC",
      quote: "NeoTech's AI automation platform transformed our manufacturing process, reducing errors by 95% and increasing productivity by 200%.",
      author: "Sarah Johnson",
      role: "CTO",
      rating: 5
    },
    {
      company: "DataFlow Systems", 
      logo: "DF",
      quote: "The cloud integration suite made our multi-cloud strategy seamless. We saved $2M annually while improving performance significantly.",
      author: "Michael Chen",
      role: "VP Engineering",
      rating: 5
    },
    {
      company: "Analytics Pro",
      logo: "AP", 
      quote: "Real-time insights from their data platform helped us increase revenue by 150% in just 8 months. Game-changing technology.",
      author: "Emily Rodriguez",
      role: "Chief Data Officer",
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$2,999",
      period: "/month",
      description: "Perfect for growing businesses ready to automate core processes",
      features: [
        "Up to 5 automated workflows",
        "Basic AI models included",
        "Standard support (business hours)",
        "Basic analytics dashboard",
        "API access",
        "1 TB data processing/month"
      ],
      popular: false
    },
    {
      name: "Professional", 
      price: "$7,999",
      period: "/month",
      description: "Advanced automation for established enterprises",
      features: [
        "Unlimited automated workflows",
        "Custom AI model training",
        "Priority support (24/7)",
        "Advanced analytics & reporting",
        "Full API access",
        "10 TB data processing/month",
        "Multi-cloud deployment",
        "Dedicated success manager"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "Tailored solutions for large-scale operations",
      features: [
        "Everything in Professional",
        "Custom integrations",
        "On-premise deployment options", 
        "White-label solutions",
        "Unlimited data processing",
        "SLA guarantees",
        "Custom training & onboarding",
        "Dedicated technical team"
      ],
      popular: false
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
            Explore Our Solutions
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-silver-gray max-w-4xl mx-auto"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Discover how our cutting-edge technology solutions can transform your business operations, increase efficiency, and drive unprecedented growth.
          </motion.p>
        </div>
      </section>

      {/* Interactive Solution Demos */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Interactive Solution Demos
          </motion.h2>
          
          <div className="space-y-12">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass p-8 rounded-3xl hover-glow"
              >
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="text-neon-blue">
                        {solution.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                          {solution.title}
                        </h3>
                        <p className="text-neon-blue" style={{ fontFamily: 'var(--font-inter)' }}>
                          {solution.subtitle}
                        </p>
                      </div>
                    </div>
                    
                    <p className="text-silver-gray mb-6" style={{ fontFamily: 'var(--font-inter)' }}>
                      {solution.description}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {solution.features.slice(0, 4).map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-neon-blue" />
                          <span className="text-sm text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex gap-4">
                      <button 
                        className="px-6 py-3 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300 flex items-center gap-2"
                        onClick={() => setActiveDemo(activeDemo === solution.id ? null : solution.id)}
                        style={{ fontFamily: 'var(--font-inter)' }}
                      >
                        <Play className="w-4 h-4" />
                        {activeDemo === solution.id ? 'Hide Demo' : 'View Demo'}
                      </button>
                      <button className="px-6 py-3 border-2 border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 cursor-glow" style={{ fontFamily: 'var(--font-inter)' }}>
                        Learn More
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-4">
                      {Object.entries(solution.metrics).map(([key, value]) => (
                        <div key={key} className="glass-dark p-4 rounded-xl text-center">
                          <div className="text-lg neon-text" style={{ fontFamily: 'var(--font-poppins)' }}>
                            {value}
                          </div>
                          <div className="text-xs text-silver-gray capitalize" style={{ fontFamily: 'var(--font-inter)' }}>
                            {key}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Industries */}
                    <div>
                      <h4 className="text-white mb-3" style={{ fontFamily: 'var(--font-poppins)' }}>
                        Industries Served
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {solution.industries.map((industry) => (
                          <span
                            key={industry}
                            className="px-3 py-1 bg-neon-blue/20 text-neon-blue rounded-full text-sm"
                            style={{ fontFamily: 'var(--font-inter)' }}
                          >
                            {industry}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Demo Content */}
                {activeDemo === solution.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-8 pt-8 border-t border-white/10"
                  >
                    <div className="glass-dark p-6 rounded-xl">
                      <h4 className="text-xl text-white mb-4" style={{ fontFamily: 'var(--font-poppins)' }}>
                        Interactive Demo - {solution.title}
                      </h4>
                      <div className="bg-gradient-to-r from-neon-blue/20 to-blue-600/20 p-8 rounded-lg text-center">
                        <div className="text-6xl mb-4">🚀</div>
                        <p className="text-white mb-4" style={{ fontFamily: 'var(--font-inter)' }}>
                          Interactive demo would be embedded here
                        </p>
                        <button className="px-6 py-3 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300" style={{ fontFamily: 'var(--font-inter)' }}>
                          Start Free Trial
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

      {/* Testimonials */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            What Our Clients Say
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.company}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass p-6 rounded-2xl hover-glow"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-silver-gray mb-6 italic" style={{ fontFamily: 'var(--font-inter)' }}>
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-neon-blue rounded-full flex items-center justify-center">
                    <span className="text-dark-blue" style={{ fontFamily: 'var(--font-poppins)' }}>
                      {testimonial.logo}
                    </span>
                  </div>
                  <div>
                    <div className="text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                      {testimonial.author}
                    </div>
                    <div className="text-silver-gray text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Choose Your Plan
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`glass p-8 rounded-2xl hover-glow cursor-glow relative ${
                  plan.popular ? 'border-2 border-neon-blue' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-neon-blue text-dark-blue px-4 py-2 rounded-full text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                      Most Popular
                    </span>
                  </div>
                )}
                
                <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {plan.name}
                </h3>
                
                <div className="mb-4">
                  <span className="text-3xl neon-text" style={{ fontFamily: 'var(--font-poppins)' }}>
                    {plan.price}
                  </span>
                  <span className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                    {plan.period}
                  </span>
                </div>
                
                <p className="text-silver-gray mb-6" style={{ fontFamily: 'var(--font-inter)' }}>
                  {plan.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-neon-blue" />
                      <span className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  className={`w-full py-3 rounded-lg transition-all duration-300 cursor-glow ${
                    plan.popular 
                      ? 'bg-neon-blue text-dark-blue hover-glow' 
                      : 'border-2 border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-dark-blue'
                  }`}
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                </button>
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
              Ready to Transform Your Business?
            </h2>
            
            <p className="text-xl text-silver-gray mb-8" style={{ fontFamily: 'var(--font-inter)' }}>
              Join over 1,000 companies already using our solutions to drive innovation and growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300 flex items-center justify-center gap-2" style={{ fontFamily: 'var(--font-inter)' }}>
                <Users className="w-5 h-5" />
                Schedule Demo
              </button>
              <button className="px-8 py-4 border-2 border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 cursor-glow" style={{ fontFamily: 'var(--font-inter)' }}>
                Start Free Trial
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}