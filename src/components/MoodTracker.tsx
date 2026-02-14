import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { motion } from "framer-motion";

export function MoodTracker() {
  const [moodScore, setMoodScore] = useState(5);
  const [notes, setNotes] = useState("");
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>([]);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [isLogging, setIsLogging] = useState(false);

  const moodHistory = useQuery(api.mood.getMoodHistory, { days: 30 });
  const moodStats = useQuery(api.mood.getMoodStats, { days: 30 });
  const logMood = useMutation(api.mood.logMood);

  const triggers = [
    "Work stress", "Relationship issues", "Financial worry", "Health concerns",
    "Social anxiety", "Sleep problems", "Weather", "Family conflict"
  ];

  const activities = [
    "Exercise", "Meditation", "Reading", "Music", "Socializing",
    "Nature walk", "Therapy", "Journaling", "Cooking", "Art/Creative"
  ];

  const handleLogMood = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLogging(true);

    try {
      await logMood({
        moodScore,
        notes: notes || undefined,
        triggers: selectedTriggers.length > 0 ? selectedTriggers : undefined,
        activities: selectedActivities.length > 0 ? selectedActivities : undefined,
      });

      toast.success("Mood logged successfully!");
      setNotes("");
      setSelectedTriggers([]);
      setSelectedActivities([]);
    } catch (error) {
      toast.error("Failed to log mood");
      console.error(error);
    } finally {
      setIsLogging(false);
    }
  };

  const toggleSelection = (item: string, list: string[], setList: (list: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const getMoodEmoji = (score: number) => {
    if (score <= 2) return "😢";
    if (score <= 4) return "😔";
    if (score <= 6) return "😐";
    if (score <= 8) return "🙂";
    return "😊";
  };

  const getMoodColor = (score: number) => {
    if (score <= 2) return "bg-red-500";
    if (score <= 4) return "bg-orange-500";
    if (score <= 6) return "bg-yellow-500";
    if (score <= 8) return "bg-blue-500";
    return "bg-green-500";
  };

  return (
    <motion.div 
      className="max-w-4xl mx-auto space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Mood Logging */}
      <motion.div 
        className="card-3d glass p-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-3xl font-semibold gradient-text mb-6">How are you feeling today?</h2>
        
        <form onSubmit={handleLogMood} className="space-y-6">
          {/* Mood Scale */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Mood Level (1-10)
            </label>
            <div className="flex items-center space-x-4">
              <motion.span 
                className="text-6xl"
                key={moodScore}
                initial={{ scale: 0.5, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {getMoodEmoji(moodScore)}
              </motion.span>
              <div className="flex-1">
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={moodScore}
                  onChange={(e) => setMoodScore(Number(e.target.value))}
                  className="w-full h-3 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, 
                      #ef4444 0%, 
                      #f59e0b 50%, 
                      #10b981 100%)`
                  }}
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>Very Low</span>
                  <motion.span 
                    className="font-bold text-2xl gradient-text"
                    key={`score-${moodScore}`}
                    initial={{ scale: 1.5 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    {moodScore}
                  </motion.span>
                  <span>Very High</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Notes */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes (Optional)
            </label>
            <motion.textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What's on your mind? How are you feeling?"
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80 backdrop-blur-sm transition-all"
              whileFocus={{ scale: 1.01 }}
            />
          </motion.div>

          {/* Triggers */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-3">
              What might have influenced your mood? (Optional)
            </label>
            <div className="flex flex-wrap gap-2">
              {triggers.map((trigger, index) => (
                <motion.button
                  key={trigger}
                  type="button"
                  onClick={() => toggleSelection(trigger, selectedTriggers, setSelectedTriggers)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    selectedTriggers.includes(trigger)
                      ? "bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg"
                      : "bg-white/70 text-gray-700 hover:bg-white border border-gray-200"
                  }`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {trigger}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Activities */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-3">
              What activities did you do today? (Optional)
            </label>
            <div className="flex flex-wrap gap-2">
              {activities.map((activity, index) => (
                <motion.button
                  key={activity}
                  type="button"
                  onClick={() => toggleSelection(activity, selectedActivities, setSelectedActivities)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    selectedActivities.includes(activity)
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg"
                      : "bg-white/70 text-gray-700 hover:bg-white border border-gray-200"
                  }`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {activity}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.button
            type="submit"
            disabled={isLogging}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
            whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(79, 70, 229, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {isLogging ? (
              <motion.span
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Logging...
              </motion.span>
            ) : (
              "Log Mood"
            )}
          </motion.button>
        </form>
      </motion.div>

      {/* Mood Statistics */}
      {moodStats && (
        <motion.div 
          className="card-3d glass p-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold gradient-text mb-6">Your Mood Insights (Last 30 Days)</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: moodStats.averageMood, label: "Average Mood", color: "from-blue-500 to-blue-600", icon: "😊" },
              { value: moodStats.totalEntries, label: "Total Entries", color: "from-green-500 to-green-600", icon: "📊" },
              { value: moodStats.highestMood, label: "Highest Mood", color: "from-purple-500 to-purple-600", icon: "🌟" },
              { 
                value: moodStats.moodTrend === 'improving' ? '📈' : moodStats.moodTrend === 'declining' ? '📉' : '➡️', 
                label: moodStats.moodTrend, 
                color: "from-orange-500 to-orange-600",
                icon: "📈"
              },
            ].map((stat, index) => (
              <motion.div 
                key={stat.label}
                className={`text-center p-6 bg-gradient-to-br ${stat.color} rounded-2xl shadow-lg`}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3 + index * 0.1, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <motion.p 
                  className="text-4xl font-bold text-white mb-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-sm text-white/90 font-medium capitalize">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Mood History */}
      <motion.div 
        className="card-3d glass p-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-2xl font-semibold gradient-text mb-4">Recent Mood Entries</h3>
        {moodHistory && moodHistory.length > 0 ? (
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {moodHistory.slice(0, 10).map((entry, index) => (
              <motion.div 
                key={entry._id} 
                className="flex items-center justify-between p-4 bg-white/50 rounded-xl shadow-sm hover:shadow-md transition-all"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                whileHover={{ scale: 1.02, x: 5 }}
              >
                <div className="flex items-center space-x-3">
                  <motion.span 
                    className="text-3xl"
                    whileHover={{ scale: 1.3, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {getMoodEmoji(entry.moodScore)}
                  </motion.span>
                  <div>
                    <p className="font-semibold text-gray-800">Mood: {entry.moodScore}/10</p>
                    {entry.notes && (
                      <p className="text-sm text-gray-600 truncate max-w-xs">{entry.notes}</p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 mb-1">
                    {new Date(entry._creationTime).toLocaleDateString()}
                  </p>
                  <motion.div 
                    className={`w-4 h-4 rounded-full ${getMoodColor(entry.moodScore)} shadow-md`}
                    whileHover={{ scale: 1.5 }}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-gray-700 text-center py-8">
            No mood entries yet. Start tracking your mood to see insights!
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
