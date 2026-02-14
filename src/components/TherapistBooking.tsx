import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

export function TherapistBooking() {
  const [selectedSpecialty, setSelectedSpecialty] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedTherapist, setSelectedTherapist] = useState<any>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const therapists = useQuery(api.users.getTherapists, {
    specialty: selectedSpecialty || undefined,
    language: selectedLanguage || undefined,
  });

  const userSessions = useQuery(api.sessions.getUserSessions);
  const bookSession = useMutation(api.sessions.bookSession);

  const specialties = [
    "Anxiety", "Depression", "PTSD", "Addiction", "Relationships",
    "Grief", "Eating Disorders", "ADHD", "Bipolar", "OCD"
  ];

  const languages = ["English", "Spanish", "French", "German", "Mandarin", "Japanese"];

  const handleBookSession = async (sessionData: any) => {
    try {
      await bookSession({
        therapistId: selectedTherapist._id,
        requestedDatetime: sessionData.datetime,
        duration: sessionData.duration,
        sessionType: sessionData.type,
        userNotes: sessionData.notes,
      });

      toast.success("Session request sent! The therapist will respond soon.");
      setShowBookingForm(false);
      setSelectedTherapist(null);
    } catch (error) {
      toast.error("Failed to book session");
      console.error(error);
    }
  };

  if (showBookingForm && selectedTherapist) {
    return (
      <BookingForm
        therapist={selectedTherapist}
        onBook={handleBookSession}
        onCancel={() => {
          setShowBookingForm(false);
          setSelectedTherapist(null);
        }}
      />
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Find Your Therapist</h2>
        <p className="text-gray-600">Connect with verified, licensed mental health professionals</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Filter Therapists</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Specialty
            </label>
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Specialties</option>
              {specialties.map((specialty) => (
                <option key={specialty} value={specialty}>{specialty}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Language
            </label>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Languages</option>
              {languages.map((language) => (
                <option key={language} value={language}>{language}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Therapist List */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Available Therapists</h3>
          {therapists && therapists.length > 0 ? (
            <div className="space-y-4">
              {therapists.map((therapist) => (
                <TherapistCard
                  key={therapist._id}
                  therapist={therapist}
                  onSelect={() => {
                    setSelectedTherapist(therapist);
                    setShowBookingForm(true);
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-white rounded-xl shadow-lg">
              <p className="text-gray-600">No therapists found matching your criteria.</p>
            </div>
          )}
        </div>

        {/* Your Sessions */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Your Sessions</h3>
          <div className="bg-white rounded-xl shadow-lg p-6">
            {userSessions && userSessions.length > 0 ? (
              <div className="space-y-3">
                {userSessions.slice(0, 5).map((session) => (
                  <div key={session._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">
                        {session.therapist?.name || "Therapist"}
                      </p>
                      <p className="text-sm text-gray-600">
                        {new Date(session.datetime).toLocaleDateString()} at{" "}
                        {new Date(session.datetime).toLocaleTimeString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      session.status === 'completed' ? 'bg-green-100 text-green-800' :
                      session.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                      session.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {session.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center">No sessions yet. Book your first session!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function TherapistCard({ therapist, onSelect }: { therapist: any; onSelect: () => void }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">
              {therapist.name?.charAt(0) || therapist.email?.charAt(0) || "T"}
            </span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">
              Dr. {therapist.name || therapist.email?.split('@')[0]}
            </h4>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-sm text-green-600">Verified</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="font-semibold text-lg">${therapist.therapistDetails?.sessionPrice}/hr</p>
          {therapist.therapistDetails?.rating && (
            <div className="flex items-center">
              <span className="text-yellow-400">⭐</span>
              <span className="text-sm text-gray-600 ml-1">
                {therapist.therapistDetails.rating}
              </span>
            </div>
          )}
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {therapist.therapistDetails?.bio || "Experienced therapist dedicated to helping clients achieve their mental health goals."}
      </p>

      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Specialties:</p>
        <div className="flex flex-wrap gap-1">
          {therapist.therapistDetails?.specialties?.slice(0, 3).map((specialty: string) => (
            <span key={specialty} className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
              {specialty}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Languages:</p>
        <div className="flex flex-wrap gap-1">
          {therapist.therapistDetails?.languages?.slice(0, 2).map((language: string) => (
            <span key={language} className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
              {language}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={onSelect}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
      >
        Book Session
      </button>
    </div>
  );
}

function BookingForm({ therapist, onBook, onCancel }: any) {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [duration, setDuration] = useState(60);
  const [sessionType, setSessionType] = useState<"video" | "chat" | "phone">("video");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const datetime = new Date(`${selectedDate}T${selectedTime}`).getTime();
    
    onBook({
      datetime,
      duration,
      type: sessionType,
      notes,
    });
  };

  const totalPrice = (therapist.therapistDetails?.sessionPrice * duration) / 60;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Book Session</h2>
          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold">Dr. {therapist.name || therapist.email?.split('@')[0]}</h3>
          <p className="text-sm text-gray-600">${therapist.therapistDetails?.sessionPrice}/hour</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time
              </label>
              <input
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={30}>30 minutes</option>
              <option value={45}>45 minutes</option>
              <option value={60}>60 minutes</option>
              <option value={90}>90 minutes</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Session Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["video", "chat", "phone"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSessionType(type)}
                  className={`p-3 border rounded-lg text-center transition-colors ${
                    sessionType === type
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <div className="text-lg mb-1">
                    {type === "video" ? "📹" : type === "chat" ? "💬" : "📞"}
                  </div>
                  <div className="text-sm font-medium capitalize">{type}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes for Therapist (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What would you like to focus on in this session?"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total Cost:</span>
              <span className="text-xl font-bold text-blue-600">${totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Request Session
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
