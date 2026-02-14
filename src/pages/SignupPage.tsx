import { useState } from "react";
import { useAuthActions } from "@convex-dev/auth/react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

export function SignupPage() {
  const { signIn } = useAuthActions();
  const [submitting, setSubmitting] = useState(false);
  const [userType, setUserType] = useState<"user" | "therapist">("user");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center animated-gradient px-4 py-8 sm:py-12 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute w-64 sm:w-96 h-64 sm:h-96 bg-blue-400/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ top: "5%", left: "5%" }}
        />
        <motion.div 
          className="absolute w-64 sm:w-96 h-64 sm:h-96 bg-purple-400/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ bottom: "10%", right: "10%" }}
        />
      </div>

      <motion.div
        className="w-full max-w-2xl relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="frosted-glass p-6 sm:p-8 rounded-3xl shadow-3d"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
          whileHover={{ boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
        >
          {/* Logo */}
          <Link to="/">
            <motion.div 
              className="flex items-center justify-center space-x-3 mb-6 sm:mb-8"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <motion.div 
                className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-glow"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-white font-bold text-2xl">M</span>
              </motion.div>
              <h1 className="text-3xl font-bold gradient-text">MindLift</h1>
            </motion.div>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-2">
              Create Your Account
            </h2>
            <p className="text-center text-gray-600 mb-6 sm:mb-8">
              Join MindLift and start your wellness journey
            </p>
          </motion.div>

          {/* User Type Selection */}
          <motion.div 
            className="mb-6 sm:mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-3">
              I want to:
            </label>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { type: "user", icon: "🤗", title: "Seek Support", desc: "Find help & resources", gradient: "from-blue-500 to-purple-500" },
                { type: "therapist", icon: "🩺", title: "Provide Care", desc: "Licensed therapist", gradient: "from-green-500 to-emerald-500" },
              ].map((option) => (
                <motion.button
                  key={option.type}
                  type="button"
                  onClick={() => setUserType(option.type as "user" | "therapist")}
                  className={`relative p-4 sm:p-6 rounded-2xl text-left transition-all border-2 overflow-hidden ${
                    userType === option.type
                      ? `border-transparent bg-gradient-to-br ${option.gradient} text-white shadow-lg`
                      : "border-gray-200 bg-white/50 hover:border-gray-300"
                  }`}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <AnimatePresence>
                    {userType === option.type && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      />
                    )}
                  </AnimatePresence>
                  <div className="relative z-10">
                    <motion.div 
                      className="text-4xl sm:text-5xl mb-2 sm:mb-3"
                      animate={{ rotate: userType === option.type ? [0, -10, 10, 0] : 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      {option.icon}
                    </motion.div>
                    <h3 className={`font-bold text-base sm:text-lg mb-1 ${userType === option.type ? "text-white" : "text-gray-900"}`}>
                      {option.title}
                    </h3>
                    <p className={`text-xs sm:text-sm ${userType === option.type ? "text-white/90" : "text-gray-600"}`}>
                      {option.desc}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          <form
            className="space-y-4 sm:space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitting(true);
              const formData = new FormData(e.target as HTMLFormElement);
              formData.set("flow", "signUp");
              void signIn("password", formData)
                .then(() => {
                  navigate("/");
                })
                .catch((error) => {
                  if (error.message.includes("already exists")) {
                    toast.error("An account with this email already exists. Please sign in.");
                  } else {
                    toast.error("Could not create account. Please try again.");
                  }
                  setSubmitting(false);
                });
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <motion.input
                className="w-full px-4 py-3 sm:py-4 rounded-xl bg-white/80 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-sm hover:shadow-md"
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                whileFocus={{ scale: 1.01, borderColor: "#4F46E5" }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <motion.input
                className="w-full px-4 py-3 sm:py-4 rounded-xl bg-white/80 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-sm hover:shadow-md"
                type="password"
                name="password"
                placeholder="••••••••"
                required
                minLength={8}
                whileFocus={{ scale: 1.01, borderColor: "#4F46E5" }}
              />
              <p className="text-xs text-gray-500 mt-1">
                At least 8 characters
              </p>
            </motion.div>

            <AnimatePresence>
              {userType === "therapist" && (
                <motion.div
                  className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200/50 rounded-2xl"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">⚠️</span>
                    <div>
                      <p className="text-sm text-yellow-800 font-medium">
                        <strong>Note:</strong> You'll need to provide your license information for verification after signup.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 sm:py-4 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg relative overflow-hidden"
              type="submit"
              disabled={submitting}
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(79, 70, 229, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: "-100%" }}
                animate={{ x: submitting ? ["100%", "-100%"] : "100%" }}
                transition={{ duration: 1.5, repeat: submitting ? Infinity : 0, ease: "linear" }}
              />
              <span className="relative z-10">
                {submitting ? (
                  <motion.span
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    Creating account...
                  </motion.span>
                ) : (
                  "Create Account"
                )}
              </span>
            </motion.button>
          </form>

          <motion.div 
            className="mt-6 sm:mt-8 text-center space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <p className="text-gray-600 text-sm sm:text-base">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-primary hover:text-primary-hover font-semibold hover:underline transition"
              >
                Sign in
              </Link>
            </p>

            <Link
              to="/"
              className="inline-block text-sm text-gray-500 hover:text-gray-700 transition"
            >
              ← Back to home
            </Link>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div 
            className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-2xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div 
            className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-2xl"
            animate={{ scale: [1.3, 1, 1.3], opacity: [0.5, 0.3, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
