import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { api } from "../convex/_generated/api";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { UserDashboard } from "./components/UserDashboard";
import { TherapistDashboard } from "./components/TherapistDashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { ModeratorDashboard } from "./components/ModeratorDashboard";
import { RoleSelection } from "./components/RoleSelection";
import { TherapistSetup } from "./components/TherapistSetup";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { motion } from "framer-motion";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainApp />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

function MainApp() {
  const loggedInUser = useQuery(api.users.getCurrentUser);

  return (
    <>
      <Unauthenticated>
        <LandingPage />
      </Unauthenticated>

      <Authenticated>
        <div className="min-h-screen flex flex-col animated-gradient">
          <motion.header 
            className="sticky top-0 z-50 glass h-16 flex justify-between items-center border-b border-white/20 shadow-lg px-4"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-glow">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <h2 className="text-2xl font-bold gradient-text">
                MindLift
              </h2>
            </motion.div>
            <SignOutButton />
          </motion.header>
          <main className="flex-1">
            <Content loggedInUser={loggedInUser} />
          </main>
        </div>
      </Authenticated>
    </>
  );
}

function Content({ loggedInUser }: { loggedInUser: any }) {
  const therapistProfile = useQuery(
    api.therapists.getCurrentTherapistProfile,
    loggedInUser?.profile?.role === "therapist" ? {} : "skip"
  );

  if (loggedInUser === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <motion.div 
          className="spinner-3d rounded-full h-16 w-16 border-4 border-t-blue-600 border-r-purple-600 border-b-pink-600 border-l-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </div>
    );
  }

  if (!loggedInUser?.profile) {
    return <RoleSelection />;
  }

  if (loggedInUser.profile.role === "therapist" && !therapistProfile) {
    return <TherapistSetup />;
  }

  return <RoleDashboard user={loggedInUser} />;
}



function RoleDashboard({ user }: { user: any }) {
  const role = user.profile?.role;

  switch (role) {
    case "user":
      return <UserDashboard />;
    case "therapist":
      return <TherapistDashboard />;
    case "moderator":
      return <ModeratorDashboard />;
    case "admin":
      return <AdminDashboard />;
    default:
      return <RoleSelection />;
  }
}
