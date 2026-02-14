import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef, useEffect, useState } from "react";

export function LandingPage() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100 },
    },
  };

  return (
    <div className="min-h-screen animated-gradient relative overflow-hidden">
      {/* Floating Orbs Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * 0.02,
            y: mousePosition.y * 0.02,
          }}
          style={{ top: "10%", left: "10%" }}
        />
        <motion.div 
          className="absolute w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * -0.02,
            y: mousePosition.y * -0.02,
          }}
          style={{ bottom: "20%", right: "15%" }}
        />
        <motion.div 
          className="absolute w-80 h-80 bg-pink-400/10 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * 0.015,
            y: mousePosition.y * 0.015,
          }}
          style={{ top: "50%", right: "10%" }}
        />
      </div>

      {/* Navigation */}
      <motion.nav
        className="glass border-b border-white/20 px-4 sm:px-6 py-4 sticky top-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-glow">
              <span className="text-white font-bold text-xl sm:text-2xl">M</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold gradient-text">MindLift</h1>
          </motion.div>

          <div className="flex items-center gap-3">
            <Link to="/login">
              <motion.button
                className="px-4 sm:px-6 py-2 rounded-xl bg-white/20 backdrop-blur-md text-gray-800 text-sm sm:text-base font-semibold hover:bg-white/30 hover:text-gray-900 transition-all border border-white/30"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Sign In
              </motion.button>
            </Link>
            <Link to="/signup">
              <motion.button
                className="px-4 sm:px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm sm:text-base font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(79, 70, 229, 0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20 relative"
        style={{ opacity: heroOpacity, scale: heroScale }}
      >
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Hero Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div
              className="inline-block mb-4 sm:mb-6"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            >
              <span className="bg-white/20 backdrop-blur-md text-white px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold border border-white/30 shadow-lg">
                🌟 Trusted by 10,000+ users
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6"
              variants={itemVariants}
            >
              <span className="text-white drop-shadow-lg">
                Elevate Your
              </span>
              <motion.span
                className="block gradient-text mt-2"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                Mental Wellness
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-base sm:text-xl md:text-2xl text-white/90 mb-8 sm:mb-12 max-w-2xl mx-auto lg:mx-0 drop-shadow-md leading-relaxed"
              variants={itemVariants}
            >
              Connect with licensed therapists, access AI-powered support, and join a community dedicated to mental health in a secure, privacy-first environment.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start items-center"
              variants={itemVariants}
            >
              <Link to="/signup">
                <motion.button
                  className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-base sm:text-lg font-bold rounded-2xl shadow-3d hover:from-blue-700 hover:to-purple-700 transition-all"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 25px 50px rgba(79, 70, 229, 0.5)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Started Free
                </motion.button>
              </Link>

              <Link to="/signup">
                <motion.button
                  className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-white/20 backdrop-blur-md text-white text-base sm:text-lg font-bold rounded-2xl border-2 border-white/30 hover:bg-white/30 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Join as Counsellor
                </motion.button>
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 mt-8 sm:mt-12"
              variants={itemVariants}
            >
              {[
                "🔒 HIPAA Compliant",
                "✓ Verified Professionals",
                "⚡ 24/7 AI Support",
              ].map((item, index) => (
                <motion.span
                  key={item}
                  className="bg-white/10 backdrop-blur-sm text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-white/20"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {item}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            className="relative order-1 lg:order-2"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 50, delay: 0.3 }}
          >
            <div className="relative">
              {/* Floating Cards */}
              <motion.div
                className="absolute -top-8 -left-8 sm:-top-12 sm:-left-12 bg-white/90 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/50 z-10"
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white text-lg sm:text-2xl">🧘</span>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-gray-800">Mood Improved</p>
                    <p className="text-xl sm:text-2xl font-bold text-green-600">+42%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-8 -right-8 sm:-bottom-12 sm:-right-12 bg-white/90 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/50 z-10"
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white text-lg sm:text-2xl">🎯</span>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-gray-800">Sessions</p>
                    <p className="text-xl sm:text-2xl font-bold text-blue-600">1.2K+</p>
                  </div>
                </div>
              </motion.div>

              {/* Main Hero Image */}
              <motion.div
                className="relative rounded-3xl overflow-hidden shadow-3d hover-scale"
                whileHover={{ rotateY: 5, rotateX: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img
                  src="https://images.pexels.com/photos/6298321/pexels-photo-6298321.jpeg"
                  alt="Person meditating peacefully in nature - Kampus Production on Pexels"
                  className="w-full h-auto rounded-3xl"
                  style={{ 
                    width: "100%", 
                    height: "auto",
                    backgroundColor: "#8B9195"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Stats Section */}
      <StatsSection />

      {/* Features Grid */}
      <FeaturesSection />

      {/* How It Works */}
      <HowItWorksSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Trust & Security */}
      <TrustSection />

      {/* Final CTA */}
      <FinalCTASection />

      {/* Footer */}
      <Footer />
    </div>
  );
}

function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
        {[
          { number: "10K+", label: "Active Users", delay: 0 },
          { number: "500+", label: "Licensed Therapists", delay: 0.1 },
          { number: "98%", label: "Satisfaction Rate", delay: 0.2 },
          { number: "24/7", label: "Support Available", delay: 0.3 },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            className="text-center frosted-glass p-4 sm:p-6 rounded-2xl"
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: stat.delay, type: "spring" }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <motion.h3 
              className="text-3xl sm:text-4xl font-bold gradient-text mb-2"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: stat.delay + 0.2, type: "spring", stiffness: 200 }}
            >
              {stat.number}
            </motion.h3>
            <p className="text-sm sm:text-base text-gray-700 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      <div className="text-center mb-12 sm:mb-16">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4"
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Everything You Need for Mental Wellness
        </motion.h2>
        <motion.p
          className="text-base sm:text-xl text-white/80 max-w-2xl mx-auto"
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          Comprehensive tools and support for your mental health journey
        </motion.p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <FeatureCard
          icon="🧠"
          title="AI-Powered Support"
          description="24/7 intelligent mental health assistance and personalized coping strategies powered by advanced AI"
          image="https://images.pexels.com/photos/30608379/pexels-photo-30608379.jpeg"
          color="from-blue-500 to-blue-600"
          delay={0}
          isInView={isInView}
        />
        <FeatureCard
          icon="👥"
          title="Community Support"
          description="Connect with peers in moderated, safe spaces for shared experiences and mutual support"
          image="https://images.pexels.com/photos/5711026/pexels-photo-5711026.jpeg"
          color="from-green-500 to-green-600"
          delay={0.1}
          isInView={isInView}
        />
        <FeatureCard
          icon="🩺"
          title="Licensed Therapists"
          description="Book sessions with verified, experienced mental health professionals who care"
          image="https://images.pexels.com/photos/8560689/pexels-photo-8560689.jpeg"
          color="from-purple-500 to-purple-600"
          delay={0.2}
          isInView={isInView}
        />
        <FeatureCard
          icon="📊"
          title="Mood Tracking"
          description="Track your emotional wellness journey with insights and patterns over time"
          color="from-orange-500 to-orange-600"
          delay={0.3}
          isInView={isInView}
        />
        <FeatureCard
          icon="🔒"
          title="Privacy First"
          description="Your data is encrypted end-to-end. Anonymous options available for complete privacy"
          color="from-indigo-500 to-indigo-600"
          delay={0.4}
          isInView={isInView}
        />
        <FeatureCard
          icon="📱"
          title="Mobile Ready"
          description="Access support anywhere, anytime from any device with our responsive platform"
          color="from-pink-500 to-pink-600"
          delay={0.5}
          isInView={isInView}
        />
      </div>
    </motion.div>
  );
}

