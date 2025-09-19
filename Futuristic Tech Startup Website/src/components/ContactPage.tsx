import { motion } from 'motion/react';
import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: ["contact@neotech.com", "sales@neotech.com", "support@neotech.com"]
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: ["+1 (555) 123-4567", "+1 (555) 123-4568"]
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Headquarters",
      details: ["123 Innovation Drive", "San Francisco, CA 94107", "United States"]
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM PST", "24/7 Support Available"]
    }
  ];

  const offices = [
    {
      city: "San Francisco",
      address: "123 Innovation Drive, San Francisco, CA 94107",
      phone: "+1 (555) 123-4567"
    },
    {
      city: "New York",
      address: "456 Tech Avenue, New York, NY 10001",
      phone: "+1 (555) 123-4568"
    },
    {
      city: "London",
      address: "789 Future Street, London, UK EC1A 1BB",
      phone: "+44 20 1234 5678"
    },
    {
      city: "Tokyo",
      address: "321 Digital Plaza, Tokyo, Japan 100-0001",
      phone: "+81 3 1234 5678"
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
            Get In Touch
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-silver-gray max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Ready to transform your business with cutting-edge technology? Let's start the conversation.
          </motion.p>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="glass p-8 rounded-2xl"
            >
              <h2 className="text-2xl md:text-3xl mb-6 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                Send us a message
              </h2>
              
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-neon-blue mx-auto mb-4" />
                  <h3 className="text-xl text-white mb-2" style={{ fontFamily: 'var(--font-poppins)' }}>
                    Message Sent!
                  </h3>
                  <p className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                    Thank you for your message. We'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white mb-2" style={{ fontFamily: 'var(--font-inter)' }}>
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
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
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-silver-gray focus:border-neon-blue focus:outline-none transition-colors"
                      placeholder="Your company name"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-white mb-2" style={{ fontFamily: 'var(--font-inter)' }}>
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-neon-blue focus:outline-none transition-colors"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      <option value="">Select a subject</option>
                      <option value="sales">Sales Inquiry</option>
                      <option value="support">Technical Support</option>
                      <option value="partnership">Partnership</option>
                      <option value="careers">Careers</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-white mb-2" style={{ fontFamily: 'var(--font-inter)' }}>
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-silver-gray focus:border-neon-blue focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your project or inquiry..."
                      style={{ fontFamily: 'var(--font-inter)' }}
                    />
                  </div>
                  
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-8 py-4 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300 flex items-center justify-center gap-2"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl md:text-3xl mb-6 text-white" style={{ fontFamily: 'var(--font-poppins)' }}>
                  Contact Information
                </h2>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={info.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="glass p-6 rounded-xl hover-glow"
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-neon-blue mt-1">
                          {info.icon}
                        </div>
                        <div>
                          <h3 className="text-white mb-2" style={{ fontFamily: 'var(--font-poppins)' }}>
                            {info.title}
                          </h3>
                          <div className="space-y-1">
                            {info.details.map((detail, detailIndex) => (
                              <p key={detailIndex} className="text-silver-gray" style={{ fontFamily: 'var(--font-inter)' }}>
                                {detail}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-center mb-16 text-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Global Offices
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {offices.map((office, index) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-6 rounded-2xl hover-glow cursor-glow text-center"
              >
                <h3 className="text-xl mb-4 neon-text" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {office.city}
                </h3>
                <p className="text-silver-gray mb-4 text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                  {office.address}
                </p>
                <p className="text-white" style={{ fontFamily: 'var(--font-inter)' }}>
                  {office.phone}
                </p>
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
              Ready to Get Started?
            </h2>
            
            <p className="text-xl text-silver-gray mb-8" style={{ fontFamily: 'var(--font-inter)' }}>
              Schedule a consultation with our experts to discuss your project requirements and explore how we can help transform your business.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-neon-blue text-dark-blue rounded-lg hover-glow cursor-glow transition-all duration-300" style={{ fontFamily: 'var(--font-inter)' }}>
                Schedule Consultation
              </button>
              <button className="px-8 py-4 border-2 border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-dark-blue transition-all duration-300 cursor-glow" style={{ fontFamily: 'var(--font-inter)' }}>
                Download Brochure
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}