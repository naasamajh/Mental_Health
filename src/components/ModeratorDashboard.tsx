import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export function ModeratorDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const reports = useQuery(api.admin.getReports, { status: "pending" });
  const crisisAlerts = useQuery(api.crisis.getCrisisAlerts, { status: "active" });
  const chatRooms = useQuery(api.chat.getChatRooms, {});

  const updateReportStatus = useMutation(api.admin.updateReportStatus);
  const updateCrisisAlert = useMutation(api.crisis.updateCrisisAlert);
  const suspendUser = useMutation(api.admin.suspendUser);

  const tabs = [
    { id: "overview", label: "Overview", icon: "🏠" },
    { id: "reports", label: "Reports", icon: "🚩" },
    { id: "crisis", label: "Crisis Alerts", icon: "🚨" },
    { id: "chat", label: "Chat Moderation", icon: "💬" },
  ];

  const handleUpdateReport = async (reportId: string, status: "reviewed" | "resolved", action?: string) => {
    try {
      await updateReportStatus({
        reportId: reportId as any,
        status,
        action,
      });
      toast.success("Report updated successfully");
    } catch (error) {
      toast.error("Failed to update report");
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

  const handleSuspendUser = async (userId: string, reason: string) => {
    try {
      await suspendUser({
        userId: userId as any,
        reason,
      });
      toast.success("User suspended successfully");
    } catch (error) {
      toast.error("Failed to suspend user");
      console.error(error);
    }
  };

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
          Moderator Dashboard
        </h1>
        <p className="text-lg text-white/80">
          Community safety and content moderation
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
            className={`px-4 py-2 rounded-t-lg font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
            {tab.id === "reports" && reports && reports.length > 0 && (
              <motion.span 
                className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                {reports.length}
              </motion.span>
            )}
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
              reports={reports}
              crisisAlerts={crisisAlerts}
              chatRooms={chatRooms}
            />
          )}
          {activeTab === "reports" && (
            <ReportsTab 
              reports={reports}
              onUpdateReport={handleUpdateReport}
              onSuspendUser={handleSuspendUser}
            />
          )}
          {activeTab === "crisis" && (
            <CrisisTab 
              alerts={crisisAlerts}
              onUpdateAlert={handleCrisisUpdate}
            />
          )}
          {activeTab === "chat" && <ChatModerationTab chatRooms={chatRooms} />}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

function OverviewTab({ reports, crisisAlerts, chatRooms }: any) {
  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Pending Reports</h3>
          <p className="text-3xl font-bold text-red-600">
            {reports?.length || 0}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Crisis Alerts</h3>
          <p className="text-3xl font-bold text-orange-600">
            {crisisAlerts?.length || 0}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Active Rooms</h3>
          <p className="text-3xl font-bold text-blue-600">
            {chatRooms?.filter((room: any) => room.isActive).length || 0}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Moderated Rooms</h3>
          <p className="text-3xl font-bold text-green-600">
            {chatRooms?.filter((room: any) => room.moderated).length || 0}
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Recent Reports</h3>
          {reports && reports.length > 0 ? (
            <div className="space-y-3">
              {reports.slice(0, 3).map((report: any) => (
                <div key={report._id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium capitalize">
                        {report.reportType.replace('_', ' ')}
                      </p>
                      <p className="text-sm text-gray-600">
                        {new Date(report._creationTime).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs">
                      Pending
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-4">No recent reports</p>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Crisis Alerts</h3>
          {crisisAlerts && crisisAlerts.length > 0 ? (
            <div className="space-y-3">
              {crisisAlerts.slice(0, 3).map((alert: any) => (
                <div key={alert._id} className="p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-red-800">
                        {alert.alertType.replace('_', ' ').toUpperCase()}
                      </p>
                      <p className="text-sm text-red-600">
                        {new Date(alert._creationTime).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      alert.severity === 'critical' ? 'bg-red-200 text-red-800' :
                      alert.severity === 'high' ? 'bg-orange-200 text-orange-800' :
                      'bg-yellow-200 text-yellow-800'
                    }`}>
                      {alert.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-4">No active crisis alerts</p>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow text-left">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🚩</span>
              <div>
                <p className="font-medium">Review Reports</p>
                <p className="text-sm text-gray-600">Handle user reports</p>
              </div>
            </div>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow text-left">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🚨</span>
              <div>
                <p className="font-medium">Crisis Response</p>
                <p className="text-sm text-gray-600">Manage crisis alerts</p>
              </div>
            </div>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow text-left">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">💬</span>
              <div>
                <p className="font-medium">Monitor Chats</p>
                <p className="text-sm text-gray-600">Oversee chat rooms</p>
              </div>
            </div>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow text-left">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">👥</span>
              <div>
                <p className="font-medium">User Actions</p>
                <p className="text-sm text-gray-600">Suspend or warn users</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

function ReportsTab({ reports, onUpdateReport, onSuspendUser }: any) {
  const [selectedReport, setSelectedReport] = useState<any>(null);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Content Reports</h3>
        
        {reports && reports.length > 0 ? (
          <div className="space-y-4">
            {reports.map((report: any) => (
              <div key={report._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-lg capitalize">
                      {report.reportType.replace('_', ' ')} Report
                    </h4>
                    <p className="text-sm text-gray-600">
                      Reported by: {report.reporter?.email?.split('@')[0] || "Anonymous"}
                    </p>
                    <p className="text-sm text-gray-600">
                      Date: {new Date(report._creationTime).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                    {report.status}
                  </span>
                </div>

                <div className="mb-4 p-3 bg-gray-50 rounded">
                  <h5 className="font-medium mb-2">Report Details</h5>
                  <p className="text-sm text-gray-700">{report.description}</p>
                </div>

                {report.reportedUser && (
                  <div className="mb-4 p-3 bg-gray-50 rounded">
                    <h5 className="font-medium mb-2">Reported User</h5>
                    <p className="text-sm text-gray-700">
                      {report.reportedUser.email?.split('@')[0] || "Anonymous"}
                    </p>
                  </div>
                )}

                {report.reportedMessage && (
                  <div className="mb-4 p-3 bg-gray-50 rounded">
                    <h5 className="font-medium mb-2">Reported Message</h5>
                    <p className="text-sm text-gray-700 italic">"{report.reportedMessage.text}"</p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => onUpdateReport(report._id, "reviewed")}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  >
                    Mark Reviewed
                  </button>
                  <button
                    onClick={() => onUpdateReport(report._id, "resolved", "Warning issued")}
                    className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition-colors"
                  >
                    Issue Warning
                  </button>
                  <button
                    onClick={() => onUpdateReport(report._id, "resolved", "Content removed")}
                    className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition-colors"
                  >
                    Remove Content
                  </button>
                  {report.reportedUserId && (
                    <button
                      onClick={() => onSuspendUser(report.reportedUserId, `Violation: ${report.reportType}`)}
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                    >
                      Suspend User
                    </button>
                  )}
                  <button
                    onClick={() => onUpdateReport(report._id, "resolved", "No action needed")}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No pending reports</p>
        )}
      </div>
    </div>
  );
}

function CrisisTab({ alerts, onUpdateAlert }: any) {
  return (
    <div className="space-y-4">
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-red-800 mb-2">Crisis Response Protocol</h3>
        <p className="text-red-700 text-sm">
          Crisis alerts require immediate attention. Escalate to emergency services when necessary.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Active Crisis Alerts</h3>
        
        {alerts && alerts.length > 0 ? (
          <div className="space-y-4">
            {alerts.map((alert: any) => (
              <div key={alert._id} className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-lg text-red-800">
                      {alert.alertType.replace('_', ' ').toUpperCase()} Alert
                    </h4>
                    <p className="text-sm text-red-600">
                      User: {alert.userProfile?.anonymousUsername || "Anonymous"}
                    </p>
                    <p className="text-sm text-red-600">
                      Created: {new Date(alert._creationTime).toLocaleString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    alert.severity === 'critical' ? 'bg-red-200 text-red-800' :
                    alert.severity === 'high' ? 'bg-orange-200 text-orange-800' :
                    alert.severity === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                    'bg-gray-200 text-gray-800'
                  }`}>
                    {alert.severity} severity
                  </span>
                </div>

                {alert.description && (
                  <div className="mb-4 p-3 bg-white rounded border">
                    <p className="text-sm text-gray-700">{alert.description}</p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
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
                    Escalate to Admin
                  </button>
                  <a
                    href="tel:911"
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors inline-block"
                  >
                    Call Emergency Services
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No active crisis alerts</p>
        )}
      </div>
    </div>
  );
}

function ChatModerationTab({ chatRooms }: any) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Chat Room Overview</h3>
        
        {chatRooms && chatRooms.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {chatRooms.map((room: any) => (
              <div key={room._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">{room.name}</h4>
                  <div className="flex items-center space-x-2">
                    {room.isActive ? (
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    ) : (
                      <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                    )}
                    <span className="text-xs text-gray-600">
                      {room.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <p>Type: <span className="capitalize">{room.type}</span></p>
                  <p>Moderated: {room.moderated ? "Yes" : "No"}</p>
                  {room.maxParticipants && (
                    <p>Max participants: {room.maxParticipants}</p>
                  )}
                </div>

                <div className="mt-4 flex space-x-2">
                  <button className="flex-1 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                    Monitor
                  </button>
                  <button className="flex-1 px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors">
                    Settings
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No chat rooms available</p>
        )}
      </div>

      {/* Moderation Tools */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Moderation Tools</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-medium mb-2">Message Filtering</h4>
            <p className="text-sm text-gray-600 mb-3">
              Automatically detect and flag inappropriate content
            </p>
            <button className="w-full px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
              Configure Filters
            </button>
          </div>
          
          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-medium mb-2">User Timeouts</h4>
            <p className="text-sm text-gray-600 mb-3">
              Temporarily restrict users from posting
            </p>
            <button className="w-full px-3 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition-colors">
              Manage Timeouts
            </button>
          </div>
          
          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-medium mb-2">Room Controls</h4>
            <p className="text-sm text-gray-600 mb-3">
              Lock, unlock, or archive chat rooms
            </p>
            <button className="w-full px-3 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors">
              Room Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