function FeatureCard({ icon, title, description, color, delay, isInView, image }: any) {
  return (
    <motion.div
      className="frosted-glass p-6 sm:p-8 rounded-2xl group cursor-pointer overflow-hidden relative"
      initial={{ y: 50, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{ delay, type: "spring", stiffness: 100 }}
      whileHover={{
        y: -15,
        transition: { type: "spring", stiffness: 400 },
      }}
    >
      {image && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
          <img 
            src={image} 
            alt=""
            className="w-full h-full object-cover"
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      )}
      <motion.div
        className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${color} rounded-3xl flex items-center justify-center mb-4 sm:mb-6 shadow-lg`}
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-white text-3xl sm:text-4xl">{icon}</span>
      </motion.div>
      <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-gray-800">{title}</h3>
      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
  );
}

function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const steps = [
    {
      number: "01",
      title: "Create Your Account",
      description: "Sign up in seconds and customize your privacy preferences",
      icon: "📝",
    },
    {
      number: "02",
      title: "Connect & Support",
      description: "Access AI chat, find therapists, or join community spaces",
      icon: "🤝",
    },
    {
      number: "03",
      title: "Track Progress",
      description: "Monitor your mental wellness journey with insights and patterns",
      icon: "📈",
    },
  ];

  return (
    <motion.div
      ref={ref}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      <div className="text-center mb-12 sm:mb-16">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4"
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          How MindLift Works
        </motion.h2>
        <motion.p
          className="text-base sm:text-xl text-white/80 max-w-2xl mx-auto"
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          Get started in just 3 simple steps
        </motion.p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 sm:gap-8 relative">
        {/* Connection Line */}
        <div className="hidden md:block absolute top-1/3 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-20" />

        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            className="frosted-glass p-6 sm:p-8 rounded-2xl text-center relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
            whileHover={{ scale: 1.05, y: -10 }}
          >
            <motion.div
              className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 text-white text-3xl sm:text-4xl shadow-2xl relative z-10"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              {step.icon}
            </motion.div>
            <div className="text-4xl sm:text-6xl font-bold text-white/20 mb-2 sm:mb-4">
              {step.number}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 sm:mb-3">
              {step.title}
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const testimonials = [
    {
      name: "Sarah M.",
      role: "Product Designer",
      content: "MindLift has been a game-changer for my mental health journey. The AI support is incredibly helpful, and finding a therapist was seamless.",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=sarah",
    },
    {
      name: "James K.",
      role: "Software Engineer",
      content: "The community support groups are amazing. I've connected with people who truly understand what I'm going through. Highly recommended!",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=james",
    },
    {
      name: "Emily R.",
      role: "Teacher",
      content: "Privacy was my biggest concern, and MindLift exceeded my expectations. The anonymous options made me feel safe to open up and get help.",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=emily",
    },
  ];

  return (
    <motion.div
      ref={ref}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      <div className="text-center mb-12 sm:mb-16">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4"
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Loved by Thousands
        </motion.h2>
        <motion.p
          className="text-base sm:text-xl text-white/80 max-w-2xl mx-auto"
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          Real stories from real people finding their path to wellness
        </motion.p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            className="frosted-glass p-6 sm:p-8 rounded-2xl"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + index * 0.1 }}
            whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
          >
            <div className="flex items-center mb-4 sm:mb-6">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full mr-3 sm:mr-4 border-2 border-white shadow-lg"
                style={{ width: "56px", height: "56px" }}
              />
              <div>
                <h4 className="font-bold text-gray-800 text-base sm:text-lg">{testimonial.name}</h4>
                <p className="text-xs sm:text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
            <div className="flex mb-3 sm:mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <motion.span
                  key={i}
                  className="text-yellow-400 text-lg sm:text-xl"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 + i * 0.05 }}
                >
                  ⭐
                </motion.span>
              ))}
            </div>
            <p className="text-sm sm:text-base text-gray-700 italic leading-relaxed">
              "{testimonial.content}"
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      <motion.div
        className="frosted-glass p-8 sm:p-12 rounded-3xl text-center"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: "spring", stiffness: 100 }}
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4 sm:mb-6">
          Your Privacy, Our Priority
        </h2>
        <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8 leading-relaxed max-w-3xl mx-auto">
          We understand that mental health is deeply personal. MindLift is built with enterprise-grade security, complete anonymity options, and full HIPAA compliance to protect your journey.
        </p>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {[
            { icon: "🔒", text: "End-to-End Encryption" },
            { icon: "🛡️", text: "HIPAA Compliant" },
            { icon: "✓", text: "Verified Professionals" },
            { icon: "🌐", text: "Anonymous Options" },
          ].map((item, index) => (
            <motion.span
              key={item.text}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg font-semibold text-xs sm:text-base"
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{
                scale: 1.1,
                boxShadow: "0 10px 25px rgba(79, 70, 229, 0.4)",
              }}
            >
              <span className="mr-2">{item.icon}</span>
              {item.text}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function FinalCTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
    >
      <motion.div
        className="relative"
        initial={{ y: 50, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">
          Ready to Start Your Journey?
        </h2>
        <p className="text-base sm:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto">
          Join thousands who have transformed their mental wellness with MindLift
        </p>
        <Link to="/signup">
          <motion.button
            className="px-12 sm:px-16 py-5 sm:py-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg sm:text-xl font-bold rounded-2xl shadow-3d hover:from-blue-700 hover:to-purple-700 transition-all"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 30px 60px rgba(79, 70, 229, 0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
          >
            Join MindLift Today
          </motion.button>
        </Link>
      </motion.div>
    </motion.div>
  );
}

function Footer() {
  return (
    <motion.footer
      className="glass border-t border-white/20 py-6 sm:py-8 mt-12 sm:mt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div>
            <h3 className="font-bold text-gray-800 mb-3 sm:mb-4 text-base sm:text-lg">MindLift</h3>
            <p className="text-sm sm:text-base text-gray-600">
              Your trusted partner in mental wellness, providing support whenever you need it.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-gray-800 mb-3 sm:mb-4 text-base sm:text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li><Link to="/signup" className="text-gray-600 hover:text-blue-600 transition">Get Started</Link></li>
              <li><Link to="/login" className="text-gray-600 hover:text-blue-600 transition">Sign In</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-800 mb-3 sm:mb-4 text-base sm:text-lg">Crisis Support</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-2">
              If you're in crisis, call:
            </p>
            <p className="text-lg sm:text-xl font-bold text-red-600">988</p>
            <p className="text-xs sm:text-sm text-gray-500">Suicide & Crisis Lifeline</p>
          </div>
        </div>
        <div className="text-center text-sm sm:text-base text-gray-600 border-t border-white/20 pt-6">
          <p>© 2026 MindLift. All rights reserved. Your mental wellness partner.</p>
        </div>
      </div>
    </motion.footer>
  );
}
