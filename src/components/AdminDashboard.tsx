import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { UsersTab } from "./UsersTab";
import { motion, AnimatePresence } from "framer-motion";

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const platformStats = useQuery(api.admin.getPlatformStats);
  const pendingVerifications = useQuery(api.admin.getPendingVerifications);
  const reports = useQuery(api.admin.getReports, { status: "pending" });
  const crisisAlerts = useQuery(api.crisis.getCrisisAlerts, { status: "active" });

  const verifyTherapist = useMutation(api.admin.verifyTherapist);
  const updateReportStatus = useMutation(api.admin.updateReportStatus);
  const suspendUser = useMutation(api.admin.suspendUser);

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "verifications", label: "Verifications", icon: "✅" },
    { id: "reports", label: "Reports", icon: "🚩" },
    { id: "crisis", label: "Crisis Management", icon: "🚨" },
    { id: "users", label: "User Management", icon: "👥" },
  ];

  const handleVerifyTherapist = async (therapistId: string, status: "approved" | "rejected") => {
    try {
      await verifyTherapist({
        therapistId: therapistId as any,
        status,
      });
      toast.success(`Therapist ${status} successfully`);
    } catch (error) {
      toast.error(`Failed to ${status} therapist`);
      console.error(error);
    }
  };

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
          Admin Dashboard
        </h1>
        <p className="text-lg text-white/80">
          Platform management and oversight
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
            {tab.id === "verifications" && pendingVerifications && pendingVerifications.length > 0 && (
              <motion.span 
                className="ml-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                {pendingVerifications.length}
              </motion.span>
            )}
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
        {activeTab === "overview" && <OverviewTab stats={platformStats} />}
        {activeTab === "verifications" && (
          <VerificationsTab 
            verifications={pendingVerifications}
            onVerify={handleVerifyTherapist}
          />
        )}
        {activeTab === "reports" && (
          <ReportsTab 
            reports={reports}
            onUpdateReport={handleUpdateReport}
          />
        )}
        {activeTab === "crisis" && <CrisisTab alerts={crisisAlerts} />}
        {activeTab === "users" && <UsersTab />}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

function OverviewTab({ stats }: any) {
  return (
    <div className="space-y-6">
      {/* Platform Statistics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Users</h3>
          <p className="text-3xl font-bold text-blue-600">
            {stats?.userCounts?.users || 0}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Therapists</h3>
          <p className="text-3xl font-bold text-green-600">
            {stats?.userCounts?.therapists || 0}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Sessions</h3>
          <p className="text-3xl font-bold text-purple-600">
            {stats?.sessionCounts?.total || 0}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Active Alerts</h3>
          <p className="text-3xl font-bold text-red-600">
            {stats?.alertCounts?.active || 0}
          </p>
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Session Statistics</h3>
          {stats?.sessionCounts && (
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Completed:</span>
                <span className="font-medium">{stats.sessionCounts.completed}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Scheduled:</span>
                <span className="font-medium">{stats.sessionCounts.scheduled}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cancelled:</span>
                <span className="font-medium">{stats.sessionCounts.cancelled}</span>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">User Roles</h3>
          {stats?.userCounts && (
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Users:</span>
                <span className="font-medium">{stats.userCounts.users}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Therapists:</span>
                <span className="font-medium">{stats.userCounts.therapists}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Moderators:</span>
                <span className="font-medium">{stats.userCounts.moderators}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Admins:</span>
                <span className="font-medium">{stats.userCounts.admins}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function VerificationsTab({ verifications, onVerify }: any) {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Pending Therapist Verifications</h3>
        
        {verifications && verifications.length > 0 ? (
          <div className="space-y-4">
            {verifications.map((verification: any) => (
              <div key={verification._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-lg">
                      Dr. {verification.user?.name || verification.user?.email?.split('@')[0]}
                    </h4>
                    <p className="text-sm text-gray-600">{verification.user?.email}</p>
                    <p className="text-sm text-gray-600">
                      Applied: {new Date(verification._creationTime).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                    Pending Review
                  </span>
                </div>

                <div className="mb-4 p-3 bg-gray-50 rounded">
                  <h5 className="font-medium mb-2">License Information</h5>
                  <p className="text-sm text-gray-700">
                    <strong>License Number:</strong> {verification.licenseNumber}
                  </p>
                  <p className="text-sm text-gray-700 mt-1">
                    <strong>Specialties:</strong> {verification.specialties?.join(", ")}
                  </p>
                  <p className="text-sm text-gray-700 mt-1">
                    <strong>Languages:</strong> {verification.languages?.join(", ")}
                  </p>
                </div>

                <div className="mb-4 p-3 bg-gray-50 rounded">
                  <h5 className="font-medium mb-2">Professional Bio</h5>
                  <p className="text-sm text-gray-700">{verification.bio}</p>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => onVerify(verification.therapistId, "approved")}
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded font-medium hover:bg-green-700 transition-colors"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => onVerify(verification.therapistId, "rejected")}
                    className="flex-1 bg-red-600 text-white py-2 px-4 rounded font-medium hover:bg-red-700 transition-colors"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No pending verifications</p>
        )}
      </div>
    </div>
  );
}

function ReportsTab({ reports, onUpdateReport }: any) {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Pending Reports</h3>
        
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
                  <h5 className="font-medium mb-2">Description</h5>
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

                <div className="flex space-x-3">
                  <button
                    onClick={() => onUpdateReport(report._id, "reviewed")}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  >
                    Mark Reviewed
                  </button>
                  <button
                    onClick={() => onUpdateReport(report._id, "resolved", "Warning issued")}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                  >
                    Resolve
                  </button>
                  <button
                    onClick={() => onUpdateReport(report._id, "resolved", "User suspended")}
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                  >
                    Suspend User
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

function CrisisTab({ alerts }: any) {
  return (
    <div className="space-y-4">
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-red-800 mb-2">Crisis Management</h3>
        <p className="text-red-700 text-sm">
          Monitor and oversee all crisis alerts across the platform. Ensure proper escalation and response.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Active Crisis Alerts</h3>
        
        {alerts && alerts.length > 0 ? (
          <div className="space-y-4">
            {alerts.map((alert: any) => (
              <div key={alert._id} className="border-l-4 border-red-500 bg-red-50 p-4 rounded">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-red-800">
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
                    'bg-yellow-200 text-yellow-800'
                  }`}>
                    {alert.severity} severity
                  </span>
                </div>
                
                {alert.description && (
                  <p className="text-sm text-red-700 mt-2">{alert.description}</p>
                )}
                
                {alert.assignedTherapistId && (
                  <p className="text-sm text-red-600 mt-2">
                    Assigned to therapist
                  </p>
                )}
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


