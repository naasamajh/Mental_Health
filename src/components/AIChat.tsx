import { useState, useRef, useEffect } from "react";
import { useAction, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

export function AIChat() {
  const [message, setMessage] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chatWithAI = useAction(api.ai.chatWithAI);
  const chatHistory = useQuery(
    api.ai.getAIChat,
    sessionId ? { sessionId } : "skip"
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isLoading) return;

    const userMessage = message;
    setMessage("");
    setIsLoading(true);

    try {
      const response = await chatWithAI({
        message: userMessage,
        sessionId: sessionId || undefined,
      });

      if (!sessionId) {
        setSessionId(response.sessionId);
      }
    } catch (error) {
      toast.error("Failed to send message");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const startNewSession = () => {
    setSessionId(null);
    setMessage("");
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-xl">🤖</span>
              </div>
              <div>
                <h2 className="text-xl font-semibold">AI Support Assistant</h2>
                <p className="text-blue-100 text-sm">
                  24/7 emotional support and coping strategies
                </p>
              </div>
            </div>
            <button
              onClick={startNewSession}
              className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors text-sm"
            >
              New Chat
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <span className="text-yellow-400">⚠️</span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <strong>Important:</strong> This AI assistant provides emotional support but is not a replacement for professional therapy. 
                If you're experiencing a crisis, please contact emergency services or a crisis hotline immediately.
              </p>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto p-6 space-y-4">
          {!chatHistory?.messages?.length ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💙</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Welcome to AI Support
              </h3>
              <p className="text-gray-600 mb-4">
                I'm here to listen and provide emotional support. How are you feeling today?
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <SuggestedMessage 
                  text="I'm feeling anxious" 
                  onClick={setMessage}
                />
                <SuggestedMessage 
                  text="I need coping strategies" 
                  onClick={setMessage}
                />
                <SuggestedMessage 
                  text="I'm having a difficult day" 
                  onClick={setMessage}
                />
              </div>
            </div>
          ) : (
            chatHistory.messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))
          )}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-lg px-4 py-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="border-t p-4">
          <form onSubmit={handleSendMessage} className="flex space-x-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share what's on your mind..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!message.trim() || isLoading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Send
            </button>
          </form>
        </div>
      </div>

      {/* Crisis Resources */}
      <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-red-800 mb-3">Crisis Resources</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-red-600">📞</span>
            <div>
              <p className="font-medium text-red-800">Crisis Hotline</p>
              <p className="text-sm text-red-600">988 - Available 24/7</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-red-600">💬</span>
            <div>
              <p className="font-medium text-red-800">Crisis Text Line</p>
              <p className="text-sm text-red-600">Text HOME to 741741</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SuggestedMessage({ text, onClick }: { text: string; onClick: (text: string) => void }) {
  return (
    <button
      onClick={() => onClick(text)}
      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors"
    >
      {text}
    </button>
  );
}
