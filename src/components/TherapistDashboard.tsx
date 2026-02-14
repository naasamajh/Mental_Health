import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export function TherapistDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  
  const user = useQuery(api.users.getCurrentUser);
  const dashboardData = useQuery(api.therapists.getTherapistDashboard);
  const clients = useQuery(api.therapists.getTherapistClients);
  const crisisAlerts = useQuery(api.crisis.getCrisisAlerts, { assignedToMe: true });

  const respondToBooking = useMutation(api.therapists.respondToBooking);
  const updateCrisisAlert = useMutation(api.crisis.updateCrisisAlert);

  const tabs = [
    { id: "overview", label: "Overview", icon: "🏠" },
    { id: "schedule", label: "Schedule", icon: "📅" },
    { id: "clients", label: "Clients", icon: "👥" },
    { id: "crisis", label: "Crisis Alerts", icon: "🚨" },
    { id: "profile", label: "Profile", icon: "⚙️" },
  ];

  const handleBookingResponse = async (bookingId: string, response: "accepted" | "declined", notes?: string) => {
    try {
      await respondToBooking({
        bookingId: bookingId as any,
        response,
        therapistResponse: notes,
      });
      toast.success(`Booking ${response} successfully`);
    } catch (error) {
      toast.error(`Failed to ${response} booking`);
      console.error(error);
    }
  };

  const handleCrisisUpdate = async (alertId: string, status: "active" | "resolved" | "escalated") => {
    try {
      await updateCrisisAlert({
        alertId: alertId as any,
        status,
      });
      toast.success("Crisis alert updated");
    } catch (error) {
      toast.error("Failed to update crisis alert");
      console.error(error);
    }
  };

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
      {/* Header */}
      <motion.div 
        className="mb-8"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
          Therapist Dashboard
        </h1>
        <p className="text-lg text-white/80">
          Welcome back, Dr. {user.name || user.email?.split('@')[0]}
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
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 relative ${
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
            {tab.id === "crisis" && crisisAlerts && crisisAlerts.length > 0 && (
              <motion.span 
                className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                {crisisAlerts.length}
              </motion.span>
            )}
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
              dashboardData={dashboardData}
              onBookingResponse={handleBookingResponse}
            />
          )}
          {activeTab === "schedule" && <ScheduleTab dashboardData={dashboardData} />}
          {activeTab === "clients" && <ClientsTab clients={clients} />}
          {activeTab === "crisis" && (
            <CrisisTab 
              alerts={crisisAlerts} 
              onUpdateAlert={handleCrisisUpdate}
            />
          )}
          {activeTab === "profile" && <ProfileTab user={user} />}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

