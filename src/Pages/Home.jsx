import { motion } from 'framer-motion';
import { CheckCircle, FileText, Mail, MapPin, Phone, Zap } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Home = () => {
  const navigate=useNavigate();

  const userData=useSelector((state)=>state.user?.userdata);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <div className='bg-white min-h-screen'>
      <Navbar/>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative flex flex-col items-center px-4 py-20 overflow-hidden max-w-4xl mx-auto rounded-md mt-6"
        style={{
          backgroundImage: `
            linear-gradient(to right, #e5e7eb 1px, transparent 1px),
            linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      >
        <motion.h1
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="text-center text-4xl md:text-5xl font-bold text-gray-900 max-w-3xl mt-8"
        >
          Get Expert Feedback on Your Resume
          <span className="text-gray-700"> Instantly with AI</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
          className="text-center text-base text-gray-600 max-w-md mt-4"
        >
          Upload your resume and receive personalized suggestions to land your dream job.
        </motion.p>

        <motion.button onClick={userData?()=>navigate('/upload'):()=>navigate('/auth')}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 px-8 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-semibold transition-all flex items-center gap-2"
        >
          Get Started
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </motion.button>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="py-20 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose AI Resume Analyzer?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Advanced AI technology designed to help you stand out and get noticed by recruiters</p>
          </motion.div>

          <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Zap className="w-8 h-8" />, title: "Instant Analysis", desc: "Get AI-powered feedback on your resume in seconds" },
              { icon: <CheckCircle className="w-8 h-8" />, title: "Smart Suggestions", desc: "Receive actionable improvements tailored to your profile" },
              { icon: <FileText className="w-8 h-8" />, title: "ATS Optimization", desc: "Ensure your resume passes through Applicant Tracking Systems" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-gray-50 rounded-lg p-8 border border-gray-200 hover:border-gray-300 transition"
              >
                <div className="text-gray-900 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="py-20 px-4 bg-gray-900 text-white"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">Simple steps to improve your resume and land your dream job</p>
          </motion.div>

          <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Upload", desc: "Share your resume with our secure platform" },
              { num: "02", title: "Analyze", desc: "Our AI analyzes every aspect of your resume" },
              { num: "03", title: "Improve", desc: "Get detailed recommendations and implement changes" },
            ].map((step, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="text-center"
              >
                <div className="text-5xl font-bold text-gray-700 mb-4">{step.num}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="py-20 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Join thousands of job seekers who have improved their resumes</p>
          </motion.div>

          <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "Sarah Johnson", role: "Product Manager", company: "Google", feedback: "The AI suggestions helped me structure my resume better. Got 3 interviews in a week!" },
              { name: "Alex Chen", role: "Software Engineer", company: "Microsoft", feedback: "Best investment for my career. The ATS optimization tips were game-changing." },
              { name: "Emma Davis", role: "UX Designer", company: "Apple", feedback: "Detailed analysis saved me hours. Highly recommended for anyone job hunting." },
              { name: "James Wilson", role: "Data Analyst", company: "Meta", feedback: "Clear, actionable feedback that immediately improved my hiring prospects." },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-gray-50 rounded-lg p-6 border border-gray-200"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.feedback}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role} at {testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="py-20 px-4 bg-gray-900 text-white"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Improve Your Resume?
          </motion.h2>
          <motion.p variants={itemVariants} className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Start getting AI-powered feedback today and take the next step in your career journey.
          </motion.p>
          <motion.button
            variants={itemVariants}
            onClick={userData?()=>navigate('/upload'):()=>navigate('/auth')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all"
          >
            Get Started Free
          </motion.button>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-300 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6" />
                AI Resume Analyzer
              </h3>
              <p className="text-gray-400 text-sm">Powered by advanced AI to help you land your dream job.</p>
            </motion.div>

            {/* Product */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#analyze" className="hover:text-white transition">Resume Analysis</a></li>
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </motion.div>

            {/* Company */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="hover:text-white transition">About Us</a></li>
                <li><a href="#blog" className="hover:text-white transition">Blog</a></li>
                <li><a href="#careers" className="hover:text-white transition">Careers</a></li>
                <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}>
              <h4 className="text-white font-semibold mb-4">Get In Touch</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:support@airesume.com" className="hover:text-white transition">support@airesume.com</a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>San Francisco, CA</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+1234567890" className="hover:text-white transition">+1 (234) 567-890</a>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 mb-8"></div>

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="text-gray-500 mb-4 md:mb-0">© 2026 AI Resume Analyzer. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#privacy" className="hover:text-white transition">Privacy Policy</a>
              <a href="#terms" className="hover:text-white transition">Terms of Service</a>
              <a href="#cookies" className="hover:text-white transition">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
