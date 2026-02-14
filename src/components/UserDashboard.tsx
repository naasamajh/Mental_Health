import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { MoodTracker } from "./MoodTracker";
import { AIChat } from "./AIChat";
import { TherapistBooking } from "./TherapistBooking";
import { ChatRooms } from "./ChatRooms";
import { JournalEntry } from "./JournalEntry";
import { CrisisSupport } from "./CrisisSupport";
import { motion, AnimatePresence } from "framer-motion";

export function UserDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const user = useQuery(api.users.getCurrentUser);
  const moodStats = useQuery(api.mood.getMoodStats, { days: 7 });
  const recentSessions = useQuery(api.sessions.getUserSessions);

  const tabs = [
    { id: "overview", label: "Overview", icon: "🏠" },
    { id: "mood", label: "Mood Tracker", icon: "😊" },
    { id: "ai-chat", label: "AI Support", icon: "🤖" },
    { id: "therapists", label: "Find Therapist", icon: "🩺" },
    { id: "community", label: "Community", icon: "👥" },
    { id: "journal", label: "Journal", icon: "📝" },
  ];

  if (!user) {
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

  return (
    <motion.div 
      className="max-w-7xl mx-auto px-4 py-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Crisis Support Button - Always Visible */}
      <CrisisSupport />

      {/* Welcome Header */}
      <motion.div 
        className="mb-8"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
          Welcome back, {user.profile?.anonymousUsername || "friend"}! 👋
        </h1>
        <p className="text-lg text-white/80">
          How are you feeling today? Your mental health journey matters.
        </p>
      </motion.div>

      {/* Navigation Tabs */}
      <motion.div 
        className="flex flex-wrap gap-2 mb-8 glass p-2 rounded-2xl"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {tabs.map((tab, index) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              activeTab === tab.id
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-glow"
                : "text-gray-700 hover:bg-white/50"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.05 }}
          >
            <span className="mr-2 text-xl">{tab.icon}</span>
            {tab.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={activeTab}
          className="min-h-[500px]"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "overview" && (
            <OverviewTab 
              user={user} 
              moodStats={moodStats} 
              recentSessions={recentSessions?.slice(0, 3) || []} 
            />
          )}
          {activeTab === "mood" && <MoodTracker />}
          {activeTab === "ai-chat" && <AIChat />}
          {activeTab === "therapists" && <TherapistBooking />}
          {activeTab === "community" && <ChatRooms />}
          {activeTab === "journal" && <JournalEntry />}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

function OverviewTab({ user, moodStats, recentSessions }: any) {
  return (
    <motion.div 
      className="grid lg:grid-cols-3 gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Quick Actions */}
      <div className="lg:col-span-2 space-y-6">
        <motion.div 
          className="card-3d glass p-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-2xl font-semibold gradient-text mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <QuickActionCard
              title="Check In"
              description="Log your current mood"
              icon="😊"
              color="from-blue-500 to-blue-600"
              delay={0}
            />
            <QuickActionCard
              title="AI Support"
              description="Chat with our AI assistant"
              icon="🤖"
              color="from-green-500 to-green-600"
              delay={0.1}
            />
            <QuickActionCard
              title="Find Therapist"
              description="Book a session"
              icon="🩺"
              color="from-purple-500 to-purple-600"
              delay={0.2}
            />
            <QuickActionCard
              title="Join Community"
              description="Connect with others"
              icon="👥"
              color="from-orange-500 to-orange-600"
              delay={0.3}
            />
          </div>
        </motion.div>

        {/* Recent Sessions */}
        <motion.div 
          className="card-3d glass p-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-semibold gradient-text mb-4">Recent Sessions</h2>
          {recentSessions.length > 0 ? (
            <div className="space-y-3">
              {recentSessions.map((session: any, index: number) => (
                <motion.div 
                  key={session._id} 
                  className="flex items-center justify-between p-4 bg-white/50 rounded-xl shadow-sm hover:shadow-md transition-all"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      Session with {session.therapistProfile?.bio?.split(' ').slice(0, 2).join(' ') || 'Therapist'}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(session.datetime).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium shadow-sm ${
                    session.status === 'completed' ? 'bg-green-100 text-green-800' :
                    session.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {session.status}
                  </span>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-gray-700">No sessions yet. Consider booking your first session!</p>
          )}
        </motion.div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Mood Summary */}
        <motion.div 
          className="card-3d glass p-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-xl font-semibold gradient-text mb-4">This Week's Mood</h3>
          {moodStats ? (
            <div className="space-y-4">
              {[
                { label: "Average", value: `${moodStats.averageMood}/10` },
                { label: "Entries", value: moodStats.totalEntries },
              ].map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  className="flex justify-between items-center p-3 bg-white/50 rounded-lg"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <span className="text-gray-700 font-medium">{stat.label}:</span>
                  <span className="font-bold text-gray-900">{stat.value}</span>
                </motion.div>
              ))}
              <motion.div 
                className="flex justify-between items-center p-3 bg-white/50 rounded-lg"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <span className="text-gray-700 font-medium">Trend:</span>
                <span className={`font-bold ${
                  moodStats.moodTrend === 'improving' ? 'text-green-600' :
                  moodStats.moodTrend === 'declining' ? 'text-red-600' :
                  'text-gray-600'
                }`}>
                  {moodStats.moodTrend === 'improving' ? '📈 Improving' :
                   moodStats.moodTrend === 'declining' ? '📉 Declining' :
                   '➡️ Stable'}
                </span>
              </motion.div>
            </div>
          ) : (
            <p className="text-gray-700">Start tracking your mood to see insights!</p>
          )}
        </motion.div>

        {/* Resources */}
        <motion.div 
          className="card-3d glass p-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-xl font-semibold gradient-text mb-4">Resources</h3>
          <div className="space-y-3">
            <ResourceLink title="Crisis Hotline" subtitle="24/7 Support" icon="📞" delay={0} />
            <ResourceLink title="Breathing Exercise" subtitle="5-minute calm" icon="🧘" delay={0.1} />
            <ResourceLink title="Mindfulness Guide" subtitle="Daily practice" icon="🌟" delay={0.2} />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function QuickActionCard({ title, description, icon, color, delay }: any) {
  return (
    <motion.div 
      className="p-5 bg-white/50 rounded-xl hover:shadow-3d transition-all cursor-pointer group"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay }}
      whileHover={{ 
        scale: 1.05, 
        y: -5,
        transition: { type: "spring", stiffness: 400 }
      }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div 
        className={`w-14 h-14 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center mb-3 shadow-lg`}
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-white text-2xl">{icon}</span>
      </motion.div>
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </motion.div>
  );
}

function ResourceLink({ title, subtitle, icon, delay }: any) {
  return (
    <motion.div 
      className="flex items-center space-x-3 p-3 bg-white/50 hover:bg-white/80 rounded-xl cursor-pointer transition-all group"
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.5 + delay }}
      whileHover={{ scale: 1.05, x: 5 }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div 
        className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-md"
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-white text-lg">{icon}</span>
      </motion.div>
      <div>
        <p className="font-medium text-sm text-gray-800">{title}</p>
        <p className="text-xs text-gray-600">{subtitle}</p>
      </div>
    </motion.div>
  );
}
