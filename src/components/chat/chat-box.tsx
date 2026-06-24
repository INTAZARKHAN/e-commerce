'use client';

import React, { useState } from 'react';
import { Send, MessageCircle, X } from 'lucide-react';

type ChatMessage = {
  role: 'user' | 'bot';
  text: string;
};

export function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    // Show user message instantly
    setMessages((prev) => [
      ...prev,
      {
        role: 'user',
        text: userMessage,
      },
    ]);

    setMessage('');
    setLoading(true);

    try {
      // Call Next.js API route instead of direct n8n webhook
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      // Check response status
      if (!response.ok) {
        throw new Error(
          `HTTP Error: ${response.status}`
        );
      }

      // Get raw response text
      const responseText = await response.text();

      let botReply = 'No response from AI agent';

      // Try parsing JSON response
      try {
        const data = JSON.parse(responseText);

        botReply =
          data?.reply ||
          data?.message ||
          data?.output ||
          data?.text ||
          JSON.stringify(data);
      } catch {
        // Plain text response
        botReply = responseText;
      }

      // Add bot response
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: botReply,
        },
      ]);
    } catch (error) {
      console.error('CHAT ERROR:', error);

      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text:
            'Failed to connect with AI backend',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-black text-white p-4 rounded-full shadow-xl"
      >
        {isOpen ? (
          <X size={22} />
        ) : (
          <MessageCircle size={22} />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[350px] h-[500px] bg-background border rounded-2xl shadow-2xl flex flex-col overflow-hidden">

          {/* Header */}
          <div className="p-4 border-b font-semibold">
            AI Assistant
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
                  msg.role === 'user'
                    ? 'ml-auto bg-black text-white'
                    : 'bg-muted'
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="bg-muted rounded-xl px-3 py-2 text-sm w-fit">
                Thinking...
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t p-3 flex gap-2">
            <input
              type="text"
              placeholder="Ask anything..."
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  sendMessage();
                }
              }}
              className="flex-1 border rounded-lg px-3 py-2 bg-background outline-none"
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-black text-white px-4 rounded-lg disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}