function OverviewTab({ dashboardData, onBookingResponse }: any) {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Stats Cards */}
      <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Today's Sessions</h3>
          <p className="text-3xl font-bold text-blue-600">
            {dashboardData?.todaySessions?.length || 0}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Pending Bookings</h3>
          <p className="text-3xl font-bold text-orange-600">
            {dashboardData?.pendingBookings?.length || 0}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Crisis Alerts</h3>
          <p className="text-3xl font-bold text-red-600">
            {dashboardData?.crisisAlerts?.length || 0}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Upcoming Sessions</h3>
          <p className="text-3xl font-bold text-green-600">
            {dashboardData?.upcomingSessions?.length || 0}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="space-y-3">
          <button className="w-full text-left p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <div className="flex items-center space-x-3">
              <span className="text-blue-600">📅</span>
              <span className="font-medium">View Schedule</span>
            </div>
          </button>
          <button className="w-full text-left p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <div className="flex items-center space-x-3">
              <span className="text-green-600">👥</span>
              <span className="font-medium">Manage Clients</span>
            </div>
          </button>
          <button className="w-full text-left p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
            <div className="flex items-center space-x-3">
              <span className="text-purple-600">⚙️</span>
              <span className="font-medium">Update Profile</span>
            </div>
          </button>
        </div>
      </div>

      {/* Pending Bookings */}
      <div className="lg:col-span-3 bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Pending Booking Requests</h3>
        {dashboardData?.pendingBookings && dashboardData.pendingBookings.length > 0 ? (
          <div className="space-y-4">
            {dashboardData.pendingBookings.map((booking: any) => (
              <BookingRequestCard
                key={booking._id}
                booking={booking}
                onResponse={onBookingResponse}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No pending booking requests</p>
        )}
      </div>
    </div>
  );
}

function BookingRequestCard({ booking, onResponse }: any) {
  const [notes, setNotes] = useState("");
  const [showNotes, setShowNotes] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-medium">Session Request</h4>
          <p className="text-sm text-gray-600">
            {new Date(booking.requestedDatetime).toLocaleDateString()} at{" "}
            {new Date(booking.requestedDatetime).toLocaleTimeString()}
          </p>
          <p className="text-sm text-gray-600">
            Duration: {booking.duration} minutes • Type: {booking.sessionType}
          </p>
        </div>
        <div className="text-right">
          <p className="font-semibold">${booking.price}</p>
        </div>
      </div>

      {booking.userNotes && (
        <div className="mb-3 p-2 bg-gray-50 rounded">
          <p className="text-sm text-gray-700">
            <strong>Client notes:</strong> {booking.userNotes}
          </p>
        </div>
      )}

      <div className="flex space-x-2">
        <button
          onClick={() => onResponse(booking._id, "accepted", notes)}
          className="flex-1 bg-green-600 text-white py-2 px-4 rounded font-medium hover:bg-green-700 transition-colors"
        >
          Accept
        </button>
        <button
          onClick={() => setShowNotes(!showNotes)}
          className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
        >
          Add Note
        </button>
        <button
          onClick={() => onResponse(booking._id, "declined", notes)}
          className="flex-1 bg-red-600 text-white py-2 px-4 rounded font-medium hover:bg-red-700 transition-colors"
        >
          Decline
        </button>
      </div>

      {showNotes && (
        <div className="mt-3">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add a note for the client..."
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}
    </div>
  );
}

function ScheduleTab({ dashboardData }: any) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Today's Schedule</h3>
        {dashboardData?.todaySessions && dashboardData.todaySessions.length > 0 ? (
          <div className="space-y-3">
            {dashboardData.todaySessions.map((session: any) => (
              <div key={session._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Client Session</p>
                  <p className="text-sm text-gray-600">
                    {new Date(session.datetime).toLocaleTimeString()} - {session.duration} minutes
                  </p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  session.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                  session.status === 'completed' ? 'bg-green-100 text-green-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {session.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No sessions scheduled for today</p>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Upcoming Sessions</h3>
        {dashboardData?.upcomingSessions && dashboardData.upcomingSessions.length > 0 ? (
          <div className="space-y-3">
            {dashboardData.upcomingSessions.map((session: any) => (
              <div key={session._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Client Session</p>
                  <p className="text-sm text-gray-600">
                    {new Date(session.datetime).toLocaleDateString()} at{" "}
                    {new Date(session.datetime).toLocaleTimeString()}
                  </p>
                </div>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                  {session.sessionType}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No upcoming sessions</p>
        )}
      </div>
    </div>
  );
}

function ClientsTab({ clients }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-4">Your Clients</h3>
      {clients && clients.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {clients.map((client: any) => (
            <div key={client._id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">
                    {client.profile?.anonymousUsername?.charAt(0) || "C"}
                  </span>
                </div>
                <div>
                  <h4 className="font-medium">
                    {client.profile?.anonymousUsername || "Client"}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {client.totalSessions} sessions
                  </p>
                </div>
              </div>
              
              {client.latestSession && (
                <div className="text-sm text-gray-600">
                  <p>Last session: {new Date(client.latestSession.datetime).toLocaleDateString()}</p>
                  <p>Status: {client.latestSession.status}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600 text-center py-8">No clients yet</p>
      )}
    </div>
  );
}

function CrisisTab({ alerts, onUpdateAlert }: any) {
  return (
    <div className="space-y-4">
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-red-800 mb-2">Crisis Alert Protocol</h3>
        <p className="text-red-700 text-sm">
          Crisis alerts require immediate attention. Contact emergency services if there is imminent danger.
        </p>
      </div>

      {alerts && alerts.length > 0 ? (
        <div className="space-y-4">
          {alerts.map((alert: any) => (
            <div key={alert._id} className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-lg">
                    {alert.alertType.replace('_', ' ').toUpperCase()} Alert
                  </h4>
                  <p className="text-sm text-gray-600">
                    Client: {alert.userProfile?.anonymousUsername || "Anonymous"}
                  </p>
                  <p className="text-sm text-gray-600">
                    Created: {new Date(alert._creationTime).toLocaleString()}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  alert.severity === 'critical' ? 'bg-red-100 text-red-800' :
                  alert.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                  alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {alert.severity} severity
                </span>
              </div>

              {alert.description && (
                <div className="mb-4 p-3 bg-gray-50 rounded">
                  <p className="text-sm">{alert.description}</p>
                </div>
              )}

              <div className="flex space-x-2">
                <button
                  onClick={() => onUpdateAlert(alert._id, "resolved")}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                >
                  Mark Resolved
                </button>
                <button
                  onClick={() => onUpdateAlert(alert._id, "escalated")}
                  className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition-colors"
                >
                  Escalate
                </button>
                <a
                  href="tel:911"
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                >
                  Call 911
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <p className="text-gray-600">No active crisis alerts</p>
        </div>
      )}
    </div>
  );
}

function ProfileTab({ user }: any) {
  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-6">Therapist Profile</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={user.email || ""}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Verification Status
            </label>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              ✓ Verified Therapist
            </span>
          </div>

          <div className="pt-4">
            <p className="text-sm text-gray-600">
              To update your professional profile, specialties, or availability, please contact support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
