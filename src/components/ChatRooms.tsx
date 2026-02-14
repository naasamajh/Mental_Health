import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

export function ChatRooms() {
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [selectedType, setSelectedType] = useState<"mood" | "topic" | "crisis" | "">("");
  const [message, setMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(true);

  const chatRooms = useQuery(api.chat.getChatRooms, {
    type: selectedType || undefined,
  });

  const roomMessages = useQuery(
    api.chat.getRoomMessages,
    selectedRoom ? { roomId: selectedRoom._id, limit: 50 } : "skip"
  );

  const sendMessage = useMutation(api.chat.sendRoomMessage);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !selectedRoom) return;

    try {
      await sendMessage({
        roomId: selectedRoom._id,
        text: message,
        isAnonymous,
      });
      setMessage("");
    } catch (error) {
      toast.error("Failed to send message");
      console.error(error);
    }
  };

  const roomTypes = [
    { id: "", label: "All Rooms", icon: "🏠" },
    { id: "mood", label: "Mood Support", icon: "😊" },
    { id: "topic", label: "Topic Discussions", icon: "💬" },
    { id: "crisis", label: "Crisis Support", icon: "🆘" },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-6 h-[600px]">
        {/* Room List */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-4 border-b">
            <h2 className="text-xl font-semibold mb-4">Community Rooms</h2>
            
            {/* Room Type Filter */}
            <div className="space-y-2">
              {roomTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id as any)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    selectedType === type.id
                      ? "bg-blue-100 text-blue-700"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <span className="mr-2">{type.icon}</span>
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-y-auto flex-1">
            {chatRooms && chatRooms.length > 0 ? (
              <div className="p-2 space-y-2">
                {chatRooms.map((room) => (
                  <button
                    key={room._id}
                    onClick={() => setSelectedRoom(room)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedRoom?._id === room._id
                        ? "bg-blue-100 border border-blue-300"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{room.name}</h3>
                        <p className="text-sm text-gray-600 capitalize">
                          {room.type} • {room.moderated ? "Moderated" : "Open"}
                        </p>
                      </div>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-gray-600">
                No rooms available
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
          {selectedRoom ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b bg-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{selectedRoom.name}</h3>
                    <p className="text-sm text-gray-600">
                      {selectedRoom.type} room • {selectedRoom.moderated ? "Moderated" : "Open discussion"}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <label className="flex items-center text-sm">
                      <input
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="mr-2"
                      />
                      Anonymous
                    </label>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {roomMessages && roomMessages.length > 0 ? (
                  roomMessages.map((msg) => (
                    <div key={msg._id} className="flex space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-bold">
                          {msg.isAnonymous ? "A" : (msg.sender?.email?.charAt(0) || "U")}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-sm">
                            {msg.isAnonymous 
                              ? (msg.senderDisplayName || "Anonymous User")
                              : (msg.sender?.email?.split('@')[0] || "User")
                            }
                          </span>
                          <span className="text-xs text-gray-500">
                            {new Date(msg._creationTime).toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-gray-800">{msg.text}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-600 py-8">
                    No messages yet. Start the conversation!
                  </div>
                )}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t">
                <form onSubmit={handleSendMessage} className="flex space-x-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    disabled={!message.trim()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Send
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💬</span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Select a Room
                </h3>
                <p className="text-gray-600">
                  Choose a community room to start chatting with others
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Community Guidelines */}
      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-yellow-800 mb-3">Community Guidelines</h3>
        <div className="grid sm:grid-cols-2 gap-4 text-sm text-yellow-700">
          <div>
            <p className="mb-2">• Be respectful and supportive</p>
            <p className="mb-2">• No personal attacks or harassment</p>
            <p>• Respect privacy and anonymity</p>
          </div>
          <div>
            <p className="mb-2">• No medical advice or diagnosis</p>
            <p className="mb-2">• Report inappropriate content</p>
            <p>• Seek professional help for crisis situations</p>
          </div>
        </div>
      </div>
    </div>
  );
}
